import { create } from 'zustand'
import { getComplaints } from '@/services/complaintService'
import { getHospitalsOverview } from '@/services/hospitalService'
import { getTrafficData } from '@/services/trafficService'
import { getStorage, setStorage } from '@/utils/storage'
import { buildAlerts } from '@/utils/buildAlerts'

const READ_KEY = 'sentinel_alerts_read'

/**
 * Global alert state. One copy for the whole app: the bell, the sidebar,
 * or any future component read the same alerts and the same read state.
 */
export const useAlertStore = create((set, get) => ({
  alerts: [],
  readIds: getStorage(READ_KEY) || [],

  async refresh() {
    try {
      const [complaints, hospitals, traffic] = await Promise.all([
        getComplaints(),
        getHospitalsOverview(),
        getTrafficData(),
      ])
      set({
        alerts: buildAlerts({
          complaints,
          facilities: hospitals.facilities,
          incidents: traffic.incidents,
        }),
      })
    } catch {
      // keep the previous alerts if a refresh fails
    }
  },

  markRead(id) {
    const { readIds } = get()
    if (readIds.includes(id)) return
    const next = [...readIds, id]
    setStorage(READ_KEY, next)
    set({ readIds: next })
  },

  markAllRead() {
    const { readIds, alerts } = get()
    const next = [...new Set([...readIds, ...alerts.map((a) => a.id)])]
    setStorage(READ_KEY, next)
    set({ readIds: next })
  },
}))

/** Selector: how many alerts are still unread. */
export const selectUnreadCount = (state) =>
  state.alerts.filter((a) => !state.readIds.includes(a.id)).length