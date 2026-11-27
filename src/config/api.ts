/**
 * API & Backend Configuration for Vision Academy
 */

export const BACKEND_URL = (
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_BACKEND_URL) ||
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) ||
  'https://vision-academy-backend.onrender.com'
).replace(/\/+$/, '').replace(/\/api$/, '');

export const API_BASE = `${BACKEND_URL}/api`;

/**
 * Returns full API URL for a given path or relative endpoint.
 * Example: apiUrl('/courses') -> 'https://vision-academy-backend.onrender.com/api/courses'
 * Example: apiUrl('/api/courses') -> 'https://vision-academy-backend.onrender.com/api/courses'
 */
export function apiUrl(endpoint: string): string {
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
