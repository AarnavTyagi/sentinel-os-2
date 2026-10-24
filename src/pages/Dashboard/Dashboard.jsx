import { useMemo } from 'react'
import { FiAlertCircle, FiActivity, FiUsers, FiThermometer } from 'react-icons/fi'
import { FaHospital } from 'react-icons/fa'
import StatCard from '@/components/StatCard'
import Card from '@/components/Card'
import Loader from '@/components/Loader'
import CityMap from '@/components/Map'
import { LineChart, BarChart, PieChart } from '@/components/Charts'
import { useFetch } from '@/hooks/useFetch'
import { getComplaintsSummary } from '@/services/complaintService'
import { getTrafficOverview } from '@/services/trafficService'
import { getHospitalsOverview } from '@/services/hospitalService'
import { getCitizenStats } from '@/services/citizenService'
import { formatNumber } from '@/utils/helpers'
import './Dashboard.css'

/**
 * Landing screen after login — the single-glance overview of the whole
 * city. Pulls a small summary slice from each domain service rather than
 * full datasets (full lists live on their own dedicated pages: Traffic,
 * Hospitals, Complaints, Citizens); this page is about breadth, not depth.
 */
function Dashboard() {
  const { data: complaints, loading: loadingComplaints } = useFetch(getComplaintsSummary)
  const { data: traffic, loading: loadingTraffic } = useFetch(getTrafficOverview)
  const { data: hospitals, loading: loadingHospitals } = useFetch(getHospitalsOverview)
  const { data: citizens, loading: loadingCitizens } = useFetch(getCitizenStats)

  const isLoading = loadingComplaints || loadingTraffic || loadingHospitals || loadingCitizens

  const mapMarkers = useMemo(() => {
    if (!hospitals || !traffic) return []
    const hospitalMarkers = hospitals.facilities.map((h) => ({
      id: `hospital-${h.id}`,
      position: h.position,
      label: h.name,
      description: `${h.availableBeds} beds available`,
      status: h.availableBeds < 10 ? 'danger' : h.availableBeds < 30 ? 'warning' : 'success',
    }))
    const trafficMarkers = traffic.hotspots.map((t) => ({
      id: `traffic-${t.id}`,
      position: t.position,
      label: t.zone,
      description: t.description,
      status: t.severity,
    }))
    return [...hospitalMarkers, ...trafficMarkers]
  }, [hospitals, traffic])

  if (isLoading) {
    return <Loader mode="radar" size="lg" label="Pulling live city data..." fullPage />
  }

  return (
    <div className="dashboard page-transition">
      {/* ---------- KPI row ---------- */}
      <div className="dashboard__stats stagger-container">
        <StatCard
          icon={FiAlertCircle}
          label="Open Complaints"
          value={formatNumber(complaints.openCount)}
          accent="warning"
          trend={{ direction: complaints.trend >= 0 ? 'up' : 'down', value: `${Math.abs(complaints.trend)}%`, tone: complaints.trend >= 0 ? 'danger' : 'success' }}
        />
        <StatCard
          icon={FiActivity}
          label="Active Traffic Incidents"
          value={formatNumber(traffic.activeIncidents)}
          accent="danger"
          trend={{ direction: traffic.trend >= 0 ? 'up' : 'down', value: `${Math.abs(traffic.trend)}%`, tone: traffic.trend >= 0 ? 'danger' : 'success' }}
        />
        <StatCard
          icon={FaHospital}
          label="Hospital Bed Availability"
          value={`${hospitals.availabilityRate}%`}
          accent="success"
          trend={{ direction: hospitals.trend >= 0 ? 'up' : 'down', value: `${Math.abs(hospitals.trend)}%`, tone: hospitals.trend >= 0 ? 'success' : 'danger' }}
        />
        <StatCard
          icon={FiUsers}
          label="Registered Citizens"
          value={formatNumber(citizens.total)}
          accent="primary"
          trend={{ direction: 'up', value: `${citizens.newThisWeek} new`, tone: 'neutral' }}
        />
      </div>

      {/* ---------- Map + complaint status ---------- */}
      <div className="dashboard__row dashboard__row--map">
        <Card title="City-Wide Live Map" subtitle="Hospitals and active traffic zones" padding="none" className="dashboard__map-card">
          <CityMap markers={mapMarkers} height={420} />
        </Card>

        <Card title="Complaint Status" subtitle="Current distribution">
          <PieChart
            data={complaints.byStatus}
            height={260}
            centerLabel={{ value: formatNumber(complaints.openCount + complaints.resolvedCount), caption: 'Total' }}
          />
        </Card>
      </div>

      {/* ---------- Trends ---------- */}
      <div className="dashboard__row dashboard__row--trends">
        <Card title="Traffic Flow" subtitle="Incidents reported, last 7 days">
          <LineChart
            data={traffic.weeklyTrend}
            lines={[{ key: 'incidents', label: 'Incidents', color: '#3B82F6' }]}
            height={260}
          />
        </Card>

        <Card title="Complaints by Category" subtitle="This month">
          <BarChart
            data={complaints.byCategory}
            bars={[{ key: 'count', label: 'Complaints' }]}
            colorByIndex
            height={260}
          />
        </Card>
      </div>

      {/* ---------- Temperature / environment strip (city sensor feel) ---------- */}
      <div className="dashboard__row dashboard__row--single">
        <Card
          title="Citizen Growth"
          subtitle="New registrations over time"
          actions={
            <span className="dashboard__env-chip">
              <FiThermometer /> Live sensor feed active
            </span>
          }
        >
          <LineChart
            data={citizens.growthTrend}
            lines={[{ key: 'registrations', label: 'Registrations', color: '#22D3EE' }]}
            height={220}
          />
        </Card>
      </div>
    </div>
  )
}

export default Dashboard