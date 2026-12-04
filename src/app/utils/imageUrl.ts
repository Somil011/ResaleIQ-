const FALLBACK_CAR_IMAGE =
  'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop';

const BACKEND_BASE_URL =
  ((import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_API_BASE_URL ||
    'http://localhost:8000').replace(/\/+$/, '');

/**
 * Resolve a stored car image path or URL for rendering.
 * Absolute URLs (e.g. Cloudinary https://...) are returned unchanged;
 * legacy relative paths (e.g. /uploads/...) are prefixed with the backend base URL.
 */
export function resolveCarImageUrl(imagePath?: string | null): string {
  if (!imagePath) {
    return FALLBACK_CAR_IMAGE;
  }

  const trimmed = imagePath.trim();
  if (!trimmed) {
    return FALLBACK_CAR_IMAGE;
  }

  if (/^(https?:)?\/\//i.test(trimmed) || /^(data|blob):/i.test(trimmed)) {
    return trimmed;
  }

  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${BACKEND_BASE_URL}${normalizedPath}`;
}
