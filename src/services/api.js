import axios from 'axios'
import { API_BASE_URL } from '@/constants/apiEndpoints'
import analyticsData from '@/data/analytics.json'

/**
 * Central axios instance. Every other service module (complaintService,
 * trafficService, hospitalService, citizenService, weatherService)
 * imports `apiClient` from here rather than creating its own axios
 * instance, so base URL, headers, and interceptors stay in one place.
 *
 * IMPORTANT — mock-data mode:
 * This is an academic FEE-II project with no live backend. `apiClient`
 * is fully configured and ready to point at a real API (swap
 * API_BASE_URL in constants/apiEndpoints.js and remove the mock
 * functions below), but auth/analytics/citizen/etc. calls currently
 * resolve against local JSON in src/data/ through `mockRequest`, so the
 * app runs standalone for grading without needing a backend spun up.
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach the stored session token to every real request, once a backend exists.
apiClient.interceptors.request.use((config) => {
  const session = JSON.parse(localStorage.getItem('sentinel_os_session') || 'null')
  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Centralized so every service module gets consistent error shapes
    // instead of each one handling axios error objects differently.
    const message = error.response?.data?.message || error.message || 'Something went wrong. Please try again.'
    return Promise.reject(new Error(message))
  }
)

/**
 * Simulates real network latency (250-600ms) for mock data, so loading
 * states (Loader, skeletons) are actually visible/testable during
 * development and demo — instant local JSON resolution would make every
 * loading spinner invisible, which defeats the point of building them.
 */
export function mockRequest(payload, { delay = 400, failRate = 0 } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (failRate > 0 && Math.random() < failRate) {
        reject(new Error('Request failed. Please try again.'))
      } else {
        resolve(payload)
      }
    }, delay)
  })
}

/* ---------- Auth (mocked — see AuthContext for how these are consumed) ---------- */

const ROLE_LABELS = {
  administrator: 'City Administrator',
  supervisor: 'Department Supervisor',
  viewer: 'Read-Only Viewer',
}

// Demo-only: derives a display identity from whatever email is typed, so the
// login feels personalized without pretending real authentication exists.
// The local-part before '@' becomes the display name; a keyword in the email
// determines the role, defaulting to 'administrator' for anything else.
function deriveMockUser(email) {
  const localPart = email.split('@')[0] || 'admin'
  const name = localPart
    .replace(/[._-]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ') || 'Admin'

  let role = 'administrator'
  if (/viewer|readonly|guest/i.test(email)) role = 'viewer'
  else if (/supervisor|manager/i.test(email)) role = 'supervisor'

  return {
    id: `user-${localPart}`,
    name,
    email,
    role,
    roleLabel: ROLE_LABELS[role],
  }
}

let currentMockUser = null

export function loginRequest({ email, password }) {
  if (!email || !password) {
    return Promise.reject(new Error('Email and password are required.'))
  }
  currentMockUser = deriveMockUser(email)
  return mockRequest({ user: currentMockUser, token: `mock-token-${Date.now()}` }, { delay: 500 })
}

export function fetchCurrentUser(token) {
  if (!token) return Promise.reject(new Error('No active session.'))
  if (!currentMockUser) return Promise.reject(new Error('Session expired.'))
  return mockRequest(currentMockUser, { delay: 300 })
}

export function updateProfileRequest(updates) {
  currentMockUser = { ...currentMockUser, ...updates }
  return mockRequest(currentMockUser, { delay: 450 })
}

/* ---------- Analytics (city-wide, cross-domain — see Analytics.jsx) ---------- */

export function getAnalyticsOverview(range = '30d') {
  const rangeData = analyticsData[range] || analyticsData['30d']
  return mockRequest(rangeData, { delay: 500 })
}

export default apiClient