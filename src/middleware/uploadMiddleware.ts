import fs from 'fs';
import path from 'path';
import { Request, Response, NextFunction } from 'express';
import multer, { FileFilterCallback } from 'multer';
import { v4 as uuidv4 } from 'uuid';
import {
  UPLOAD_DIR,
  PROTECTED_UPLOAD_DIR,
  MAX_UPLOAD_FILE_SIZE_BYTES,
  MAX_UPLOAD_FILE_SIZE_MB,
  sanitizeModuleFolder,
} from '../config/storage';

export class UploadValidationError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number = 400) {
    super(message);
    this.name = 'UploadValidationError';
    this.statusCode = statusCode;
  }
}

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
]);

export const ALLOWED_IMAGE_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.gif',
  '.svg',
]);

export const ALLOWED_DOCUMENT_MIME_TYPES = new Set([
  ...ALLOWED_IMAGE_MIME_TYPES,
  'application/pdf',
]);

export const ALLOWED_DOCUMENT_EXTENSIONS = new Set([
  ...ALLOWED_IMAGE_EXTENSIONS,
  '.pdf',
]);

const sanitizeOriginalFilename = (originalName: string): string => {
  const rawExt = path.extname(originalName || '').toLowerCase();
  const base = path
    .basename(originalName || 'file', rawExt)
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 64);

  const safeBase = base || 'file';
  const safeExt = /^\.[a-z0-9]+$/.test(rawExt) ? rawExt : '';
  return `${uuidv4()}_${safeBase}${safeExt}`;
};

const createDiskStorage = (rootDir: string, defaultFolder: string) =>
  multer.diskStorage({
    destination: (req: Request, _file, cb) => {
      try {
        const rawFolder = req.query?.folder ?? req.body?.folder;
        const folder = sanitizeModuleFolder(rawFolder, defaultFolder);
        const destDir = path.join(rootDir, folder);
        fs.mkdirSync(destDir, { recursive: true });
        cb(null, destDir);
      } catch (err: any) {
        cb(err, rootDir);
      }
    },
    filename: (_req, file, cb) => {
      cb(null, sanitizeOriginalFilename(file.originalname));
    },
  });

const createFileFilter =
  (allowedMimes: Set<string>, allowedExtensions: Set<string>, label: string) =>
  (_req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const mime = String(file.mimetype || '').toLowerCase();

    if (!allowedMimes.has(mime) || (ext && !allowedExtensions.has(ext))) {
      cb(
        new UploadValidationError(
          `Unsupported file type (${mime || ext || 'unknown'}). Allowed ${label}: ${Array.from(
            allowedExtensions
          ).join(', ')}`,
          400
        )
      );
      return;
    }

    cb(null, true);
  };

export const publicFileUpload = multer({
  storage: createDiskStorage(UPLOAD_DIR, 'cms-uploads'),
  limits: {
    fileSize: MAX_UPLOAD_FILE_SIZE_BYTES,
    files: 20,
  },
  fileFilter: createFileFilter(
    ALLOWED_DOCUMENT_MIME_TYPES,
    ALLOWED_DOCUMENT_EXTENSIONS,
    'images and PDFs'
  ),
});

export const imageOnlyUpload = multer({
  storage: createDiskStorage(UPLOAD_DIR, 'cms-uploads'),
  limits: {
    fileSize: MAX_UPLOAD_FILE_SIZE_BYTES,
    files: 20,
  },
  fileFilter: createFileFilter(
    ALLOWED_IMAGE_MIME_TYPES,
    ALLOWED_IMAGE_EXTENSIONS,
    'images'
  ),
});

export const protectedDocumentUpload = multer({
  storage: createDiskStorage(PROTECTED_UPLOAD_DIR, 'confidential'),
  limits: {
    fileSize: MAX_UPLOAD_FILE_SIZE_BYTES,
    files: 10,
  },
  fileFilter: createFileFilter(
    ALLOWED_DOCUMENT_MIME_TYPES,
    ALLOWED_DOCUMENT_EXTENSIONS,
    'confidential documents (PDF / images)'
  ),
});

/**
 * Converts Multer and file-validation errors into clean 400/413 JSON responses.
 */
export const handleUploadErrors = (
  err: any,
  _req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (!err) {
    next();
    return;
  }

  if (err instanceof multer.MulterError) {
    const isTooLarge = err.code === 'LIMIT_FILE_SIZE';
    const message = isTooLarge
      ? `File size exceeds the ${MAX_UPLOAD_FILE_SIZE_MB}MB limit.`
      : err.message || 'Invalid multipart file upload.';
    res.status(isTooLarge ? 413 : 400).json({
      success: false,
      code: err.code,
      message,
    });
    return;
  }

  if (err instanceof UploadValidationError || err?.name === 'UploadValidationError') {
    res.status(err.statusCode || 400).json({
      success: false,
      message: err.message,
    });
    return;
  }

  next(err);
};
