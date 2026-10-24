import { useState, useEffect } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'
import { useDebounce } from '@/hooks/useDebounce'
import './SearchBar.css'

/**
 * Reusable filter/search input — used inside page toolbars (Complaints,
 * Citizens, Hospitals, Traffic) to filter table/list data. Distinct from
 * the global search in Navbar: this one is scoped to a single page's
 * dataset and calls back with a debounced value so parent pages aren't
 * re-filtering on every keystroke.
 */
function SearchBar({ placeholder = 'Search...', onSearch, value: controlledValue, size = 'md' }) {
  const [value, setValue] = useState(controlledValue || '')
  const debouncedValue = useDebounce(value, 300)

  useEffect(() => {
    onSearch?.(debouncedValue)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue])

  useEffect(() => {
    if (controlledValue !== undefined) setValue(controlledValue)
  }, [controlledValue])

  return (
    <div className={`search-bar search-bar--${size}`}>
      <FiSearch className="search-bar__icon" aria-hidden="true" />
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {value && (
        <button
          className="search-bar__clear"
          onClick={() => setValue('')}
          aria-label="Clear search"
        >
          <FiX />
        </button>
      )}
    </div>
  )
}

export default SearchBar