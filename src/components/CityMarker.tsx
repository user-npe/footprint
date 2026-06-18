import { Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import type { City } from '../types'
import styles from './CityMarker.module.css'

interface Props {
  city: City
}

export default function CityMarker({ city }: Props) {
  const dotClass = city.isHome ? styles.dotHome : styles.dot
  const markerClass = city.isHome ? styles.markerHome : styles.markerNormal

  const icon = L.divIcon({
    className: markerClass,
    html: `<div class="${dotClass}"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    popupAnchor: [0, -7],
  })

  return (
    <Marker position={[city.lat, city.lng]} icon={icon}>
      <Popup>
        <span className={styles.popupLabel}>{city.name}</span>
      </Popup>
    </Marker>
  )
}
