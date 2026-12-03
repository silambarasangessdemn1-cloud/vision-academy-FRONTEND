/**
 * Centralized API Endpoints & Backend Configuration for Vision Academy
 * Single source of truth for all frontend-to-backend communication.
 */

export const BACKEND_PRESETS = {
  local: 'http://localhost:3000',
  localBackend: 'http://localhost:5001',
  production: 'https://vision-academy-backend.onrender.com',
} as const;

export type BackendTarget = keyof typeof BACKEND_PRESETS | 'env';

/**
 * Manual backend switch:
 * - 'env'          -> reads VITE_BACKEND_URL / VITE_API_URL from .env
 * - 'local'        -> forces http://localhost:3000 (integrated server.ts)
 * - 'localBackend' -> forces http://localhost:5001 (standalone backend/server.js)
 * - 'production'   -> forces https://vision-academy-backend.onrender.com
 */
export const MANUAL_BACKEND_TARGET: BackendTarget = 'env';

/**
 * Optional manual URL override (set a URL here to bypass .env and presets completely).
 * Example: 'http://localhost:5001' or 'https://vision-academy-backend.onrender.com'
 */
export const MANUAL_BACKEND_URL = '';

function normalizeBaseUrl(url: string): string {
  return url.trim().replace(/\/+$/, '').replace(/\/api$/, '');
}

function resolveBackendUrl(): string {
  if (MANUAL_BACKEND_URL.trim()) {
    return normalizeBaseUrl(MANUAL_BACKEND_URL);
  }

  if (MANUAL_BACKEND_TARGET !== 'env') {
    return normalizeBaseUrl(BACKEND_PRESETS[MANUAL_BACKEND_TARGET]);
  }

  const envUrl =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_BACKEND_URL) ||
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL);

  if (envUrl) {
    return normalizeBaseUrl(envUrl);
  }

  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    return normalizeBaseUrl(window.location.origin);
  }

  return BACKEND_PRESETS.production;
}

// Active Backend Base URL
export const BACKEND_URL: string = resolveBackendUrl();

// Common API Base URL
export const API_BASE = `${BACKEND_URL}/api`;

/**
 * Common API Endpoints Dictionary
 */
export const API_ENDPOINTS = {
  // Base & Health
  base: API_BASE,
  health: `${API_BASE}/health`,

  // Public Academic Content
  courses: `${API_BASE}/courses`,
  programs: `${API_BASE}/programs`,
  gallery: `${API_BASE}/gallery`,
  admission: `${API_BASE}/admission`,

  // Public User Authentication
  authMe: `${API_BASE}/auth/me`,
  authLogin: `${API_BASE}/auth/login`,
  authSignup: `${API_BASE}/auth/signup`,
  authLogout: `${API_BASE}/auth/logout`,

  // Course Registrations
  registrations: `${API_BASE}/registrations`,

  // Administrative Control
  adminMe: `${API_BASE}/admin/me`,
  adminLogin: `${API_BASE}/admin/login`,
  adminLogout: `${API_BASE}/admin/logout`,
  adminStats: `${API_BASE}/admin/stats`,
  adminCourses: `${API_BASE}/admin/courses`,
  adminPrograms: `${API_BASE}/admin/programs`,
  adminGallery: `${API_BASE}/admin/gallery`,
  adminAdmission: `${API_BASE}/admin/admission`,
  adminRegistrations: `${API_BASE}/admin/registrations`,

  // Cashfree PG Payments
  paymentConfig: `${API_BASE}/payments/config`,
  createOrder: `${API_BASE}/payments/cashfree/create-order`,
  verifyPayment: `${API_BASE}/payments/cashfree/verify`,
} as const;

/**
 * Normalizes any relative or absolute path into a complete backend endpoint URL.
 * Example: apiUrl('/courses') -> 'https://vision-academy-backend.onrender.com/api/courses'
 * Example: apiUrl('/api/courses') -> 'https://vision-academy-backend.onrender.com/api/courses'
 */
export function apiUrl(endpoint: string): string {
  if (!endpoint) return API_BASE;
  if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
    return endpoint;
  }
  const clean = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  if (clean.startsWith('/api/')) {
    return `${BACKEND_URL}${clean}`;
  }
  if (clean === '/api') {
    return `${BACKEND_URL}/api`;
  }
  return `${BACKEND_URL}/api${clean}`;
}

/**
 * Standard HTTP Fetch helper with common endpoint routing pre-configured.
 */
export async function apiFetch(endpoint: string, init?: RequestInit): Promise<Response> {
  const url = apiUrl(endpoint);
  return fetch(url, init);
}
