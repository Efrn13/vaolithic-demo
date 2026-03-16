export interface Community {
  id: string
  name: string
  shortName: string
  address: string
  phone: string
  type: string
  totalUnits: number
  unitBreakdown: { IL: number; AL: number; MC: number; SNF: number }
  occupancy: number
  occupiedUnits: number
  licenseNumber: string
  administrator: string
  region: string
  timezone: string
  weather: { temp: number; condition: string; location: string }
}
