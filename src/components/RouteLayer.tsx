import { useEffect, useState } from 'react'
import { useMap } from 'react-leaflet'
import { routeSegments, multiStopRoutes } from '../data/routes'
import { cityMap } from '../data/cities'
import { buildArcPath, getCurvature } from '../utils/arc'
import type { RouteType } from '../types'
import styles from './RouteLayer.module.css'

interface ArcData {
  id: string
  d: string
  type: RouteType
}

const typeClass: Record<RouteType, string> = {
  'domestic': styles.routeDomestic,
  'international': styles.routeInternational,
  'japan-domestic': styles.routeJapan,
}

export default function RouteLayer() {
  const map = useMap()
  const [arcs, setArcs] = useState<ArcData[]>([])

  useEffect(() => {
    const update = () => {
      const toPoint = (lat: number, lng: number) => {
        const pt = map.latLngToContainerPoint([lat, lng])
        return { x: pt.x, y: pt.y }
      }

      const result: ArcData[] = []

      for (const seg of routeSegments) {
        const from = cityMap.get(seg.from)
        const to = cityMap.get(seg.to)
        if (!from || !to) continue
        const p1 = toPoint(from.lat, from.lng)
        const p2 = toPoint(to.lat, to.lng)
        const c = getCurvature(p1, p2)
        const d = buildArcPath(p1, p2, c)
        if (d) result.push({ id: seg.id, d, type: seg.type })
      }

      for (const msr of multiStopRoutes) {
        for (let i = 0; i < msr.stops.length - 1; i++) {
          const from = cityMap.get(msr.stops[i])
          const to = cityMap.get(msr.stops[i + 1])
          if (!from || !to) continue
          const p1 = toPoint(from.lat, from.lng)
          const p2 = toPoint(to.lat, to.lng)
          const c = getCurvature(p1, p2)
          const d = buildArcPath(p1, p2, c)
          if (d) result.push({ id: `${msr.id}-${i}`, d, type: msr.type })
        }
      }

      setArcs(result)
    }

    update()
    map.on('move zoom resize', update)
    window.addEventListener('resize', update)
    return () => {
      map.off('move zoom resize', update)
      window.removeEventListener('resize', update)
    }
  }, [map])

  return (
    <svg className={styles.overlay}>
      {arcs.map((arc) => (
        <path key={arc.id} d={arc.d} className={typeClass[arc.type]} />
      ))}
    </svg>
  )
}
