import { Request, Response, NextFunction } from 'express';
import {
  normalizeOwnOriginMediaUrlForStorage,
  resolveBackendOrigin,
  resolveMediaUrlForResponse,
} from '../config/storage';

const NON_MEDIA_URL_KEYS = new Set([
  'buttonurl',
  'buttonlink',
  'primarybuttonurl',
  'secondarybuttonurl',
  'linkurl',
  'websiteurl',
  'mapembedurl',
  'maplocationurl',
  'redirecturl',
  'callbackurl',
  'targeturl',
  'relativepath',
  'key',
]);

const WRITE_METHODS = new Set(['POST', 'PUT', 'PATCH']);
const MEDIA_WRAPPED_SYMBOL = Symbol('mediaJsonWrapped');

const isNonMediaKey = (key?: string): boolean =>
  Boolean(key && NON_MEDIA_URL_KEYS.has(key.toLowerCase()));

const unwrapJsonValue = (value: unknown): unknown => {
  if (!value || typeof value !== 'object') return value;
  if (value instanceof Date || Buffer.isBuffer(value) || value instanceof RegExp) {
    return value;
  }

  const obj = value as Record<string, any>;
  if (obj._bsontype === 'ObjectId' || typeof obj.toHexString === 'function') {
    return obj.toString();
  }

  if (typeof obj.toJSON === 'function') {
    return obj.toJSON();
  }

  return value;
};

const transformPayloadStrings = (
  value: unknown,
  currentKey: string | undefined,
  transformString: (input: string) => string,
  ancestors: WeakSet<object>
): unknown => {
  if (typeof value === 'string') {
    return isNonMediaKey(currentKey) ? value : transformString(value);
  }

  if (value === null || value === undefined || typeof value !== 'object') {
    return value;
  }

  if (value instanceof Date || Buffer.isBuffer(value) || value instanceof RegExp) {
    return value;
  }

  if (ancestors.has(value)) {
    return value;
  }
  ancestors.add(value);

  try {
    const unwrapped = unwrapJsonValue(value);
    if (typeof unwrapped === 'string') {
      return isNonMediaKey(currentKey) ? unwrapped : transformString(unwrapped);
    }

    if (
      unwrapped === null ||
      unwrapped === undefined ||
      typeof unwrapped !== 'object' ||
      unwrapped instanceof Date ||
      Buffer.isBuffer(unwrapped) ||
      unwrapped instanceof RegExp
    ) {
      return unwrapped;
    }

    const addedUnwrapped = unwrapped !== value;
    if (addedUnwrapped) {
      if (ancestors.has(unwrapped)) {
        return unwrapped;
      }
      ancestors.add(unwrapped);
    }

    try {
      if (Array.isArray(unwrapped)) {
        return unwrapped.map((item) =>
          transformPayloadStrings(item, currentKey, transformString, ancestors)
        );
      }

      const output: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(unwrapped as Record<string, unknown>)) {
        output[k] = transformPayloadStrings(v, k, transformString, ancestors);
      }
      return output;
    } finally {
      if (addedUnwrapped) {
        ancestors.delete(unwrapped);
      }
    }
  } finally {
    ancestors.delete(value);
  }
};

/**
 * Resolves all relative local media paths (/uploads/..., uploads/..., /api/upload/protected/...)
 * inside an arbitrary JSON response object or Mongoose document to complete absolute URLs.
 */
export const resolveMediaUrlsInResponse = (
  payload: unknown,
  req?: Request
): unknown => {
  const origin = resolveBackendOrigin(req);
  return transformPayloadStrings(
    payload,
    undefined,
    (str) => resolveMediaUrlForResponse(str, origin),
    new WeakSet()
  );
};

/**
 * Normalizes own-origin upload URLs inside write payloads back to relative DB-safe paths (/uploads/...).
 * Leaves external URLs (Antryk, Unsplash) and navigation URLs untouched.
 */
export const normalizeMediaUrlsInRequestBody = (
  payload: unknown,
  req?: Request
): unknown => {
  const origin = resolveBackendOrigin(req);
  return transformPayloadStrings(
    payload,
    undefined,
    (str) => normalizeOwnOriginMediaUrlForStorage(str, origin),
    new WeakSet()
  );
};

/**
 * Centralized Express middleware:
 * 1) Keeps MongoDB records relative by normalizing incoming own-origin media URLs on JSON writes.
 * 2) Resolves relative local media paths in every JSON response to full backend URLs.
 */
export const mediaUrlMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (
    WRITE_METHODS.has(req.method) &&
    req.body &&
    typeof req.body === 'object' &&
    !req.path.startsWith('/api/upload')
  ) {
    req.body = normalizeMediaUrlsInRequestBody(req.body, req);
  }

  const resAny = res as Response & { [MEDIA_WRAPPED_SYMBOL]?: boolean };
  if (!resAny[MEDIA_WRAPPED_SYMBOL]) {
    resAny[MEDIA_WRAPPED_SYMBOL] = true;
    const originalJson = res.json.bind(res);
    res.json = ((body?: unknown) => {
      const resolvedBody = resolveMediaUrlsInResponse(body, req);
      return originalJson(resolvedBody);
    }) as Response['json'];
  }

  next();
};
