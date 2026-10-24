import { useContext } from 'react'
import { ThemeContext } from '@/context/ThemeContext'

/**
 * Thin accessor over ThemeContext. Used by Navbar (toggle button) and
 * Settings (theme picker) — both need `theme` plus either `toggleTheme`
 * or `setTheme` directly, so the context exposes both rather than
 * forcing every consumer through a single toggle function.
 */
export function useTheme() {
  const context = useContext(ThemeContext)

  if (context === null) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }

  return context
}