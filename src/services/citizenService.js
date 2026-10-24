import citizensData from '@/data/citizens.json'
import { mockRequest } from './api'

/**
 * Citizen domain service. Like complaintService, this needs real
 * mutation (registering a new citizen) so it keeps an in-memory store
 * seeded from citizens.json, rather than reading the import directly —
 * a new registration must actually appear in the directory table for
 * the rest of the session without a page refresh.
 */
let citizensStore = [...citizensData.records]

function computeStats() {
  const total = citizensStore.length
  const pendingCount = citizensStore.filter((c) => c.status === 'pending').length

  const oneWeekAgo = new Date()
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
  const newThisWeek = citizensStore.filter((c) => new Date(c.registeredAt) >= oneWeekAgo).length

  const byZone = Object.entries(
    citizensStore.reduce((acc, c) => {
      acc[c.zone] = (acc[c.zone] || 0) + 1
      return acc
    }, {})
  ).map(([name, value]) => ({ name, value }))

  return {
    total,
    pendingCount,
    newThisWeek,
    byZone,
    growthTrend: citizensData.growthTrend,
  }
}

/** Compact stats slice — used by Dashboard's citizen KPI card + growth chart. */
export function getCitizenStats() {
  return mockRequest(computeStats(), { delay: 400 })
}

/** Full citizen dataset — used by the dedicated Citizens page (directory
 *  table, growth chart, zone distribution pie all need the raw records
 *  list alongside the computed rollups). */
export function getCitizensData() {
  return mockRequest({ ...computeStats(), citizens: citizensStore }, { delay: 450 })
}

/** Registers a new citizen record — called from Citizens.jsx's
 *  "Register Citizen" modal form. */
export function registerCitizen({ name, email, phone, zone }) {
  const newCitizen = {
    id: `CIT-${String(citizensStore.length + 1).padStart(4, '0')}`,
    name,
    email,
    phone,
    zone,
    status: 'pending',
    registeredAt: new Date().toISOString(),
  }
  citizensStore = [newCitizen, ...citizensStore]
  return mockRequest(newCitizen, { delay: 400 })
}