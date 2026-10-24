import { createContext, useState, useCallback } from 'react'

export const NotificationContext = createContext(null)

let idCounter = 0

/**
 * Owns the toast notification queue — the single authority the earlier
 * Notification component note referred to. Any part of the app (a
 * failed API call, a saved settings form, a live alert) calls `notify()`
 * rather than managing its own toast state, so stacking, ordering, and
 * dismissal are always consistent regardless of what triggered the toast.
 */
export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([])

  const dismiss = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }, [])

  const notify = useCallback(({ type = 'info', title, message, duration = 5000 }) => {
    const id = `toast-${Date.now()}-${idCounter++}`
    setNotifications((prev) => [...prev, { id, type, title, message, duration }])
    return id
  }, [])

  const value = { notifications, notify, dismiss }

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}