import type { City } from '../types'

export const cities: City[] = [
  { id: 'shanghai', name: '上海', country: 'china', lat: 31.2304, lng: 121.4737, isHome: true },
  { id: 'beijing', name: '北京', country: 'china', lat: 39.9042, lng: 116.4074, isHome: false },
  { id: 'guangzhou', name: '广州', country: 'china', lat: 23.1291, lng: 113.2644, isHome: false },
  { id: 'shantou', name: '汕头', country: 'china', lat: 23.3541, lng: 116.6820, isHome: false },
  { id: 'nanjing', name: '南京', country: 'china', lat: 32.0603, lng: 118.7969, isHome: false },
  { id: 'yiwu', name: '义乌', country: 'china', lat: 29.3067, lng: 120.0751, isHome: false },
  { id: 'taiyuan', name: '太原', country: 'china', lat: 37.8706, lng: 112.5489, isHome: false },
  { id: 'lijiang', name: '丽江', country: 'china', lat: 26.8721, lng: 100.2299, isHome: false },
  { id: 'tokyo', name: '东京', country: 'japan', lat: 35.6762, lng: 139.6503, isHome: false },
  { id: 'kamakura', name: '镰仓', country: 'japan', lat: 35.3192, lng: 139.5467, isHome: false },
  { id: 'kawaguchiko', name: '河口湖', country: 'japan', lat: 35.4983, lng: 138.7657, isHome: false },
  { id: 'hakone', name: '箱根', country: 'japan', lat: 35.2324, lng: 139.1032, isHome: false },
]

export const cityMap = new Map<string, City>(cities.map(c => [c.id, c]))
