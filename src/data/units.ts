import type { UnitInventoryRecord } from "./oxnard-facility"
import { getOxnardUnits } from "./oxnard-facility"

const fallbackUnits: UnitInventoryRecord[] = [
  { id: "u-01", unit: "101-A", building: "Main", floor: 1, type: "1BR", careLevel: "AL", status: "Occupied", resident: "Recent Resident", monthlyRate: 5000 },
  { id: "u-02", unit: "202-A", building: "Main", floor: 2, type: "1BR", careLevel: "AL", status: "Vacant", resident: null, monthlyRate: 5200 },
  { id: "u-03", unit: "105-B", building: "Main", floor: 1, type: "Studio", careLevel: "IL", status: "Occupied", resident: "Sample Resident", monthlyRate: 3800 },
]

export type { UnitInventoryRecord }

export function getUnits(communityId: string): UnitInventoryRecord[] {
  if (communityId === "oxnard-vista") {
    return getOxnardUnits()
  }
  return fallbackUnits
}
