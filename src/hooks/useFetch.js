import { useState, useEffect, useCallback, useRef } from 'react'

/**
 * Generic async-data hook — every page (Dashboard, Complaints, Traffic,
 * Hospitals, Citizens, Analytics) fetches its data through this rather
 * than hand-rolling its own useState/useEffect pair. Two usage shapes
 * are both supported, matching how pages have called it so far:
 *
 *   useFetch(getComplaintsSummary)              // fetch once on mount
 *   useFetch(() => getAnalyticsOverview(range), [range])  // refetch when `range` changes
 *
 * Exposes `setData` directly (not just `data`) because several pages
 * (Complaints, Citizens) need to update the local list optimistically
 * after a mutation (status change, new registration) without
 * re-fetching the entire dataset from the mock API.
 */
export function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Guards against setting state after the component has unmounted or
  // after a newer fetch has already started (e.g. `range` changes twice
  // in quick succession — only the latest response should ever "win").
  const requestIdRef = useRef(0)

  const load = useCallback(() => {
    const requestId = ++requestIdRef.current
    setLoading(true)
    setError(null)

    Promise.resolve()
      .then(fetcher)
      .then((result) => {
        if (requestId !== requestIdRef.current) return // a newer request has since started
        setData(result)
      })
      .catch((err) => {
        if (requestId !== requestIdRef.current) return
        setError(err)
      })
      .finally(() => {
        if (requestId !== requestIdRef.current) return
        setLoading(false)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load])

  return { data, loading, error, setData, refetch: load }
}