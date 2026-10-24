import { useContext } from 'react'
import { AuthContext } from '@/context/AuthContext'

/**
 * Thin accessor over AuthContext. Every component that needs `user`,
 * `isAuthenticated`, `login`, `logout`, or `updateProfile` (Navbar,
 * Login, MainLayout, AuthLayout, Settings) imports this hook rather
 * than reaching into `useContext(AuthContext)` directly — keeps the
 * import path stable and gives us one place to throw a clear error
 * if it's ever used outside the provider.
 */
export function useAuth() {
  const context = useContext(AuthContext)

  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}