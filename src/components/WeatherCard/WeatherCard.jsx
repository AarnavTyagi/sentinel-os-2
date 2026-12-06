import { useState, useEffect, useCallback } from 'react'
import {
  FiSun, FiCloud, FiCloudRain, FiCloudSnow, FiCloudLightning,
  FiDroplet, FiWind, FiRefreshCw, FiAlertTriangle,
} from 'react-icons/fi'
import Card from '@/components/Card'
import Loader from '@/components/Loader'
import { getCityWeather } from '@/services/weatherService'
import './WeatherCard.css'
import { config } from '@/config/env'

const ICONS = {
  clear: FiSun,
  cloudy: FiCloud,
  fog: FiCloud,
  rain: FiCloudRain,
  snow: FiCloudSnow,
  storm: FiCloudLightning,
}

const REFRESH_MS = 10 * 60 * 1000

/** Simple rule-based note for city operators. Derived from the real reading. */
function getOperationalNote(weather) {
  const { icon, temperature } = weather.current
  if (icon === 'storm') {
    return { tone: 'danger', text: 'Thunderstorm: expect traffic delays and keep emergency crews on standby.' }
  }
  if (icon === 'rain') {
    return { tone: 'warning', text: 'Rain: expect slower traffic and more drainage complaints.' }
  }
  if (icon === 'fog') {
    return { tone: 'warning', text: 'Fog: low visibility on highways, watch for traffic incidents.' }
  }
  if (temperature >= 38 || weather.todayHigh >= 40) {
    return { tone: 'warning', text: 'High heat: hospitals may see more heat-related admissions.' }
  }
  return null
}

function WeatherCard() {
  const [state, setState] = useState({ data: null, loading: true, error: false })

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: false }))
    try {
      const data = await getCityWeather()
      setState({ data, loading: false, error: false })
    } catch {
      setState((s) => ({ ...s, loading: false, error: true }))
    }
  }, [])

  useEffect(() => {
    load()
    const timer = setInterval(load, REFRESH_MS)
    return () => clearInterval(timer)
  }, [load])

  const { data, loading, error } = state
  const Icon = data ? ICONS[data.current.icon] || FiCloud : FiCloud
  const note = data ? getOperationalNote(data) : null

  return (
    <Card
      title="City Weather"
      subtitle={`${config.cityName}, live from Open-Meteo`}
      actions={
        <button type="button" className="weather__refresh" onClick={load} disabled={loading} aria-label="Refresh weather">
          <FiRefreshCw className={loading ? 'weather__spin' : ''} />
        </button>
      }
    >
      {loading && !data && (
        <div className="weather__state">
          <Loader mode="spinner" size="md" label="Fetching weather..." />
        </div>
      )}

      {error && (
        <div className="weather__state">
          <FiAlertTriangle className="weather__state-icon" />
          <p>Could not load weather. Check your connection and try again.</p>
          <button type="button" className="weather__retry" onClick={load}>Retry</button>
        </div>
      )}

      {data && !error && (
        <div className="weather">
          <div className="weather__main">
            <Icon className="weather__icon" />
            <div>
              <p className="weather__temp">{data.current.temperature}{data.current.unit}</p>
              <p className="weather__condition">{data.current.condition}</p>
            </div>
          </div>

          <div className="weather__facts">
            <div className="weather__fact">
              <FiDroplet /> <span>Humidity</span> <strong>{data.current.humidity}%</strong>
            </div>
            <div className="weather__fact">
              <FiWind /> <span>Wind</span> <strong>{data.current.windSpeed} km/h</strong>
            </div>
            <div className="weather__fact">
              <span>Today</span> <strong>{data.todayHigh}{data.current.unit} high, {data.todayLow}{data.current.unit} low</strong>
            </div>
          </div>

          {note && (
            <p className={`weather__note weather__note--${note.tone}`}>{note.text}</p>
          )}
        </div>
      )}
    </Card>
  )
}

export default WeatherCard