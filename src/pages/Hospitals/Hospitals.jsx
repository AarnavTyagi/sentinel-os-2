import { useState, useMemo } from 'react'
import { FaHospital, FaBed, FaAmbulance } from 'react-icons/fa'
import { FiSearch } from 'react-icons/fi'
import Card from '@/components/Card'
import StatCard from '@/components/StatCard'
import CityMap from '@/components/Map'
import Table from '@/components/Table'
import SearchBar from '@/components/SearchBar'
import Loader from '@/components/Loader'
import { PieChart, BarChart } from '@/components/Charts'
import { useFetch } from '@/hooks/useFetch'
import { getHospitalsData } from '@/services/hospitalService'
import './Hospitals.css'

/**
 * Hospital capacity monitoring screen — city-wide bed availability,
 * per-facility breakdown, and a live map of facility locations colored
 * by capacity status. This is the "critical infrastructure" counterpart
 * to Traffic — same layout language (map + charts + searchable table)
 * deliberately, so administrators recognize the pattern across domains.
 */
function Hospitals() {
  const { data, loading } = useFetch(getHospitalsData)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredFacilities = useMemo(() => {
    if (!data) return []
    return data.facilities.filter(
      (f) =>
        !searchTerm ||
        f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.zone.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [data, searchTerm])

  const mapMarkers = useMemo(() => {
    if (!data) return []
    return data.facilities.map((f) => ({
      id: f.id,
      position: f.position,
      label: f.name,
      description: `${f.availableBeds} of ${f.totalBeds} beds available`,
      status: f.availableBeds < f.totalBeds * 0.15 ? 'danger' : f.availableBeds < f.totalBeds * 0.4 ? 'warning' : 'success',
    }))
  }, [data])

  const columns = [
    { key: 'name', label: 'Facility', sortable: true },
    { key: 'zone', label: 'Zone', sortable: true },
    {
      key: 'availableBeds',
      label: 'Available Beds',
      sortable: true,
      render: (row) => (
        <span className="text-mono">
          {row.availableBeds} / {row.totalBeds}
        </span>
      ),
    },
    {
      key: 'occupancy',
      label: 'Occupancy',
      sortable: true,
      render: (row) => {
        const pct = Math.round(((row.totalBeds - row.availableBeds) / row.totalBeds) * 100)
        const tone = pct > 85 ? 'danger' : pct > 60 ? 'warning' : 'success'
        return (
          <div className="hospitals__occupancy-cell">
            <div className="hospitals__occupancy-bar">
              <div className={`hospitals__occupancy-fill hospitals__occupancy-fill--${tone}`} style={{ width: `${pct}%` }} />
            </div>
            <span className="text-mono">{pct}%</span>
          </div>
        )
      },
    },
    {
      key: 'icuAvailable',
      label: 'ICU Available',
      render: (row) => <span className="text-mono">{row.icuAvailable}</span>,
    },
  ]

  if (loading || !data) {
    return <Loader mode="radar" size="lg" label="Fetching hospital network status..." fullPage />
  }

  return (
    <div className="hospitals page-transition">
      <div className="hospitals__stats stagger-container">
        <StatCard icon={FaHospital} label="Facilities Online" value={data.facilitiesOnline} accent="primary" />
        <StatCard icon={FaBed} label="City-Wide Bed Availability" value={`${data.availabilityRate}%`} accent="success" />
        <StatCard icon={FaAmbulance} label="Facilities Near Capacity" value={data.nearCapacityCount} accent="danger" />
      </div>

      <div className="hospitals__row">
        <Card title="Facility Map" subtitle="Colored by current capacity status" padding="none" className="hospitals__map-card">
          <CityMap markers={mapMarkers} height={440} />
        </Card>

        <Card title="Capacity by Department" subtitle="City-wide occupied vs available">
          <PieChart data={data.byDepartment} height={260} />
        </Card>
      </div>

      <Card title="Bed Availability by Facility" subtitle="Ranked lowest to highest">
        <BarChart
          data={data.bedsByFacility}
          bars={[{ key: 'available', label: 'Available Beds', color: '#22C55E' }]}
          height={260}
        />
      </Card>

      <Card
        title="All Facilities"
        subtitle="Search and monitor every hospital in the network"
        actions={<SearchBar placeholder="Search by facility or zone..." onSearch={setSearchTerm} size="sm" />}
      >
        <Table columns={columns} rows={filteredFacilities} emptyMessage="No facilities match your search" />
      </Card>
    </div>
  )
}

export default Hospitals