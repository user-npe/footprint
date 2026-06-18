import { MapContainer, TileLayer } from 'react-leaflet'
import { cities } from '../data/cities'
import RouteLayer from './RouteLayer'
import CityMarker from './CityMarker'
import Legend from './Legend'
import styles from './MapView.module.css'

const CARTO_DARK = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
const ATTRIBUTION = '&copy; <a href="https://carto.com/">CARTO</a>'

export default function MapView() {
  return (
    <div className={styles.wrapper}>
      <MapContainer
        center={[33, 125]}
        zoom={5}
        minZoom={4}
        maxZoom={12}
        className={styles.map}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer url={CARTO_DARK} attribution={ATTRIBUTION} />
        <RouteLayer />
        {cities.map((city) => (
          <CityMarker key={city.id} city={city} />
        ))}
      </MapContainer>
      <Legend />
    </div>
  )
}
