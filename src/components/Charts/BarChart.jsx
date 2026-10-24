import {
  ResponsiveContainer,
  BarChart as RBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from 'recharts'
import { CHART_COLORS, ChartTooltip } from './chartTheme'
import './Charts.css'

/**
 * Categorical bar chart — used for complaints-by-category, hospital bed
 * occupancy by facility, traffic incidents by zone, etc.
 *
 * data: [{ [xKey]: string, [each key in `bars`]: number }]
 * bars: [{ key, label, color? }]
 * If `bars` has exactly one entry and `colorByIndex` is true, each bar
 * gets its own color from the palette instead of one flat color — use
 * this for single-series "distribution across categories" charts.
 */
function BarChart({
  data,
  bars,
  xKey = 'name',
  height = 300,
  showLegend = bars.length > 1,
  showGrid = true,
  colorByIndex = false,
  radius = [6, 6, 0, 0],
}) {
  return (
    <div className="chart-container" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RBarChart data={data} margin={{ top: 8, right: 16, bottom: 0, left: -8 }}>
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
          <Tooltip content={<ChartTooltip />} cursor={{ fill: CHART_COLORS.hoverFill }} />
          {showLegend && (
            <Legend
              wrapperStyle={{ fontSize: 12, color: CHART_COLORS.axisText, paddingTop: 12 }}
              iconType="circle"
              iconSize={8}
            />
          )}
          {bars.map((bar, i) => (
            <Bar
              key={bar.key}
              dataKey={bar.key}
              name={bar.label || bar.key}
              fill={bar.color || CHART_COLORS.series[i % CHART_COLORS.series.length]}
              radius={radius}
              maxBarSize={44}
            >
              {colorByIndex &&
                data.map((_, idx) => (
                  <Cell key={idx} fill={CHART_COLORS.series[idx % CHART_COLORS.series.length]} />
                ))}
            </Bar>
          ))}
        </RBarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default BarChart