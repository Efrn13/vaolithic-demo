import type { NursingRole, ShiftSpan, StaffWeekInput } from "@/lib/pay-rules/ca-nursing"

export interface DemoNursingStaffWeek extends StaffWeekInput {
  communityId: string
}

const nursingRoles: NursingRole[] = ["RN", "LPN", "CNA", "Med Tech"]

function isNursingRole(role: string): role is NursingRole {
  return (nursingRoles as string[]).includes(role)
}

function makeShifts(weekStartDate: string, hoursByDay: number[]): ShiftSpan[] {
  // v1: all day shifts start at 06:00, extend by hours; no cross-midnight.
  return hoursByDay
    .map((h, idx) => {
      if (h <= 0) return null
      const date = addDaysISO(weekStartDate, idx)
      const start = "06:00"
      const end = addHoursHHMM(start, h)
      return { date, startTime: start, endTime: end } satisfies ShiftSpan
    })
    .filter((v): v is ShiftSpan => Boolean(v))
}

function addDaysISO(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00`)
  d.setDate(d.getDate() + days)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  return `${yyyy}-${mm}-${dd}`
}

function addHoursHHMM(start: string, hours: number): string {
  const [h, m] = start.split(":").map((v) => Number(v))
  const totalMinutes = h * 60 + m + Math.round(hours * 60)
  const hh = String(Math.floor(totalMinutes / 60)).padStart(2, "0")
  const mm = String(totalMinutes % 60).padStart(2, "0")
  return `${hh}:${mm}`
}

export function getDemoNursingScheduleWeek(args: {
  communityId: string
  weekStartDate: string // YYYY-MM-DD (Monday)
}): DemoNursingStaffWeek[] {
  const base: DemoNursingStaffWeek[] = [
    // Triggers daily DT (>12) once; has weekly OT too.
    {
      communityId: "oxnard-vista",
      staffId: "staff-jennifer-adams",
      staffName: "Jennifer Adams",
      role: "RN",
      hourlyRate: 58,
      weekStartDate: args.weekStartDate,
      shifts: makeShifts(args.weekStartDate, [10, 10, 12.5, 0, 8, 0, 0]),
    },
    // 7 consecutive days; 7th-day premium applies on Sunday.
    {
      communityId: "oxnard-vista",
      staffId: "staff-michael-torres",
      staffName: "Michael Torres",
      role: "LPN",
      hourlyRate: 39,
      weekStartDate: args.weekStartDate,
      shifts: makeShifts(args.weekStartDate, [8, 8, 8, 8, 8, 8, 9.5]),
    },
    // Near daily OT threshold; shows yellowing risk even if week total < 40.
    {
      communityId: "oxnard-vista",
      staffId: "staff-sarah-johnson",
      staffName: "Sarah Johnson",
      role: "CNA",
      hourlyRate: 24,
      weekStartDate: args.weekStartDate,
      shifts: makeShifts(args.weekStartDate, [7.5, 7.75, 8.25, 0, 8, 0, 0]),
    },
    // Multiple OT days but no DT; good “yellow band” example.
    {
      communityId: "oxnard-vista",
      staffId: "staff-emily-chen",
      staffName: "Emily Chen",
      role: "CNA",
      hourlyRate: 25,
      weekStartDate: args.weekStartDate,
      shifts: makeShifts(args.weekStartDate, [0, 10, 10, 10, 0, 0, 8]),
    },
  ]

  const filtered = base.filter((s) => s.communityId === args.communityId)
  if (filtered.length > 0) return filtered

  // Fallback: a simple, low-risk nursing week.
  const fallback: DemoNursingStaffWeek[] = [
    {
      communityId: args.communityId,
      staffId: "staff-demo-rn",
      staffName: "Demo RN",
      role: "RN",
      hourlyRate: 52,
      weekStartDate: args.weekStartDate,
      shifts: makeShifts(args.weekStartDate, [8, 8, 8, 8, 0, 0, 0]),
    },
  ]

  return fallback.filter((s) => isNursingRole(s.role))
}
