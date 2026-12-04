const FALLBACK_CAR_IMAGE =
  'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop';

const BACKEND_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
).replace(/\/+$/, '').replace(/\/api$/, '');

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

  const normalizedPath = trimmed.startsWith('/')
    ? trimmed
    : `/${trimmed}`;

  return `${BACKEND_BASE_URL}${normalizedPath}`;
}