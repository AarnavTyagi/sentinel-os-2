/**
 * Shared form validation functions. Every form in the app (Citizens'
 * "Register Citizen" modal, Complaints' "New Complaint" modal) validates
 * through these rather than each writing its own regex/checks inline —
 * so "what counts as a valid email" is defined once, not slightly
 * differently in two places.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Accepts optional country code, spaces, and 10-15 digits overall —
// deliberately permissive rather than strict E.164, since this is an
// admin-entered citizen record, not a phone-verification flow.
const PHONE_REGEX = /^\+?[\d\s-]{10,15}$/

/** Returns true if the value is a non-empty, non-whitespace-only string. */
export function validateRequired(value) {
  return typeof value === 'string' && value.trim().length > 0
}

/** Returns true if the value is a well-formed email address. */
export function validateEmail(value) {
  if (!validateRequired(value)) return false
  return EMAIL_REGEX.test(value.trim())
}

/** Returns true if the value looks like a valid phone number. */
export function validatePhone(value) {
  if (!validateRequired(value)) return false
  return PHONE_REGEX.test(value.trim())
}

/** Returns true if the value's length falls within [min, max] (inclusive). */
export function validateLength(value, min = 0, max = Infinity) {
  if (typeof value !== 'string') return false
  const length = value.trim().length
  return length >= min && length <= max
}

/**
 * Returns true if password and confirmPassword match and both meet a
 * minimum length — used by Settings.jsx's security/password section
 * (that form doesn't currently call this, since it has no submit
 * handler wired yet — same "built ahead of the UI" situation as
 * createComplaint was before we patched it in).
 */
export function validatePasswordMatch(password, confirmPassword, minLength = 8) {
  if (!validateRequired(password) || password.length < minLength) return false
  return password === confirmPassword
}