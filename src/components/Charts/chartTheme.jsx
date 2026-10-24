/**
 * Shared theming for all Recharts-based charts. Centralized here so
 * LineChart, BarChart, and PieChart always pull from the same accent
 * palette and render an identical custom tooltip — Recharts can't read
 * CSS custom properties directly (SVG fill/stroke need real values at
 * render time), so the design-token hex values are mirrored here once.
 */

export const CHART_COLORS = {
  series: ['#3B82F6', '#22D3EE', '#22C55E', '#F59E0B', '#8B5CF6', '#EF4444'],
  grid: 'rgba(255, 255, 255, 0.08)',
  axis: 'rgba(255, 255, 255, 0.08)',
  axisText: '#8B95A7',
  hoverFill: 'rgba(59, 130, 246, 0.06)',
}

export function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null

  return (
    <div className="chart-tooltip anim-tooltip">
      {label && <div className="chart-tooltip__label">{label}</div>}
      {payload.map((entry) => (
        <div className="chart-tooltip__row" key={entry.dataKey || entry.name}>
          <span className="chart-tooltip__dot" style={{ background: entry.color || entry.fill }} />
          <span className="chart-tooltip__name">{entry.name}</span>
          <span className="chart-tooltip__value text-mono">{entry.value}</span>
        </div>
      ))}
    </div>
  )
}