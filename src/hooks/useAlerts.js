import { useEffect } from 'react'
import { useAlertStore, selectUnreadCount } from '@/store/alertStore'

// Re-exported so existing imports and tests keep working
export { buildAlerts } from '@/utils/buildAlerts'

/**
 * Same API as before, but the data now comes from the shared Zustand store
 * instead of private component state.
 */
export function useAlerts() {
  const alerts = useAlertStore((s) => s.alerts)
  const readIds = useAlertStore((s) => s.readIds)
  const refresh = useAlertStore((s) => s.refresh)
  const markRead = useAlertStore((s) => s.markRead)
  const markAllRead = useAlertStore((s) => s.markAllRead)
  const unreadCount = useAlertStore(selectUnreadCount)

  useEffect(() => {
    refresh()
  }, [refresh])

  return { alerts, readIds, unreadCount, refresh, markRead, markAllRead }
}