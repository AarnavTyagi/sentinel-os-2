import { createContext, useState, useEffect, useCallback } from 'react'
import { loginRequest, fetchCurrentUser, updateProfileRequest } from "@/services/api";
import { getStorage, setStorage, removeStorage } from "@/utils/storage";

export const AuthContext = createContext(null)

const AUTH_STORAGE_KEY = 'sentinel_os_session'

/**
 * Owns the authenticated-admin session for the whole app: current user,
 * login/logout, and profile updates. Persists a lightweight session
 * token to localStorage (via utils/storage) so a page refresh doesn't
 * silently log the admin out — but re-validates against the mock API
 * on mount rather than trusting the stored user object blindly.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [initializing, setInitializing] = useState(true)

  useEffect(() => {
    const session = getStorage(AUTH_STORAGE_KEY)
    if (!session) {
      setInitializing(false)
      return
    }

    fetchCurrentUser(session.token)
      .then((currentUser) => setUser(currentUser))
      .catch(() => removeStorage(AUTH_STORAGE_KEY))
      .finally(() => setInitializing(false))
  }, [])

      const login = useCallback(async ({ name, email, password }) => {
    const { user: loggedInUser, token } = await loginRequest({ name, email, password })
    setStorage(AUTH_STORAGE_KEY, { token })
    setUser(loggedInUser)
    return loggedInUser
  }, [])

  const hasPermission = useCallback(
    (action) => {
      if (!user) return false
            const rolePermissions = {
        administrator: ['view', 'view_citizens', 'create', 'edit', 'resolve', 'delete', 'manage_users'],
        supervisor: ['view', 'view_citizens', 'create', 'edit', 'resolve'],
        viewer: ['view'],
      }
      return (rolePermissions[user.role] || []).includes(action)
    },
    [user]
  )

  const logout = useCallback(() => {
    removeStorage(AUTH_STORAGE_KEY)
    setUser(null)
  }, [])

  const updateProfile = useCallback(async (updates) => {
    const updatedUser = await updateProfileRequest(updates)
    setUser(updatedUser)
    return updatedUser
  }, [])

  const value = {
    user,
    isAuthenticated: !!user,
    initializing,
    login,
    logout,
    updateProfile,
    hasPermission,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}