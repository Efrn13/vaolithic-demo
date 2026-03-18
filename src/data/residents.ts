import type { Resident } from "../types/resident"
import { getOxnardResident, getOxnardResidents } from "./oxnard-facility"

const otherCommunityIds = [
  "hallmark-bakersfield",
  "sunlit",
  "carrington",
  "tharon-lompoc",
  "oxnard",
  "lakes-banning",
  "orangewood",
  "pointe-bakersfield",
  "view-senior-living",
]

export const residents: Record<string, Resident[]> = {
  "oxnard-vista": getOxnardResidents(),
}

for (const communityId of otherCommunityIds) {
  residents[communityId] = getOxnardResidents().map((resident) => ({
    ...resident,
    communityId,
  }))
}

export function getResidents(communityId: string): Resident[] {
  return residents[communityId] ?? residents["oxnard-vista"]
}

export function getResident(communityId: string, residentId: string): Resident | undefined {
  if (communityId === "oxnard-vista") {
    return getOxnardResident(residentId)
  }

  return getResidents(communityId).find((resident) => resident.id === residentId)
}
