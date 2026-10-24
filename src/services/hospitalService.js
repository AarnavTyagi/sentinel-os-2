import hospitalsData from '@/data/hospitals.json'
import { mockRequest } from './api'

/**
 * Hospital domain service. Bed counts are mutable in principle (a real
 * system would update availableBeds via admissions/discharges), but
 * since neither Dashboard nor Hospitals.jsx currently writes back to
 * this data, it's kept as an in-memory copy for consistency with the
 * other services rather than re-reading the JSON import directly —
 * ready for a future "admit/discharge" action without restructuring.
 */
let facilities = [...hospitalsData.facilities]

function computeOverview() {
  const totalBeds = facilities.reduce((sum, f) => sum + f.totalBeds, 0)
  const availableBeds = facilities.reduce((sum, f) => sum + f.availableBeds, 0)
  const availabilityRate = totalBeds > 0 ? Math.round((availableBeds / totalBeds) * 100) : 0
  const nearCapacityCount = facilities.filter((f) => f.availableBeds < f.totalBeds * 0.15).length

  const byDepartment = Object.entries(
    facilities.reduce((acc, f) => {
      f.departments.forEach((d) => {
        acc[d.name] = (acc[d.name] || 0) + d.occupied
      })
      return acc
    }, {})
  ).map(([name, value]) => ({ name, value }))

  const bedsByFacility = [...facilities]
    .sort((a, b) => a.availableBeds - b.availableBeds)
    .map((f) => ({ name: f.name, available: f.availableBeds }))

  return {
    facilitiesOnline: facilities.length,
    availabilityRate,
    nearCapacityCount,
    trend: hospitalsData.weeklyTrendPercent,
    byDepartment,
    bedsByFacility,
  }
}

/** Compact overview slice — used by Dashboard for the map + KPI row. */
export function getHospitalsOverview() {
  return mockRequest({ ...computeOverview(), facilities }, { delay: 400 })
}

/** Full hospital dataset — used by the dedicated Hospitals page (map,
 *  department pie, per-facility bar chart, and the searchable facility
 *  table all need the raw facilities list plus the computed rollups). */
export function getHospitalsData() {
  return mockRequest({ ...computeOverview(), facilities }, { delay: 450 })
}