export interface City {
  id: string
  name: string
  country: 'china' | 'japan'
  lat: number
  lng: number
  isHome: boolean
}

export type RouteType = 'domestic' | 'international' | 'japan-domestic'

export interface RouteSegment {
  id: string
  from: string
  to: string
  type: RouteType
  bidirectional: boolean
}

export interface MultiStopRoute {
  id: string
  stops: string[]
  type: RouteType
}
