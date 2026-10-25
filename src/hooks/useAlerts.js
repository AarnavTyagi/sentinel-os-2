import { useState, useEffect, useCallback, useMemo } from 'react'
import { FiAlertTriangle, FiActivity, FiMessageSquare } from 'react-icons/fi'
import { getComplaints } from '@/services/complaintService'
import { getHospitalsOverview } from '@/services/hospitalService'
import { getTrafficData } from '@/services/trafficService'
import { getStorage, setStorage } from '@/utils/storage'

const READ_KEY = 'sentinel_alerts_read'
const TONE_ORDER = { danger: 0, warning: 1 }

/** Turns raw city data into a list of alerts. Pure function, easy to test. */
export function buildAlerts({ complaints, facilities, incidents }) {
  const list = []

  incidents
    .filter((i) => i.severity === 'danger' || i.severity === 'warning')
    .forEach((i) =>
      list.push({
        id: `trf-${i.id}`,
        icon: FiAlertTriangle,
        tone: i.severity,
        title: i.severity === 'danger' ? 'Critical traffic incident' : 'Traffic congestion',
        message: `${i.zone}: ${i.description}`,
        to: '/traffic',
      })
    )

  facilities.forEach((f) => {
    const percentFree = Math.round((f.availableBeds / f.totalBeds) * 100)
    if (percentFree < 15) {
      list.push({
        id: `hsp-${f.id}`,
        icon: FiActivity,
        tone: percentFree < 10 ? 'danger' : 'warning',
        title: 'Hospital capacity warning',
        message: `${f.name} has ${percentFree}% of beds free (${f.availableBeds} of ${f.totalBeds})`,
        to: '/hospitals',
      })
    }
  })

  complaints
    .filter((c) => c.status === 'open')
    .forEach((c) =>
      list.push({
        id: `cmp-${c.id}`,
        icon: FiMessageSquare,
        tone: 'warning',
        title: 'Unresolved complaint',
        message: `${c.id}: ${c.title}`,
        to: '/complaints',
      })
    )

  return list.sort((a, b) => TONE_ORDER[a.tone] - TONE_ORDER[b.tone])
}

/**
 * Custom hook that owns the alert list and read/unread state.
 * Alerts are derived from live service data; only the list of
 * read alert ids is stored (localStorage).
 */
export function useAlerts() {
  const [alerts, setAlerts] = useState([])
  const [readIds, setReadIds] = useState(() => getStorage(READ_KEY) || [])

  const refresh = useCallback(async () => {
    try {
      const [complaints, hospitals, traffic] = await Promise.all([
        getComplaints(),
        getHospitalsOverview(),
        getTrafficData(),
      ])
      setAlerts(
        buildAlerts({
          complaints,
          facilities: hospitals.facilities,
          incidents: traffic.incidents,
        })
      )
    } catch {
      // keep showing the previous alerts if a refresh fails
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const markRead = useCallback(
    (id) => {
      if (readIds.includes(id)) return
      const next = [...readIds, id]
      setReadIds(next)
      setStorage(READ_KEY, next)
    },
    [readIds]
  )

  const markAllRead = useCallback(() => {
    const next = [...new Set([...readIds, ...alerts.map((a) => a.id)])]
    setReadIds(next)
    setStorage(READ_KEY, next)
  }, [readIds, alerts])

  const unreadCount = useMemo(
    () => alerts.filter((a) => !readIds.includes(a.id)).length,
    [alerts, readIds]
  )

  return { alerts, readIds, unreadCount, refresh, markRead, markAllRead }
}