import { useState, useMemo } from 'react'
import { FiTrendingUp, FiActivity, FiUsers, FiDownload } from 'react-icons/fi'
import Card from '@/components/Card'
import StatCard from '@/components/StatCard'
import Button from '@/components/Button'
import Loader from '@/components/Loader'
import { LineChart, BarChart, PieChart } from '@/components/Charts'
import { useFetch } from '@/hooks/useFetch'
import { getAnalyticsOverview } from '@/services/api'
import { formatNumber } from '@/utils/helpers'
import './Analytics.css'

const RANGE_OPTIONS = [
  { key: '7d', label: '7 Days' },
  { key: '30d', label: '30 Days' },
  { key: '90d', label: '90 Days' },
]

/**
 * City-wide analytics screen — the "zoom out" view across every domain
 * (complaints, traffic, hospitals, citizens) rather than one domain at a
 * time. Where Dashboard shows current-state KPIs, Analytics is about
 * trend and comparison over a selectable time range.
 */
function Analytics() {
  const [range, setRange] = useState('30d')
  const { data, loading } = useFetch(() => getAnalyticsOverview(range), [range])

  const combinedTrend = useMemo(() => {
    if (!data) return []
    return data.serviceLoadTrend
  }, [data])

  if (loading || !data) {
    return <Loader mode="radar" size="lg" label="Aggregating city-wide analytics..." fullPage />
  }

  return (
    <div className="analytics page-transition">
      <div className="analytics__header">
        <div className="analytics__range-tabs">
          {RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              className={`analytics__range-tab ${range === opt.key ? 'analytics__range-tab--active' : ''}`}
              onClick={() => setRange(opt.key)}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <Button variant="secondary" size="sm" icon={FiDownload}>
          Export Report
        </Button>
      </div>

      <div className="analytics__stats stagger-container">
        <StatCard
          icon={FiTrendingUp}
          label="Overall Resolution Rate"
          value={`${data.resolutionRate}%`}
          accent="success"
          trend={{ direction: data.resolutionTrend >= 0 ? 'up' : 'down', value: `${Math.abs(data.resolutionTrend)}%`, tone: data.resolutionTrend >= 0 ? 'success' : 'danger' }}
        />
        <StatCard
          icon={FiActivity}
          label="Avg. Service Response"
          value={data.avgResponseTime}
          unit="min"
          accent="primary"
          trend={{ direction: data.responseTrend >= 0 ? 'up' : 'down', value: `${Math.abs(data.responseTrend)}%`, tone: data.responseTrend >= 0 ? 'danger' : 'success' }}
        />
        <StatCard
          icon={FiUsers}
          label="Citizen Engagement"
          value={`${data.engagementRate}%`}
          accent="secondary"
          trend={{ direction: 'up', value: `${data.engagementTrend}%`, tone: 'success' }}
        />
      </div>

      <Card title="City Service Load" subtitle="Combined activity across all monitored services">
        <LineChart
          data={combinedTrend}
          lines={[
            { key: 'complaints', label: 'Complaints', color: '#F59E0B' },
            { key: 'traffic', label: 'Traffic Incidents', color: '#EF4444' },
            { key: 'hospitalAdmissions', label: 'Hospital Admissions', color: '#3B82F6' },
          ]}
          height={300}
        />
      </Card>

      <div className="analytics__row">
        <Card title="Service Distribution" subtitle="Share of total city activity">
          <PieChart data={data.serviceDistribution} height={280} />
        </Card>

        <Card title="Resolution Time by Department" subtitle="Average days to close, by service">
          <BarChart
            data={data.resolutionByDept}
            bars={[{ key: 'avgDays', label: 'Avg. Days' }]}
            colorByIndex
            height={280}
          />
        </Card>
      </div>

      <Card title="Zone Performance Comparison" subtitle="Complaints resolved vs. filed, by zone">
        <BarChart
          data={data.zonePerformance}
          bars={[
            { key: 'filed', label: 'Filed', color: '#F59E0B' },
            { key: 'resolved', label: 'Resolved', color: '#22C55E' },
          ]}
          height={280}
        />
      </Card>
    </div>
  )
}

export default Analytics