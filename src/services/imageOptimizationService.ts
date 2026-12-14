import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import {
  IMAGE_COMPRESSION_THRESHOLD_BYTES,
  IMAGE_MAX_HEIGHT,
  IMAGE_MAX_WIDTH,
  IMAGE_QUALITY,
  MAX_IMAGE_DIMENSION_PX,
  MAX_IMAGE_INPUT_PIXELS,
} from '../config/storage';
import { UploadValidationError } from '../middleware/uploadMiddleware';

export interface ProcessedFileResult {
  optimized: boolean;
  originalSize: number;
  size: number;
  width?: number;
  height?: number;
}

const RASTER_IMAGE_FORMATS = new Set(['jpeg', 'png', 'webp', 'gif']);

const removeFileQuietly = async (filePath: string): Promise<void> => {
  try {
    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
    }
  } catch {
    // Ignore cleanup errors on already removed files
  }
};

const isPdfFile = (filePath: string, mimeType: string): boolean => {
  const ext = path.extname(filePath).toLowerCase();
  const mime = String(mimeType || '').toLowerCase();
  return ext === '.pdf' || mime === 'application/pdf';
};

const isSvgFile = (filePath: string, mimeType: string): boolean => {
  const ext = path.extname(filePath).toLowerCase();
  const mime = String(mimeType || '').toLowerCase();
  return ext === '.svg' || mime === 'image/svg+xml';
};

const applySharpCompression = async (
  inputBuffer: Buffer,
  format: string,
  width?: number,
  height?: number
): Promise<{ data: Buffer; width?: number; height?: number }> => {
  const pipeline = sharp(inputBuffer, {
    failOn: 'error',
    animated: format === 'gif',
    limitInputPixels: MAX_IMAGE_INPUT_PIXELS,
  })
    .rotate()
    .resize({
      width: IMAGE_MAX_WIDTH,
      height: IMAGE_MAX_HEIGHT,
      fit: 'inside',
      withoutEnlargement: true,
    });

  switch (format) {
    case 'jpeg':
      pipeline.jpeg({ quality: IMAGE_QUALITY, mozjpeg: true, progressive: true });
      break;
    case 'png':
      pipeline.png({
        compressionLevel: 9,
        adaptiveFiltering: true,
        palette: true,
        quality: Math.max(IMAGE_QUALITY, 85),
      });
      break;
    case 'webp':
      pipeline.webp({ quality: IMAGE_QUALITY, effort: 5 });
      break;
    case 'gif':
      pipeline.gif({ effort: 7 });
      break;
    default:
      break;
  }

  const { data, info } = await pipeline.toBuffer({ resolveWithObject: true });

  // Avoid enlarging a file whose dimensions did not need downscaling
  const wasResizedDown =
    typeof width === 'number' &&
    typeof height === 'number' &&
    (width > IMAGE_MAX_WIDTH || height > IMAGE_MAX_HEIGHT);

  if (!wasResizedDown && data.length >= inputBuffer.length) {
    return { data: inputBuffer, width, height };
  }

  return { data, width: info.width, height: info.height };
};

/**
 * Validates and selectively optimizes uploaded files after Multer writes them to disk:
 * - PDFs: never passed to Sharp; kept untouched after non-empty validation.
 * - SVGs: preserved as vector XML without rasterization.
 * - Raster images <= 1 MB: validated for real image headers and dimension limits, stored uncompressed.
 * - Raster images > 1 MB (up to 10 MB): validated, resized (within 1920x1920), and compressed with Sharp.
 */
export const processUploadedFileOnDisk = async (
  filePath: string,
  mimeType: string,
  reportedSize?: number
): Promise<ProcessedFileResult> => {
  const stat = await fs.promises.stat(filePath);
  const originalSize = stat.size || reportedSize || 0;

  if (originalSize <= 0) {
    await removeFileQuietly(filePath);
    throw new UploadValidationError('Uploaded file is empty.', 400);
  }

  // Never compress PDFs using Sharp
  if (isPdfFile(filePath, mimeType)) {
    return {
      optimized: false,
      originalSize,
      size: originalSize,
    };
  }

  // Keep SVG vectors untouched (validate basic SVG marker)
  if (isSvgFile(filePath, mimeType)) {
    const svgContent = await fs.promises.readFile(filePath, 'utf8');
    if (!/<svg[\s>]/i.test(svgContent)) {
      await removeFileQuietly(filePath);
      throw new UploadValidationError('Invalid SVG file.', 400);
    }
    return {
      optimized: false,
      originalSize,
      size: originalSize,
    };
  }

  const inputBuffer = await fs.promises.readFile(filePath);
  let metadata: sharp.Metadata;

  try {
    metadata = await sharp(inputBuffer, {
      failOn: 'error',
      limitInputPixels: MAX_IMAGE_INPUT_PIXELS,
    }).metadata();
  } catch {
    await removeFileQuietly(filePath);
    throw new UploadValidationError(
      'Invalid or corrupted image file, or image exceeds pixel safety limits.',
      400
    );
  }

  const format = String(metadata.format || '').toLowerCase();
  const width = metadata.width || 0;
  const height = metadata.height || 0;

  if (!RASTER_IMAGE_FORMATS.has(format) || width <= 0 || height <= 0) {
    await removeFileQuietly(filePath);
    throw new UploadValidationError(
      'Uploaded image could not be decoded as a supported image format.',
      400
    );
  }

  // Images up to 1 MB are stored without compression once they pass format and dimension checks
  if (originalSize <= IMAGE_COMPRESSION_THRESHOLD_BYTES) {
    if (width > MAX_IMAGE_DIMENSION_PX || height > MAX_IMAGE_DIMENSION_PX) {
      await removeFileQuietly(filePath);
      throw new UploadValidationError(
        `Image dimensions (${width}x${height}) exceed the maximum allowed limit of ${MAX_IMAGE_DIMENSION_PX}x${MAX_IMAGE_DIMENSION_PX}px.`,
        400
      );
    }

    return {
      optimized: false,
      originalSize,
      size: originalSize,
      width,
      height,
    };
  }

  // Images above 1 MB are resized and compressed via Sharp while maintaining visual quality
  try {
    const result = await applySharpCompression(inputBuffer, format, width, height);
    await fs.promises.writeFile(filePath, result.data);

    return {
      optimized: result.data !== inputBuffer,
      originalSize,
      size: result.data.length,
      width: result.width,
      height: result.height,
    };
  } catch (err: any) {
    await removeFileQuietly(filePath);
    throw new UploadValidationError(
      err?.message || 'Failed to optimize uploaded image.',
      400
    );
  }
};
