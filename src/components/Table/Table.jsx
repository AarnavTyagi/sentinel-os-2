import { useState, useMemo, useEffect } from 'react'
import { FiChevronUp, FiChevronDown, FiChevronLeft, FiChevronRight, FiInbox } from 'react-icons/fi'
import Loader from '@/components/Loader'
import './Table.css'

/**
 * Generic data table — every list screen (Complaints, Citizens,
 * Hospitals, Traffic incidents) renders through this rather than
 * hand-rolling <table> markup per page. Handles sorting, loading,
 * and empty states centrally; row *content* stays fully driven by
 * the `columns` config so each page controls what's actually shown.
 *
 * columns: [{ key, label, render?(row), sortable?, width? }]
 * rows: array of data objects, each should have a stable `id`
 */
function Table({ columns, rows, loading = false, emptyMessage = 'No records found', onRowClick, rowKey = 'id', pageSize = 0 }) {
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')
    const [page, setPage] = useState(1)

  const sortedRows = useMemo(() => {
    if (!sortKey) return rows
    const copy = [...rows]
    copy.sort((a, b) => {
      const aVal = a[sortKey]
      const bVal = b[sortKey]
      if (aVal === bVal) return 0
      const result = aVal > bVal ? 1 : -1
      return sortDir === 'asc' ? result : -result
    })
    return copy
  }, [rows, sortKey, sortDir])
    // Go back to page 1 whenever the data or sort order changes
  useEffect(() => {
    setPage(1)
  }, [rows, sortKey, sortDir])

  const pageCount = pageSize > 0 ? Math.max(1, Math.ceil(sortedRows.length / pageSize)) : 1
  const currentPage = Math.min(page, pageCount)
  const startIndex = pageSize > 0 ? (currentPage - 1) * pageSize : 0
  const visibleRows = pageSize > 0 ? sortedRows.slice(startIndex, startIndex + pageSize) : sortedRows

  function handleSort(col) {
    if (!col.sortable) return
    if (sortKey === col.key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(col.key)
      setSortDir('asc')
    }
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ width: col.width }}
                className={col.sortable ? 'table__th--sortable' : ''}
                onClick={() => handleSort(col)}
              >
                <span className="table__th-content">
                  {col.label}
                  {col.sortable && (
                    <span className="table__sort-icons">
                      <FiChevronUp
                        className={sortKey === col.key && sortDir === 'asc' ? 'table__sort-icon--active' : ''}
                      />
                      <FiChevronDown
                        className={sortKey === col.key && sortDir === 'desc' ? 'table__sort-icon--active' : ''}
                      />
                    </span>
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {!loading &&
                        visibleRows.map((row, i) => (
              <tr
                key={row[rowKey]}
                className={`anim-row-stagger ${onRowClick ? 'table__row--clickable' : ''} ${i < 5 ? `stagger-${i + 1}` : ''}`}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((col) => (
                  <td key={col.key}>{col.render ? col.render(row) : row[col.key]}</td>
                ))}
              </tr>
            ))}
        </tbody>
      </table>

      {loading && (
        <div className="table__state">
          <Loader mode="spinner" size="md" label="Loading data..." />
        </div>
      )}

      {!loading && sortedRows.length === 0 && (
        <div className="table__state">
          <FiInbox className="table__state-icon" />
          <p>{emptyMessage}</p>
        </div>
      )}
            {!loading && pageSize > 0 && sortedRows.length > pageSize && (
        <div className="table__pagination">
          <span className="table__pagination-info">
            Showing {startIndex + 1} to {Math.min(startIndex + pageSize, sortedRows.length)} of {sortedRows.length}
          </span>
          <div className="table__pagination-controls">
            <button
              type="button"
              className="table__page-btn"
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <FiChevronLeft />
            </button>
            <span className="table__page-label">Page {currentPage} of {pageCount}</span>
            <button
              type="button"
              className="table__page-btn"
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage === pageCount}
              aria-label="Next page"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
    
  )
}

export default Table