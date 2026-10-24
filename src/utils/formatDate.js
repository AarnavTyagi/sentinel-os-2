/**
 * Central date formatting for the whole app — every table/detail view
 * that shows a timestamp (Complaints, Traffic, Hospitals via
 * registeredAt-style fields, Citizens) formats through this rather than
 * calling `new Date().toLocaleDateString()` inline per file, so a
 * format change only has to happen in one place.
 */

/**
 * Formats an ISO date string as a readable short date.
 * formatDate('2026-07-24T09:15:00.000Z') -> "24 Jul 2026"
 */
export function formatDate(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return '—'

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

/**
 * Formats an ISO date string with time included — used where the exact
 * time matters more (e.g. a future incident detail view showing
 * "reported at 07:45 AM" rather than just the date).
 * formatDateTime('2026-07-30T07:45:00.000Z') -> "30 Jul 2026, 07:45 AM"
 */
export function formatDateTime(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return '—'

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * Formats an ISO date string as a relative "time ago" string — used
 * for anywhere recency matters more than the exact date (e.g. a
 * "reported 12 minutes ago" style read on a live incident feed).
 * Falls back to formatDate() for anything older than 7 days, since
 * "23 days ago" is less useful to an admin than the actual date.
 */
export function timeAgo(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return '—'

  const diffMs = Date.now() - date.getTime()
  const diffMinutes = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMinutes / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMinutes < 1) return 'Just now'
  if (diffMinutes < 60) return `${diffMinutes} min ago`
  if (diffHours < 24) return `${diffHours} hr ago`
  if (diffDays < 7) return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`

  return formatDate(isoString)
}