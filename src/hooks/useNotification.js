import { useContext } from 'react'
import { NotificationContext } from '@/context/NotificationContext'

/**
 * Thin accessor over NotificationContext. Not in the original folder
 * spec, but required — Settings (profile save toast) and MainLayout
 * (rendering the toast stack) both call useNotification(), and it
 * can't be omitted without those two files breaking. Same pairing
 * pattern as useAuth/useTheme: one hook per context, no exceptions.
 */
export function useNotification() {
  const context = useContext(NotificationContext)

  if (context === null) {
    throw new Error('useNotification must be used within a NotificationProvider')
  }

  return context
}