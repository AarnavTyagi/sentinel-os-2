import complaintsData from '@/data/complaints.json'
import { mockRequest } from './api'

/**
 * Complaint domain service. All functions read/mutate the local mock
 * dataset in-memory (module-level array, seeded from complaints.json)
 * rather than re-importing the JSON fresh each call — that's what lets
 * `updateComplaintStatus` actually persist a change for the rest of the
 * session, instead of every fetch silently reverting to the original file.
 */
let complaintsStore = [...complaintsData.records]

function computeSummary() {
  const openCount = complaintsStore.filter((c) => c.status === 'open').length
  const inProgressCount = complaintsStore.filter((c) => c.status === 'in-progress').length
  const resolvedCount = complaintsStore.filter((c) => c.status === 'resolved').length

  const byCategory = Object.entries(
    complaintsStore.reduce((acc, c) => {
      acc[c.category] = (acc[c.category] || 0) + 1
      return acc
    }, {})
  ).map(([name, count]) => ({ name, count }))

  return {
    openCount,
    inProgressCount,
    resolvedCount,
    trend: complaintsData.weeklyTrendPercent,
    byCategory,
    byStatus: [
      { name: 'Open', value: openCount, color: '#EF4444' },
      { name: 'In Progress', value: inProgressCount, color: '#F59E0B' },
      { name: 'Resolved', value: resolvedCount, color: '#22C55E' },
    ],
  }
}

/** Full complaint list — used by the Complaints page table. */
export function getComplaints() {
  return mockRequest([...complaintsStore], { delay: 450 })
}

/** Summary slice (counts + chart-ready breakdowns) — used by Dashboard. */
export function getComplaintsSummary() {
  return mockRequest(computeSummary(), { delay: 400 })
}

/** Moves a complaint through its status lifecycle. */
export function updateComplaintStatus(id, newStatus) {
  const index = complaintsStore.findIndex((c) => c.id === id)
  if (index === -1) {
    return Promise.reject(new Error(`Complaint ${id} not found.`))
  }

  const updated = { ...complaintsStore[index], status: newStatus, updatedAt: new Date().toISOString() }
  complaintsStore = [
    ...complaintsStore.slice(0, index),
    updated,
    ...complaintsStore.slice(index + 1),
  ]

  return mockRequest(updated, { delay: 350 })
}

/** Creates a new complaint record (not yet wired to a UI form, but
 *  provided for completeness — Complaints.jsx currently has a
 *  "New Complaint" button that isn't hooked up yet; this is the function
 *  it should call once that form is built). */
export function createComplaint(payload) {
  const newComplaint = {
    id: `CMP-${String(complaintsStore.length + 1).padStart(4, '0')}`,
    status: 'open',
    createdAt: new Date().toISOString(),
    ...payload,
  }
  complaintsStore = [newComplaint, ...complaintsStore]
  return mockRequest(newComplaint, { delay: 400 })
}