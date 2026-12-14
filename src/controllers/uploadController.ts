import fs from 'fs';
import path from 'path';
import { Request, Response } from 'express';
import {
  UPLOAD_DIR,
  PROTECTED_UPLOAD_DIR,
  PUBLIC_UPLOAD_PREFIX,
  PROTECTED_UPLOAD_PREFIX,
  sanitizeModuleFolder,
  resolveSafeStoragePath,
  deleteLocalStoredFile,
} from '../config/storage';
import { processUploadedFileOnDisk } from '../services/imageOptimizationService';
import { UploadValidationError } from '../middleware/uploadMiddleware';

interface UploadedFileEntry {
  key: string;
  path: string;
  url: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  optimized: boolean;
  originalSize: number;
  width?: number;
  height?: number;
}

const moveFileBetweenDirs = (sourcePath: string, targetPath: string): void => {
  if (sourcePath === targetPath || !fs.existsSync(sourcePath)) return;
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  try {
    fs.renameSync(sourcePath, targetPath);
  } catch {
    fs.copyFileSync(sourcePath, targetPath);
    fs.unlinkSync(sourcePath);
  }
};

const removeMulterTempFiles = (
  files: Express.Multer.File[],
  rootDir: string,
  requestedFolder: unknown,
  defaultFolder: string
): void => {
  const targetFolder = sanitizeModuleFolder(requestedFolder, defaultFolder);
  for (const file of files) {
    const candidates = [
      file.path,
      path.join(rootDir, targetFolder, file.filename),
    ];
    for (const candidate of candidates) {
      try {
        if (candidate && fs.existsSync(candidate)) {
          fs.unlinkSync(candidate);
        }
      } catch {
        // Ignore cleanup failures
      }
    }
  }
};

const toPublicFileResponseItem = (f: UploadedFileEntry) => ({
  key: f.key,
  path: f.path,
  url: f.url,
  mimeType: f.mimeType,
  size: f.size,
  optimized: f.optimized,
  originalSize: f.originalSize,
  ...(typeof f.width === 'number' ? { width: f.width } : {}),
  ...(typeof f.height === 'number' ? { height: f.height } : {}),
});

/**
 * Ensures the uploaded Multer file resides under the final requested module subfolder
 * (even when clients append 'file' before 'folder' in multipart/form-data), validates it,
 * and optimizes raster images > 1 MB with Sharp while leaving <= 1 MB images & PDFs uncompressed.
 */
const finalizeDiskFileLocation = async (
  file: Express.Multer.File,
  rootDir: string,
  urlPrefix: string,
  requestedFolder: unknown,
  defaultFolder: string
): Promise<UploadedFileEntry> => {
  const targetFolder = sanitizeModuleFolder(requestedFolder, defaultFolder);
  const targetDir = path.join(rootDir, targetFolder);
  const targetPath = path.join(targetDir, file.filename);

  if (path.resolve(file.path) !== path.resolve(targetPath)) {
    moveFileBetweenDirs(file.path, targetPath);
  }

  const processed = await processUploadedFileOnDisk(
    targetPath,
    file.mimetype,
    file.size
  );

  const key = `${targetFolder}/${file.filename}`.replace(/\\/g, '/');
  const relativeUrl = `${urlPrefix}/${key}`;

  return {
    key,
    path: relativeUrl,
    url: relativeUrl,
    filename: file.filename,
    originalName: file.originalname,
    mimeType: file.mimetype,
    size: processed.size,
    optimized: processed.optimized,
    originalSize: processed.originalSize,
    width: processed.width,
    height: processed.height,
  };
};

const cleanupReplacedFileIfRequested = (
  req: Request,
  newlyCreatedUrl: string,
  allowedScope?: 'public' | 'protected'
): boolean => {
  const previousUrl = String(
    req.body?.previousUrl ||
      req.body?.replaceUrl ||
      req.body?.oldPath ||
      req.query?.previousUrl ||
      req.query?.replaceUrl ||
      ''
  ).trim();

  if (!previousUrl || previousUrl === newlyCreatedUrl) {
    return false;
  }

  const result = deleteLocalStoredFile(previousUrl, allowedScope);
  return result.deleted;
};

// Public endpoint: upload a single file (images or public documents)
export const uploadPublicFile = async (req: Request, res: Response): Promise<void> => {
  try {
    const file =
      req.file ||
      (Array.isArray(req.files) ? (req.files as Express.Multer.File[])[0] : undefined);

    if (!file) {
      res.status(400).json({ success: false, message: 'No file uploaded' });
      return;
    }

    const folder = req.query?.folder ?? req.body?.folder;
    const saved = await finalizeDiskFileLocation(
      file,
      UPLOAD_DIR,
      PUBLIC_UPLOAD_PREFIX,
      folder,
      'cms-uploads'
    );

    const replacedPrevious = cleanupReplacedFileIfRequested(req, saved.url, 'public');

    res.status(200).json({
      success: true,
      files: [toPublicFileResponseItem(saved)],
      url: saved.url,
      path: saved.path,
      replacedPrevious,
    });
  } catch (error: any) {
    const statusCode =
      error instanceof UploadValidationError || error?.name === 'UploadValidationError'
        ? error.statusCode || 400
        : 500;
    if (statusCode >= 500) {
      console.error('Public upload error:', error);
    }
    res.status(statusCode).json({ success: false, message: error.message || 'Upload failed' });
  }
};

// Multi-file upload endpoint
export const uploadFile = async (req: Request, res: Response): Promise<void> => {
  const files =
    (req.files as Express.Multer.File[]) || (req.file ? [req.file] : []);
  const folder = req.query?.folder ?? req.body?.folder;

  try {
    if (!files || files.length === 0) {
      res.status(400).json({ success: false, message: 'No files uploaded' });
      return;
    }

    const uploadResults: UploadedFileEntry[] = [];
    for (const file of files) {
      const saved = await finalizeDiskFileLocation(
        file,
        UPLOAD_DIR,
        PUBLIC_UPLOAD_PREFIX,
        folder,
        'cms-uploads'
      );
      uploadResults.push(saved);
    }

    res.status(200).json({
      success: true,
      files: uploadResults.map(toPublicFileResponseItem),
      url: uploadResults[0]?.url || '',
      path: uploadResults[0]?.path || '',
    });
  } catch (error: any) {
    removeMulterTempFiles(files, UPLOAD_DIR, folder, 'cms-uploads');
    const statusCode =
      error instanceof UploadValidationError || error?.name === 'UploadValidationError'
        ? error.statusCode || 400
        : 500;
    if (statusCode >= 500) {
      console.error('Upload error:', error);
    }
    res.status(statusCode).json({ success: false, message: error.message || 'Upload failed' });
  }
};

// Delete a locally uploaded public file cleanly (safely ignores legacy Antryk/external URLs)
export const deleteUploadedFile = async (req: Request, res: Response): Promise<void> => {
  try {
    const target =
      req.body?.url ||
      req.body?.path ||
      req.body?.key ||
      req.query?.url ||
      req.query?.path ||
      req.query?.key;

    if (!target || typeof target !== 'string' || !target.trim()) {
      res.status(400).json({
        success: false,
        message: 'File path or URL is required for deletion.',
      });
      return;
    }

    const normalizedTarget =
      !target.trim().startsWith('/') && !/^https?:\/\//i.test(target.trim())
        ? `${PUBLIC_UPLOAD_PREFIX}/${target.trim().replace(/^uploads\//i, '')}`
        : target.trim();

    const result = deleteLocalStoredFile(normalizedTarget, 'public');

    res.status(200).json({
      success: true,
      deleted: result.deleted,
      external: result.external,
      relativePath: result.relativePath || null,
      message: result.deleted
        ? 'File deleted successfully.'
        : result.external
          ? 'External URL preserved (no local file removed).'
          : 'File not found on local storage.',
    });
  } catch (error: any) {
    console.error('Delete file error:', error);
    res.status(500).json({ success: false, message: error.message || 'Delete failed' });
  }
};

// Protected endpoint: upload confidential document into PROTECTED_UPLOAD_DIR (not publicly served)
export const uploadProtectedFile = async (req: Request, res: Response): Promise<void> => {
  try {
    const file =
      req.file ||
      (Array.isArray(req.files) ? (req.files as Express.Multer.File[])[0] : undefined);

    if (!file) {
      res.status(400).json({ success: false, message: 'No file uploaded' });
      return;
    }

    const folder = req.query?.folder ?? req.body?.folder;
    const saved = await finalizeDiskFileLocation(
      file,
      PROTECTED_UPLOAD_DIR,
      PROTECTED_UPLOAD_PREFIX,
      folder,
      'confidential'
    );

    const replacedPrevious = cleanupReplacedFileIfRequested(req, saved.url, 'protected');

    res.status(200).json({
      success: true,
      protected: true,
      files: [toPublicFileResponseItem(saved)],
      url: saved.url,
      path: saved.path,
      replacedPrevious,
    });
  } catch (error: any) {
    const statusCode =
      error instanceof UploadValidationError || error?.name === 'UploadValidationError'
        ? error.statusCode || 400
        : 500;
    if (statusCode >= 500) {
      console.error('Protected upload error:', error);
    }
    res.status(statusCode).json({ success: false, message: error.message || 'Protected upload failed' });
  }
};

// Protected download endpoint: serves confidential documents only to authenticated users
export const serveProtectedFile = async (req: Request, res: Response): Promise<void> => {
  try {
    const rawParam = (req.params as Record<string, string | string[]>).filePath;
    const combined = Array.isArray(rawParam)
      ? rawParam.join('/')
      : rawParam ||
        [req.params.folder, req.params.filename].filter(Boolean).join('/');

    const targetPath = resolveSafeStoragePath(PROTECTED_UPLOAD_DIR, String(combined || ''));
    if (!targetPath || !fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
      res.status(404).json({
        success: false,
        message: 'Protected document not found.',
      });
      return;
    }

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'private, no-store');
    res.sendFile(targetPath);
  } catch (error: any) {
    console.error('Serve protected file error:', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to read document' });
  }
};

// Protected delete endpoint
export const deleteProtectedFile = async (req: Request, res: Response): Promise<void> => {
  try {
    const target =
      req.body?.url ||
      req.body?.path ||
      req.body?.key ||
      req.query?.url ||
      req.query?.path ||
      req.query?.key;

    if (!target || typeof target !== 'string' || !target.trim()) {
      res.status(400).json({
        success: false,
        message: 'Protected file path or key is required for deletion.',
      });
      return;
    }

    const normalizedTarget =
      !target.trim().startsWith('/') && !/^https?:\/\//i.test(target.trim())
        ? `${PROTECTED_UPLOAD_PREFIX}/${target.trim()}`
        : target.trim();

    const result = deleteLocalStoredFile(normalizedTarget, 'protected');

    res.status(200).json({
      success: true,
      deleted: result.deleted,
      relativePath: result.relativePath || null,
      message: result.deleted
        ? 'Protected document deleted successfully.'
        : 'Protected document not found.',
    });
  } catch (error: any) {
    console.error('Delete protected file error:', error);
    res.status(500).json({ success: false, message: error.message || 'Delete failed' });
  }
};
