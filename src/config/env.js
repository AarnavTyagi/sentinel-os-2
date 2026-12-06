/**
 * One place that reads environment variables.
 * Vite exposes only variables that start with VITE_.
 * Everything here has a default, so the app still works with no .env file.
 * VITE_ values are visible in the built site, so never put secrets in them.
 */
function toNumber(value, fallback) {
  const parsed = Number(value)
  return value !== undefined && value !== '' && !Number.isNaN(parsed) ? parsed : fallback
}

export const config = {
  cityName: import.meta.env.VITE_CITY_NAME || 'Chandigarh',
  cityLat: toNumber(import.meta.env.VITE_CITY_LAT, 30.7333),
  cityLng: toNumber(import.meta.env.VITE_CITY_LNG, 76.7794),
  weatherApiUrl: import.meta.env.VITE_WEATHER_API_URL || 'https://api.open-meteo.com/v1',
}