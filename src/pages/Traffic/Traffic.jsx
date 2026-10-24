import { useState, useMemo } from 'react'
import { FiActivity, FiAlertTriangle, FiClock, FiMapPin } from 'react-icons/fi'
import Card from '@/components/Card'
import StatCard from '@/components/StatCard'
import CityMap from '@/components/Map'
import Table from '@/components/Table'
import { LineChart, BarChart } from '@/components/Charts'
import SearchBar from '@/components/SearchBar'
import { useFetch } from '@/hooks/useFetch'
import { getTrafficData } from '@/services/trafficService'
import { formatDate } from '@/utils/formatDate'
import './Traffic.css'

const SEVERITY_BADGE = {
  danger: { tone: 'danger', label: 'Critical' },
  warning: { tone: 'warning', label: 'Moderate' },
  info: { tone: 'info', label: 'Minor' },
}

/**
 * Traffic monitoring screen — live incident map, zone-level severity
 * table, and trend charts (incidents over time, incidents by zone).
 * Distinct from Dashboard's map: this one is traffic-only and includes
 * the full incident list with search, not just a city-wide overview.
 */
function Traffic() {
  const { data, loading } = useFetch(getTrafficData)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredIncidents = useMemo(() => {
    if (!data) return []
    return data.incidents.filter(
      (inc) =>
        !searchTerm ||
        inc.zone.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inc.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [data, searchTerm])

  const mapMarkers = useMemo(() => {
    if (!data) return []
    return data.incidents.map((inc) => ({
      id: inc.id,
      position: inc.position,
      label: inc.zone,
      description: inc.description,
      status: inc.severity,
    }))
  }, [data])

  const columns = [
    {
      key: 'zone',
      label: 'Zone',
      sortable: true,
      render: (row) => (
        <span className="traffic__zone-cell">
          <FiMapPin /> {row.zone}
        </span>
      ),
    },
    { key: 'description', label: 'Description' },
    {
      key: 'severity',
      label: 'Severity',
      sortable: true,
      render: (row) => (
        <span className={`badge badge--${SEVERITY_BADGE[row.severity].tone}`}>
          {SEVERITY_BADGE[row.severity].label}
        </span>
      ),
    },
    {
      key: 'reportedAt',
      label: 'Reported',
      sortable: true,
      render: (row) => <span className="text-secondary">{formatDate(row.reportedAt)}</span>,
    },
  ]

  if (loading || !data) {
    return (
      <div className="traffic page-transition">
        <Card>
          <div className="traffic__loading-state">Loading live traffic data...</div>
        </Card>
      </div>
    )
  }

  return (
    <div className="traffic page-transition">
      <div className="traffic__stats stagger-container">
        <StatCard icon={FiActivity} label="Active Incidents" value={data.activeIncidents} accent="danger" />
        <StatCard icon={FiAlertTriangle} label="Critical Zones" value={data.criticalZones} accent="warning" />
        <StatCard icon={FiClock} label="Avg. Response Time" value={data.avgResponseTime} unit="min" accent="primary" />
      </div>

      <div className="traffic__row">
        <Card title="Live Traffic Map" subtitle="Real-time incident locations" padding="none" className="traffic__map-card">
          <CityMap markers={mapMarkers} height={440} />
        </Card>

        <Card title="Incidents by Zone" subtitle="This week">
          <BarChart
            data={data.byZone}
            bars={[{ key: 'count', label: 'Incidents' }]}
            colorByIndex
            height={260}
          />
        </Card>
      </div>

      <Card title="Incident Trend" subtitle="Last 7 days">
        <LineChart
          data={data.weeklyTrend}
          lines={[{ key: 'incidents', label: 'Incidents', color: '#EF4444' }]}
          height={240}
        />
      </Card>

      <Card
        title="Active Incident Log"
        subtitle="All currently reported traffic incidents"
        actions={<SearchBar placeholder="Search by zone or description..." onSearch={setSearchTerm} size="sm" />}
      >
        <Table columns={columns} rows={filteredIncidents} emptyMessage="No incidents match your search" />
      </Card>
    </div>
  )
}

export default Traffic