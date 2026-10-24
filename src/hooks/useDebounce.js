import { useState, useEffect } from 'react'

/**
 * Generic debounce hook — delays reflecting a fast-changing value
 * (typically keystrokes) until it's settled for `delay` ms. SearchBar
 * is the current consumer (300ms), but this stays generic/reusable
 * rather than SearchBar-specific, since any future rapidly-changing
 * input (e.g. a numeric filter range slider) could reuse it identically.
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}