import { createContext, useState, useEffect, useCallback } from 'react'
import { getStorage, setStorage } from '@/utils/storage'

export const ThemeContext = createContext(null)

const THEME_STORAGE_KEY = 'sentinel_os_theme'

/**
 * Owns the dark/light theme preference. Applies it as a data-theme
 * attribute on <html>, which is what src/styles/theme.css's selectors
 * key off — so this context is the single bridge between "user
 * preference" (JS state) and "actual applied theme" (CSS custom
 * properties). Defaults to dark, matching the product's primary
 * identity per the design brief, rather than the OS preference.
 */
export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => getStorage(THEME_STORAGE_KEY) || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    setStorage(THEME_STORAGE_KEY, theme)
  }, [theme])

  const setTheme = useCallback((next) => {
    setThemeState(next)
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const value = { theme, setTheme, toggleTheme }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}