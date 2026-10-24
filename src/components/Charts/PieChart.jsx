import { ResponsiveContainer, PieChart as RPieChart, Pie, Cell, Tooltip, Legend } from 'recharts'
import { CHART_COLORS, ChartTooltip } from './chartTheme'
import './Charts.css'

/**
 * Proportional breakdown chart — used for citizen demographics,
 * complaint status split (open/in-progress/resolved), hospital
 * capacity share by department, etc.
 *
 * data: [{ name: string, value: number, color? }]
 * donut: renders as a ring (preferred for dashboards — leaves room
 *        for a center label) vs. a solid pie.
 */
function PieChart({ data, height = 300, donut = true, showLegend = true, centerLabel }) {
  return (
    <div className="chart-container chart-container--pie" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RPieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={donut ? '62%' : 0}
            outerRadius="85%"
            paddingAngle={data.length > 1 ? 3 : 0}
            stroke="none"
          >
            {data.map((entry, i) => (
              <Cell
                key={entry.name}
                fill={entry.color || CHART_COLORS.series[i % CHART_COLORS.series.length]}
              />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltip />} />
          {showLegend && (
            <Legend
              wrapperStyle={{ fontSize: 12, color: CHART_COLORS.axisText }}
              iconType="circle"
              iconSize={8}
              layout="vertical"
              verticalAlign="middle"
              align="right"
            />
          )}
        </RPieChart>
      </ResponsiveContainer>

      {donut && centerLabel && (
        <div className="chart-container__center-label">
          <span className="chart-container__center-value text-mono">{centerLabel.value}</span>
          <span className="chart-container__center-caption">{centerLabel.caption}</span>
        </div>
      )}
    </div>
  )
}

export default PieChart