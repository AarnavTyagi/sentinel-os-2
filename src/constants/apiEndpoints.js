/**
 * Central API configuration. Currently the app runs entirely on mock
 * data (see services/api.js's mockRequest), so API_BASE_URL isn't hit
 * by any live request yet — but every service file is already wired
 * to point here, so switching Sentinel OS onto a real backend later
 * means changing values in this one file, not hunting through every
 * service module.
 *
 * Reads from Vite's import.meta.env so the base URL can differ between
 * local development and a deployed build without touching code — set
 * VITE_API_BASE_URL in a .env file (already covered by .gitignore) to
 * override the default.
 */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.sentinelos.local/v1'

/**
 * Endpoint paths, grouped by domain, mirroring src/services/ structure.
 * Not yet consumed by the mock-mode service functions (which return
 * local JSON directly), but defined now so wiring apiClient.get(...)
 * calls in each service file later is a matter of importing from here,
 * not inventing path strings ad hoc per call site.
 */
export const ENDPOINTS = {
  auth: {
    login: '/auth/login',
    me: '/auth/me',
    profile: '/auth/profile',
  },
  complaints: {
    list: '/complaints',
    summary: '/complaints/summary',
    updateStatus: (id) => `/complaints/${id}/status`,
    create: '/complaints',
  },
  traffic: {
    overview: '/traffic/overview',
    incidents: '/traffic/incidents',
  },
  hospitals: {
    overview: '/hospitals/overview',
    facilities: '/hospitals/facilities',
  },
  citizens: {
    list: '/citizens',
    stats: '/citizens/stats',
    register: '/citizens/register',
  },
  analytics: {
    overview: '/analytics/overview',
  },
}