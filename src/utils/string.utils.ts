/**
 * Generates initials from the given name.
 *
 * @remarks
 * This function takes a full name as input and returns the initials.
 *
 * @param name - The full name from which initials are generated.
 * @returns The initials generated from the name.
 *
 * @example
 * ```typescript
 * // Example 1:
 * const name1 = "John Doe";
 * const initials1 = getInitials(name1);
 * console.log(initials1); // Output: "JD"
 *
 * // Example 2:
 * const name2 = "Alice Bob Charlie";
 * const initials2 = getInitials(name2);
 * console.log(initials2); // Output: "AC"
 * ```
 *
 * @public
 */
export function getInitials(name: string): string {
  if (typeof name !== 'string') {
    return '';
  }

  const trimmed = name.trim();
  if (!trimmed) {
    return '';
  }

  const words = trimmed.split(/\s+/);

  const getCharAt = (word: string) => word.charAt(0).toUpperCase();

  if (words.length === 1) {
    return trimmed.substring(0, 2).toUpperCase();
  }

  if (words.length === 2) {
    return words.map(getCharAt).join('');
  }

  return words
    .filter((_, index) => index % 2 === 0)
    .slice(0, 2)
    .map(getCharAt)
    .join('');
}

/**
 * Checks whether the provided string is a valid HTTP(S) URL without control characters.
 *
 * @param uri - The string to be checked as a URL.
 * @returns A boolean indicating whether the provided string is a valid URL.
 *
 * @public
 */
export function isValidUrl(uri?: string): boolean {
  if (typeof uri !== 'string' || !uri || /[\p{Cc}\p{Cf}]/u.test(uri)) {
    return false;
  }

  try {
    const parsed = new URL(uri);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

const SAFE_URL_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:']);
const SAFE_MEDIA_PROTOCOLS = new Set(['http:', 'https:']);
const UNSAFE_SCHEME_REGEX = /^\s*(?:javascript|vbscript|data)\s*:/i;
const PROTOCOL_RELATIVE_OR_BACKSLASH_REGEX = /^(?:\/\/|\/\\|\\)/;
const CSS_LENGTH_REGEX =
  /^(?:0|\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|ch|ex|vmin|vmax|dvh|svh|lvh))$/i;
const CSS_ASPECT_RATIO_REGEX =
  /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i;

function sanitizeUrlWithProtocols(
  uri: string | undefined,
  allowedProtocols: Set<string>,
  fallback: string
): string {
  if (typeof uri !== 'string' || !uri) {
    return fallback;
  }

  // Strip Unicode control and format characters and trim whitespace
  const cleaned = uri.replace(/[\p{Cc}\p{Cf}]+/gu, '').trim();
  if (!cleaned) {
    return fallback;
  }

  if (UNSAFE_SCHEME_REGEX.test(cleaned)) {
    return fallback;
  }

  // Reject protocol-relative URLs (//host) and backslash-prefixed URLs (/\host, \\host)
  if (PROTOCOL_RELATIVE_OR_BACKSLASH_REGEX.test(cleaned)) {
    return fallback;
  }

  // Allow safe relative paths, query strings, and fragment identifiers
  if (
    cleaned.startsWith('/') ||
    cleaned.startsWith('#') ||
    cleaned.startsWith('?') ||
    cleaned.startsWith('./') ||
    cleaned.startsWith('../')
  ) {
    return cleaned;
  }

  try {
    const parsed = new URL(cleaned);
    return allowedProtocols.has(parsed.protocol) ? cleaned : fallback;
  } catch {
    // Relative path without leading slash (e.g. "docs/getting-started")
    return /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(cleaned) ? fallback : cleaned;
  }
}

/**
 * Sanitizes a URL string to prevent XSS via `javascript:`, `vbscript:`, or `data:` URI schemes
 * and protocol-relative (`//`, `/\`) open redirects.
 * Allows relative URLs (`/`, `#`, `?`, `./`, `../`) and safe protocols (`http:`, `https:`, `mailto:`, `tel:`).
 *
 * @param uri - The URL string to sanitize.
 * @param fallback - Fallback URL when the input is unsafe or empty (defaults to `'#'`).
 * @returns A safe URL string.
 */
export function sanitizeUrl(uri?: string, fallback = '#'): string {
  return sanitizeUrlWithProtocols(uri, SAFE_URL_PROTOCOLS, fallback);
}

/**
 * Sanitizes a media URL string (`<img src>`, CSS `background-image`).
 * Only permits `http:`, `https:`, and safe relative paths (blocks `mailto:`, `tel:`, `data:`, `javascript:`, `//`, `/\`).
 *
 * @param uri - The media URL string to sanitize.
 * @param fallback - Fallback URL when the input is unsafe or empty (defaults to `''`).
 * @returns A safe media URL string.
 */
export function sanitizeMediaUrl(uri?: string, fallback = ''): string {
  return sanitizeUrlWithProtocols(uri, SAFE_MEDIA_PROTOCOLS, fallback);
}

/**
 * Sanitizes a CSS length value (number or string) to prevent SSR inline style injection.
 *
 * @param value - A finite non-negative pixel number or a CSS length string (e.g. `'4rem'`, `'100%'`, `'24px'`).
 * @returns A safe CSS length string or `undefined` if invalid.
 */
export function sanitizeCssLength(value?: string | number): string | undefined {
  if (typeof value === 'number') {
    return Number.isFinite(value) && value >= 0 ? `${value}px` : undefined;
  }

  if (typeof value !== 'string') {
    return undefined;
  }

  const trimmed = value.trim();
  return CSS_LENGTH_REGEX.test(trimmed) ? trimmed : undefined;
}

/**
 * Sanitizes a CSS `aspect-ratio` value to prevent SSR inline style injection.
 *
 * @param value - A CSS aspect-ratio string (e.g. `'16/9'`, `'16 / 9'`, `'1.5'`, `'auto'`).
 * @returns A safe aspect-ratio string or `undefined` if invalid.
 */
export function sanitizeAspectRatio(value?: string): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const trimmed = value.trim();
  return CSS_ASPECT_RATIO_REGEX.test(trimmed) ? trimmed : undefined;
}
