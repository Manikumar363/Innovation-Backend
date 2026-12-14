import fs from 'fs';
import path from 'path';

export const PUBLIC_UPLOAD_PREFIX = '/uploads';
export const PROTECTED_UPLOAD_PREFIX = '/api/upload/protected';

export const UPLOAD_DIR: string = path.resolve(
  process.env.UPLOAD_DIR?.trim() || path.join(process.cwd(), 'uploads')
);

export const PROTECTED_UPLOAD_DIR: string = path.resolve(
  process.env.PROTECTED_UPLOAD_DIR?.trim() || path.join(process.cwd(), 'protected-uploads')
);

const parsedMaxSizeMb = Number(process.env.MAX_UPLOAD_FILE_SIZE_MB);
export const MAX_UPLOAD_FILE_SIZE_MB: number =
  Number.isFinite(parsedMaxSizeMb) && parsedMaxSizeMb > 0 ? parsedMaxSizeMb : 10;
export const MAX_UPLOAD_FILE_SIZE_BYTES: number = Math.round(
  MAX_UPLOAD_FILE_SIZE_MB * 1024 * 1024
);

const parsedThresholdMb = Number(process.env.IMAGE_COMPRESSION_THRESHOLD_MB);
export const IMAGE_COMPRESSION_THRESHOLD_MB: number =
  Number.isFinite(parsedThresholdMb) && parsedThresholdMb > 0 ? parsedThresholdMb : 1;
export const IMAGE_COMPRESSION_THRESHOLD_BYTES: number = Math.round(
  IMAGE_COMPRESSION_THRESHOLD_MB * 1024 * 1024
);

const parsedMaxDimension = Number(process.env.MAX_IMAGE_DIMENSION_PX);
export const MAX_IMAGE_DIMENSION_PX: number =
  Number.isFinite(parsedMaxDimension) && parsedMaxDimension > 0 ? parsedMaxDimension : 6000;

const parsedResizeWidth = Number(process.env.IMAGE_MAX_WIDTH);
export const IMAGE_MAX_WIDTH: number =
  Number.isFinite(parsedResizeWidth) && parsedResizeWidth > 0 ? parsedResizeWidth : 1920;

const parsedResizeHeight = Number(process.env.IMAGE_MAX_HEIGHT);
export const IMAGE_MAX_HEIGHT: number =
  Number.isFinite(parsedResizeHeight) && parsedResizeHeight > 0 ? parsedResizeHeight : 1920;

const parsedQuality = Number(process.env.IMAGE_QUALITY);
export const IMAGE_QUALITY: number =
  Number.isFinite(parsedQuality) && parsedQuality >= 1 && parsedQuality <= 100
    ? Math.round(parsedQuality)
    : 82;

export const MAX_IMAGE_INPUT_PIXELS = 100_000_000;

/**
 * Ensures root public and protected storage directories exist on disk.
 */
export const ensureStorageDirectories = (): void => {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  fs.mkdirSync(PROTECTED_UPLOAD_DIR, { recursive: true });
};

/**
 * Sanitizes a requested module folder path, preventing path traversal and normalizing slashes.
 */
export const sanitizeModuleFolder = (
  rawFolder: unknown,
  fallback: string = 'cms-uploads'
): string => {
  const normalized = String(rawFolder || '')
    .trim()
    .replace(/\\/g, '/');

  if (!normalized || normalized.toLowerCase() === 'uploads') {
    return fallback;
  }

  const segments = normalized
    .split('/')
    .map((seg) => seg.trim())
    .filter((seg) => seg && seg !== '.' && seg !== '..')
    .map((seg) =>
      seg
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, '-')
        .replace(/^-+|-+$/g, '')
    )
    .filter(Boolean);

  // Strip accidental leading 'uploads' segment so files never nest under uploads/uploads
  if (segments[0] === 'uploads') {
    segments.shift();
  }

  return segments.length > 0 ? segments.join('/') : fallback;
};

/**
 * Resolves a relative file path inside rootDir and rejects any directory traversal attempt.
 */
export const resolveSafeStoragePath = (
  rootDir: string,
  relativeFilePath: string
): string | null => {
  const cleanRel = String(relativeFilePath || '')
    .trim()
    .replace(/\\/g, '/')
    .replace(/^\/+/, '');
  if (!cleanRel || cleanRel.includes('..')) {
    return null;
  }

  const resolvedRoot = path.resolve(rootDir);
  const resolvedTarget = path.resolve(resolvedRoot, cleanRel);

  if (
    resolvedTarget === resolvedRoot ||
    !resolvedTarget.startsWith(resolvedRoot + path.sep)
  ) {
    return null;
  }

  return resolvedTarget;
};

export interface ParsedLocalMediaReference {
  scope: 'public' | 'protected';
  relativePath: string;
  publicUrlPath: string;
}

/**
 * Parses relative local paths (/uploads/... or /api/upload/protected/...) as well as full API URLs
 * pointing to those routes. Returns null for external URLs (e.g. Antryk or Unsplash).
 */
export const parseLocalMediaReference = (
  inputUrlOrPath?: unknown
): ParsedLocalMediaReference | null => {
  const raw = String(inputUrlOrPath || '').trim();
  if (!raw) return null;

  let pathname = raw;
  if (/^https?:\/\//i.test(raw)) {
    try {
      pathname = new URL(raw).pathname;
    } catch {
      return null;
    }
  } else {
    pathname = raw.split('?')[0].split('#')[0];
  }

  const normalizedPath = pathname.replace(/\\/g, '/');

  if (normalizedPath.startsWith(`${PUBLIC_UPLOAD_PREFIX}/`)) {
    const rel = normalizedPath.slice(PUBLIC_UPLOAD_PREFIX.length + 1);
    if (!rel || rel.includes('..')) return null;
    return {
      scope: 'public',
      relativePath: rel,
      publicUrlPath: `${PUBLIC_UPLOAD_PREFIX}/${rel}`,
    };
  }

  if (normalizedPath.startsWith('uploads/')) {
    const rel = normalizedPath.slice('uploads/'.length);
    if (!rel || rel.includes('..')) return null;
    return {
      scope: 'public',
      relativePath: rel,
      publicUrlPath: `${PUBLIC_UPLOAD_PREFIX}/${rel}`,
    };
  }

  if (normalizedPath.startsWith(`${PROTECTED_UPLOAD_PREFIX}/`)) {
    const rel = normalizedPath.slice(PROTECTED_UPLOAD_PREFIX.length + 1);
    if (!rel || rel.includes('..')) return null;
    return {
      scope: 'protected',
      relativePath: rel,
      publicUrlPath: `${PROTECTED_UPLOAD_PREFIX}/${rel}`,
    };
  }

  return null;
};

/**
 * Returns the configured backend origin from environment variables (trailing slashes stripped),
 * or empty string when dynamic request-derived origin should be used.
 */
export const getConfiguredBackendOrigin = (): string => {
  const raw =
    process.env.BACKEND_BASE_URL ||
    process.env.MEDIA_BASE_URL ||
    process.env.APP_URL ||
    process.env.BASE_URL ||
    '';
  return raw.trim().replace(/\/+$/, '');
};

export interface RequestLikeForOrigin {
  protocol?: string;
  secure?: boolean;
  headers?: Record<string, string | string[] | undefined>;
  get?: (name: string) => string | undefined;
}

/**
 * Resolves the public backend origin (e.g. https://api.innpr.iq in production with SSL,
 * or http://localhost:5000 locally) without hardcoding any domain.
 */
export const resolveBackendOrigin = (req?: RequestLikeForOrigin): string => {
  const configured = getConfiguredBackendOrigin();
  if (configured) {
    return configured;
  }

  if (req) {
    const forwardedProtoHeader = req.headers?.['x-forwarded-proto'];
    const rawProto = Array.isArray(forwardedProtoHeader)
      ? forwardedProtoHeader[0]
      : forwardedProtoHeader;
    let proto = rawProto ? rawProto.split(',')[0].trim().toLowerCase() : '';

    if (!proto) {
      const cfVisitor = req.headers?.['cf-visitor'];
      const cfStr = Array.isArray(cfVisitor) ? cfVisitor[0] : cfVisitor;
      if (typeof cfStr === 'string' && /"scheme"\s*:\s*"https"/i.test(cfStr)) {
        proto = 'https';
      }
    }

    if (!proto) {
      proto = req.secure ? 'https' : req.protocol || 'http';
    }

    const forwardedHostHeader = req.headers?.['x-forwarded-host'];
    const rawForwardedHost = Array.isArray(forwardedHostHeader)
      ? forwardedHostHeader[0]
      : forwardedHostHeader;
    const host =
      (rawForwardedHost ? rawForwardedHost.split(',')[0].trim() : '') ||
      req.get?.('host') ||
      '';

    if (host) {
      return `${proto}://${host}`.replace(/\/+$/, '');
    }
  }

  const port = process.env.PORT || '5000';
  return `http://localhost:${port}`;
};

/**
 * Resolves relative local media upload paths (/uploads/..., uploads/..., /api/upload/protected/...)
 * into complete absolute URLs for API responses. Preserves external URLs (Antryk, Unsplash, etc.)
 * and non-media paths (e.g. /contact) untouched.
 */
export const resolveMediaUrlForResponse = (
  inputUrlOrPath: string,
  origin: string
): string => {
  const raw = String(inputUrlOrPath || '').trim();
  if (!raw || !origin) return inputUrlOrPath;

  // Preserve external absolute URLs, protocol-relative URLs, data URIs, and blob URIs
  if (/^(https?:)?\/\//i.test(raw) || /^data:/i.test(raw) || /^blob:/i.test(raw)) {
    return inputUrlOrPath;
  }

  if (
    raw.startsWith(`${PUBLIC_UPLOAD_PREFIX}/`) ||
    raw.startsWith('uploads/') ||
    raw.startsWith(`${PROTECTED_UPLOAD_PREFIX}/`)
  ) {
    const parsed = parseLocalMediaReference(raw);
    if (parsed) {
      return `${origin}${parsed.publicUrlPath}`;
    }
  }

  return inputUrlOrPath;
};

/**
 * Normalizes a local upload URL pointing to this backend's origin back into a relative DB-safe
 * path (/uploads/...). External URLs (Antryk, Unsplash, third-party domains) are never modified.
 */
export const normalizeOwnOriginMediaUrlForStorage = (
  inputUrlOrPath: string,
  reqOrigin?: string
): string => {
  const raw = String(inputUrlOrPath || '').trim();
  if (!raw) return inputUrlOrPath;

  if (
    raw.startsWith(`${PUBLIC_UPLOAD_PREFIX}/`) ||
    raw.startsWith('uploads/') ||
    raw.startsWith(`${PROTECTED_UPLOAD_PREFIX}/`)
  ) {
    const parsed = parseLocalMediaReference(raw);
    return parsed ? parsed.publicUrlPath : inputUrlOrPath;
  }

  if (!/^https?:\/\//i.test(raw)) {
    return inputUrlOrPath;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(raw);
  } catch {
    return inputUrlOrPath;
  }

  const localRef = parseLocalMediaReference(raw);
  if (!localRef) {
    return inputUrlOrPath;
  }

  const knownHosts = new Set<string>();
  for (const candidate of [getConfiguredBackendOrigin(), reqOrigin || '']) {
    if (!candidate) continue;
    try {
      knownHosts.add(new URL(candidate).host.toLowerCase());
    } catch {
      // Ignore malformed candidate origin
    }
  }

  if (knownHosts.has(parsedUrl.host.toLowerCase())) {
    return localRef.publicUrlPath;
  }

  return inputUrlOrPath;
};

/**
 * Normalizes a local upload URL (e.g. http://localhost:5000/uploads/...) into a DB-safe relative
 * path (/uploads/...). External URLs (Antryk, Unsplash, etc.) are returned unchanged.
 */
export const toRelativeMediaPath = (inputUrlOrPath?: unknown): string => {
  const raw = String(inputUrlOrPath || '').trim();
  if (!raw) return '';
  const localRef = parseLocalMediaReference(raw);
  return localRef ? localRef.publicUrlPath : raw;
};

export interface DeleteLocalFileResult {
  deleted: boolean;
  external: boolean;
  relativePath?: string;
  scope?: 'public' | 'protected';
}

/**
 * Deletes a locally stored file if the given URL/path points inside UPLOAD_DIR or PROTECTED_UPLOAD_DIR.
 * External URLs (such as legacy Antryk URLs) are safely ignored without error.
 */
export const deleteLocalStoredFile = (
  inputUrlOrPath?: unknown,
  allowedScope?: 'public' | 'protected'
): DeleteLocalFileResult => {
  const raw = String(inputUrlOrPath || '').trim();
  if (!raw) {
    return { deleted: false, external: false };
  }

  const parsed = parseLocalMediaReference(raw);
  if (!parsed) {
    return {
      deleted: false,
      external: /^https?:\/\//i.test(raw),
    };
  }

  if (allowedScope && parsed.scope !== allowedScope) {
    return {
      deleted: false,
      external: false,
      scope: parsed.scope,
      relativePath: parsed.relativePath,
    };
  }

  const rootDir = parsed.scope === 'protected' ? PROTECTED_UPLOAD_DIR : UPLOAD_DIR;
  const targetPath = resolveSafeStoragePath(rootDir, parsed.relativePath);
  if (!targetPath) {
    return { deleted: false, external: false };
  }

  if (fs.existsSync(targetPath)) {
    const stat = fs.statSync(targetPath);
    if (stat.isFile()) {
      fs.unlinkSync(targetPath);
      return {
        deleted: true,
        external: false,
        scope: parsed.scope,
        relativePath: parsed.relativePath,
      };
    }
  }

  return {
    deleted: false,
    external: false,
    scope: parsed.scope,
    relativePath: parsed.relativePath,
  };
};
