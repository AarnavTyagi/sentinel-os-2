import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { useEffect } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './CityMap.css'

// Leaflet's default marker icons reference image paths that break under
// Vite's bundler (the paths resolve to nothing at build time). We replace
// them with inline SVG-based divIcons instead, which also lets marker
// color respond to status (online/warning/critical) — something the
// default Leaflet pin can't do without swapping image files per status.
function createStatusIcon(status = 'info') {
  const colorMap = {
    success: '#22C55E',
    warning: '#F59E0B',
    danger: '#EF4444',
    info: '#3B82F6',
  }
  const color = colorMap[status] || colorMap.info

  return L.divIcon({
    className: 'city-map__marker-wrap',
    html: `
      <span class="city-map__marker" style="background:${color}; box-shadow: 0 0 0 4px ${color}33, 0 0 12px ${color}99;"></span>
    `,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -10],
  })
}

// Keeps the map's viewport in sync if `center` changes after initial
// mount (e.g. user selects a different city zone from a dropdown) —
// MapContainer only reads `center`/`zoom` on first render otherwise.
function MapViewController({ center, zoom }) {
  const map = useMap()
  useEffect(() => {
    if (center) map.setView(center, zoom ?? map.getZoom())
  }, [center, zoom, map])
  return null
}

/**
 * Live city map — plots markers for any monitored entity with a
 * lat/lng (hospitals, traffic incident zones, complaint locations).
 * Used standalone on a dedicated map view and embedded (smaller,
 * non-interactive-feeling) inside Dashboard as a city-wide overview.
 *
 * markers: [{ id, position: [lat, lng], label, status, description? }]
 */
function CityMap({
  markers = [],
  center = [30.7333, 76.7794], // Chandigarh/Punjab region — plausible default city center for this project
  zoom = 12,
  height = 420,
  scrollWheelZoom = true,
}) {
  return (
    <div className="city-map" style={{ height }}>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={scrollWheelZoom}
        className="city-map__container"
      >
        <MapViewController center={center} zoom={zoom} />

        {/* Dark-matter basemap (CARTO, free tier, OSM-attributed) — a
            standard bright OSM tile layer would visually clash hard
            against the rest of the dark console UI. */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {markers.map((marker) => (
          <Marker key={marker.id} position={marker.position} icon={createStatusIcon(marker.status)}>
            <Popup className="city-map__popup">
              <strong>{marker.label}</strong>
              {marker.description && <p>{marker.description}</p>}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default CityMap