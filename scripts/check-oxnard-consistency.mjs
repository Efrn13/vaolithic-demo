import { assertOxnardConsistency, getOxnardSnapshot } from "../src/data/oxnard-facility.ts"

assertOxnardConsistency()

const snapshot = getOxnardSnapshot()

console.log(
  [
    "Oxnard consistency checks passed.",
    `Residents: ${snapshot.residents.length}`,
    `Units: ${snapshot.units.length}`,
    `Occupancy: ${snapshot.census.total}/${snapshot.totalUnits}`,
    `Census mix: IL ${snapshot.census.IL}, AL ${snapshot.census.AL}, MC ${snapshot.census.MC}`,
    `Monthly revenue: $${snapshot.monthlyRevenue.toLocaleString()}`,
  ].join(" "),
)
