import { useState, useMemo } from 'react'
import { FiChevronUp, FiChevronDown, FiInbox } from 'react-icons/fi'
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
function Table({ columns, rows, loading = false, emptyMessage = 'No records found', onRowClick, rowKey = 'id' }) {
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')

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
            sortedRows.map((row, i) => (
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
    </div>
  )
}

export default Table