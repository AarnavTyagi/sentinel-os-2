import trafficData from '@/data/traffic.json'
import { mockRequest } from './api'

/**
 * Traffic domain service. Unlike complaints (which are mutated via
 * status updates), traffic incidents in this mock dataset are treated
 * as read-only live feed data — reflecting real traffic monitoring,
 * where incidents are reported by sensors/patrols, not edited by an
 * admin through this dashboard.
 */
const incidents = [...trafficData.incidents]

function computeOverview() {
  const activeIncidents = incidents.length
  const criticalZones = incidents.filter((i) => i.severity === 'danger').length

  const byZone = Object.entries(
    incidents.reduce((acc, i) => {
      acc[i.zone] = (acc[i.zone] || 0) + 1
      return acc
    }, {})
  ).map(([name, count]) => ({ name, count }))

  const hotspots = incidents
    .filter((i) => i.severity === 'danger' || i.severity === 'warning')
    .map((i) => ({
      id: i.id,
      position: i.position,
      zone: i.zone,
      description: i.description,
      severity: i.severity,
    }))

  return {
    activeIncidents,
    criticalZones,
    avgResponseTime: trafficData.avgResponseTimeMinutes,
    trend: trafficData.weeklyTrendPercent,
    byZone,
    hotspots,
    weeklyTrend: trafficData.weeklyTrend,
  }
}

/** Compact overview slice — used by Dashboard for the map + KPI row. */
export function getTrafficOverview() {
  return mockRequest(computeOverview(), { delay: 400 })
}

/** Full traffic dataset — used by the dedicated Traffic page (map,
 *  charts, and the full incident log table all need the raw incidents
 *  list, not just the summarized overview). */
export function getTrafficData() {
  const overview = computeOverview()
  return mockRequest(
    {
      ...overview,
      incidents,
      byZone: overview.byZone, // already shaped for BarChart
    },
    { delay: 450 }
  )
}