import axios from 'axios'
import { config } from '@/config/env'

/**
 * Weather service — genuinely live, unlike the other mock services.
 * Uses Open-Meteo (https://open-meteo.com), a free, no-API-key weather
 * API — a fitting real integration for the "environmental sensor feed"
 * feel referenced on Dashboard, and it means at least one part of
 * Sentinel OS demos with real, live external data rather than
 * everything being mocked JSON.
 *
 * Kept as its own axios instance (not the shared apiClient from api.js)
 * since it points at a completely different external host, not our
 * own backend's API_BASE_URL.
 */
const weatherClient = axios.create({
  baseURL: config.weatherApiUrl,
  timeout: 8000,
})

const WEATHER_CODE_MAP = {
  0: { label: 'Clear sky', icon: 'clear' },
  1: { label: 'Mainly clear', icon: 'clear' },
  2: { label: 'Partly cloudy', icon: 'cloudy' },
  3: { label: 'Overcast', icon: 'cloudy' },
  45: { label: 'Fog', icon: 'fog' },
  48: { label: 'Depositing rime fog', icon: 'fog' },
  51: { label: 'Light drizzle', icon: 'rain' },
  53: { label: 'Moderate drizzle', icon: 'rain' },
  55: { label: 'Dense drizzle', icon: 'rain' },
  61: { label: 'Slight rain', icon: 'rain' },
  63: { label: 'Moderate rain', icon: 'rain' },
  65: { label: 'Heavy rain', icon: 'rain' },
  71: { label: 'Slight snow', icon: 'snow' },
  73: { label: 'Moderate snow', icon: 'snow' },
  75: { label: 'Heavy snow', icon: 'snow' },
  80: { label: 'Rain showers', icon: 'rain' },
  95: { label: 'Thunderstorm', icon: 'storm' },
  96: { label: 'Thunderstorm with hail', icon: 'storm' },
}

function describeWeatherCode(code) {
  return WEATHER_CODE_MAP[code] || { label: 'Unknown', icon: 'cloudy' }
}

/**
 * Fetches current conditions + today's forecast for a given city
 * coordinate. Defaults match CityMap's default center, so Dashboard's
 * "city sensor feed" reads as the same city being monitored elsewhere.
 */
    export async function getCityWeather(latitude = config.cityLat, longitude = config.cityLng) {  const { data } = await weatherClient.get('/forecast', {
    params: {
      latitude,
      longitude,
      current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
      daily: 'temperature_2m_max,temperature_2m_min,weather_code',
      timezone: 'auto',
    },
  })

  const currentInfo = describeWeatherCode(data.current.weather_code)

  return {
    current: {
      temperature: Math.round(data.current.temperature_2m),
      humidity: Math.round(data.current.relative_humidity_2m),
      windSpeed: Math.round(data.current.wind_speed_10m),
      condition: currentInfo.label,
      icon: currentInfo.icon,
      unit: data.current_units.temperature_2m,
    },
    todayHigh: Math.round(data.daily.temperature_2m_max[0]),
    todayLow: Math.round(data.daily.temperature_2m_min[0]),
    timezone: data.timezone,
  }
}