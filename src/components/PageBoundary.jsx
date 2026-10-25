import { Suspense } from 'react'
import { useLocation } from 'react-router-dom'
import ErrorBoundary from '@/components/ErrorBoundary'
import Loader from '@/components/Loader'

/**
 * Wraps a page with:
 *  - Suspense: shows a loader while a lazy page downloads
 *  - ErrorBoundary: shows a fallback if the page crashes
 * The key resets the boundary when you navigate, so one crash
 * never traps you on other pages.
 */
function PageBoundary({ children }) {
  const { pathname } = useLocation()
  return (
    <ErrorBoundary key={pathname}>
      <Suspense fallback={<Loader mode="spinner" size="lg" label="Loading page..." />}>
        {children}
      </Suspense>
    </ErrorBoundary>
  )
}

export default PageBoundary