/**
 * Formats a number with locale-aware thousands separators — used
 * anywhere a raw count needs to read like a real dashboard metric
 * rather than an unformatted integer (StatCard values on Dashboard:
 * complaint counts, citizen totals).
 *
 * formatNumber(12000) -> "12,000"
 */
export function formatNumber(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—'
  return new Intl.NumberFormat('en-IN').format(value)
}

/**
 * Truncates a string to a max length with an ellipsis — used for table
 * cells (complaint descriptions, addresses) where the full text would
 * break column layout, without hiding it entirely (the full value is
 * still available in the detail modal).
 */
export function truncate(text, maxLength = 60) {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength).trimEnd()}...`
}

/**
 * Converts a raw slug/key ('in-progress') into a readable label
 * ('In Progress') — a fallback for anywhere a status/category value
 * needs display formatting but doesn't have an explicit label map
 * (STATUS_BADGE, SEVERITY_BADGE) already defined in the page.
 */
export function toTitleCase(text) {
  if (!text) return ''
  return text
    .split(/[-_\s]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

/**
 * Clamps a number between a min and max — used for percentage-based
 * UI (occupancy bars in Hospitals.jsx) to guard against a value
 * exceeding 100% or dropping below 0% due to a data inconsistency,
 * rather than letting a bad value visually break a progress bar.
 */
export function clamp(value, min = 0, max = 100) {
  return Math.min(Math.max(value, min), max)
}

/**
 * Generates a short, readable ID with a prefix — a lighter-weight
 * alternative to the manual `String(store.length + 1).padStart(...)`
 * pattern used inline in complaintService/citizenService. Not yet
 * substituted into those files (they already work), but available so
 * any new mutation (e.g. a future incident-reporting feature) doesn't
 * need to reinvent ID generation.
 */
export function generateId(prefix = 'ID') {
  const random = Math.random().toString(36).slice(2, 7).toUpperCase()
  return `${prefix}-${random}`
}