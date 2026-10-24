import {
  ResponsiveContainer,
  LineChart as RLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import { CHART_COLORS, ChartTooltip } from './chartTheme'
import './Charts.css'

/**
 * Time-series line chart — used for traffic flow over time, complaint
 * resolution trends, citizen registrations, response-time trends, etc.
 *
 * data: [{ [xKey]: string, [each key in `lines`]: number }]
 * lines: [{ key, label, color? }]  — color falls back to the palette cycle
 */
function LineChart({ data, lines, xKey = 'name', height = 300, showLegend = true, showGrid = true }) {
  return (
    <div className="chart-container" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RLineChart data={data} margin={{ top: 8, right: 16, bottom: 0, left: -8 }}>
          {showGrid && (
            <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="3 6" vertical={false} />
          )}
          <XAxis
            dataKey={xKey}
            stroke={CHART_COLORS.axis}
            tick={{ fill: CHART_COLORS.axisText, fontSize: 12, fontFamily: 'var(--font-ui)' }}
            tickLine={false}
            axisLine={{ stroke: CHART_COLORS.grid }}
          />
          <YAxis
            stroke={CHART_COLORS.axis}
            tick={{ fill: CHART_COLORS.axisText, fontSize: 12, fontFamily: 'var(--font-mono)' }}
            tickLine={false}
            axisLine={false}
            width={40}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: CHART_COLORS.grid, strokeWidth: 1 }} />
          {showLegend && (
            <Legend
              wrapperStyle={{ fontSize: 12, color: CHART_COLORS.axisText, paddingTop: 12 }}
              iconType="circle"
              iconSize={8}
            />
          )}
          {lines.map((line, i) => (
            <Line
              key={line.key}
              type="monotone"
              dataKey={line.key}
              name={line.label || line.key}
              stroke={line.color || CHART_COLORS.series[i % CHART_COLORS.series.length]}
              strokeWidth={2.25}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
          ))}
        </RLineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default LineChart