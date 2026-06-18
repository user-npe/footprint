import type { RouteSegment, MultiStopRoute } from '../types'

export const routeSegments: RouteSegment[] = [
  { id: 'R01', from: 'shanghai', to: 'guangzhou', type: 'domestic', bidirectional: true },
  { id: 'R02', from: 'guangzhou', to: 'shantou', type: 'domestic', bidirectional: true },
  { id: 'R03', from: 'shanghai', to: 'tokyo', type: 'international', bidirectional: true },
  { id: 'R04', from: 'tokyo', to: 'kamakura', type: 'japan-domestic', bidirectional: true },
  { id: 'R05', from: 'tokyo', to: 'kawaguchiko', type: 'japan-domestic', bidirectional: true },
  { id: 'R06', from: 'tokyo', to: 'hakone', type: 'japan-domestic', bidirectional: true },
  { id: 'R07', from: 'shanghai', to: 'yiwu', type: 'domestic', bidirectional: true },
  { id: 'R08', from: 'shanghai', to: 'nanjing', type: 'domestic', bidirectional: true },
  { id: 'R09', from: 'shanghai', to: 'beijing', type: 'domestic', bidirectional: true },
]

export const multiStopRoutes: MultiStopRoute[] = [
  { id: 'R10', stops: ['shanghai', 'taiyuan', 'lijiang', 'shanghai'], type: 'domestic' },
]
