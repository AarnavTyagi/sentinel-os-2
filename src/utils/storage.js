/**
 * Thin wrapper over localStorage. Every place that touches browser
 * storage (AuthContext's session persistence, ThemeContext's saved
 * preference) goes through this rather than calling localStorage
 * directly, so JSON parsing/stringifying and error handling
 * (private browsing mode, storage quota, corrupted values) are
 * handled once, not duplicated per context.
 */

export function getStorage(key) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return null
    return JSON.parse(raw)
  } catch {
    // Corrupted or non-JSON value, or storage unavailable — treat as absent
    return null
  }
}

export function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    // Storage full, disabled, or unavailable (e.g. some private browsing
    // modes) — fail silently rather than crashing the app over a
    // non-critical persistence write.
    return false
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}