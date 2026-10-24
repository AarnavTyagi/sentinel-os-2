import { FiArrowUp, FiArrowDown } from 'react-icons/fi'
import './StatCard.css'

/**
 * KPI/metric tile — the "big number" building block for Dashboard and
 * Analytics (active complaints, hospitals online, traffic incidents,
 * citizens registered, etc). Distinct from Card: StatCard has a fixed,
 * opinionated anatomy (icon, label, value, trend) rather than being a
 * generic container, so it doesn't extend Card — it uses the same
 * glass-card surface language independently.
 *
 * trend: { direction: 'up' | 'down', value: '4.2%', tone: 'success' | 'danger' | 'neutral' }
 *   tone is separate from direction because "up" isn't always good —
 *   a rise in traffic incidents is "up" but should read as danger, not success.
 */
function StatCard({ icon: Icon, label, value, unit, trend, accent = 'primary' }) {
  return (
    <div className="stat-card glass-card hover-lift">
      <div className={`stat-card__icon-wrap stat-card__icon-wrap--${accent}`}>
        {Icon && <Icon />}
      </div>

      <div className="stat-card__body">
        <span className="stat-card__label">{label}</span>

        <div className="stat-card__value-row">
          <span className="stat-card__value text-mono">{value}</span>
          {unit && <span className="stat-card__unit">{unit}</span>}
        </div>

        {trend && (
          <div className={`stat-card__trend stat-card__trend--${trend.tone || 'neutral'}`}>
            {trend.direction === 'up' ? <FiArrowUp /> : <FiArrowDown />}
            <span>{trend.value}</span>
            <span className="stat-card__trend-period">vs last week</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default StatCard