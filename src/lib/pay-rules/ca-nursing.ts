export type NursingRole = "RN" | "LPN" | "CNA" | "Med Tech"

export interface ShiftSpan {
  date: string // YYYY-MM-DD (local facility date)
  startTime: string // HH:mm (24h)
  endTime: string // HH:mm (24h), must be >= startTime for v1
}

export interface StaffWeekInput {
  staffId: string
  staffName: string
  role: NursingRole
  hourlyRate: number
  weekStartDate: string // YYYY-MM-DD (Monday)
  shifts: ShiftSpan[]
}

export interface DayBreakdown {
  date: string
  totalHours: number
  regularHours: number
  otHours: number
  dtHours: number
  isSeventhConsecutiveDay: boolean
}

export interface StaffWeekPayBreakdown {
  staffId: string
  staffName: string
  role: NursingRole
  hourlyRate: number
  weekStartDate: string
  regularHours: number
  otHours: number
  dtHours: number
  seventhDayTriggered: boolean
  consecutiveDaysWorked: number
  premiumCost: number
  dayBreakdown: DayBreakdown[]
}

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map((v) => Number(v))
  return h * 60 + m
}

function roundQuarterHours(hours: number): number {
  return Math.round(hours * 4) / 4
}

function hoursBetween(start: string, end: string): number {
  const s = parseMinutes(start)
  const e = parseMinutes(end)
  const mins = Math.max(0, e - s)
  return roundQuarterHours(mins / 60)
}

function addDaysISO(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00`)
  d.setDate(d.getDate() + days)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  return `${yyyy}-${mm}-${dd}`
}

function computeConsecutiveDays(workedDates: string[]): { max: number; seventhDayDates: Set<string> } {
  const set = new Set(workedDates)
  let max = 0
  const seventhDayDates = new Set<string>()

  for (const start of workedDates) {
    let run = 0
    while (set.has(addDaysISO(start, run))) run += 1
    if (run > max) max = run
    if (run >= 7) seventhDayDates.add(addDaysISO(start, 6))
  }

  return { max, seventhDayDates }
}

export function calculateCAWeeklyBreakdown(input: StaffWeekInput): StaffWeekPayBreakdown {
  const role = input.role
  const hourlyRate = input.hourlyRate

  const dayHoursMap = new Map<string, number>()
  for (const s of input.shifts) {
    const h = hoursBetween(s.startTime, s.endTime)
    if (h <= 0) continue
    dayHoursMap.set(s.date, roundQuarterHours((dayHoursMap.get(s.date) ?? 0) + h))
  }

  const workedDates = Array.from(dayHoursMap.keys()).sort()
  const { max: consecutiveDaysWorked, seventhDayDates } = computeConsecutiveDays(workedDates)

  const baseDayBreakdown: DayBreakdown[] = workedDates.map((date) => ({
    date,
    totalHours: dayHoursMap.get(date) ?? 0,
    regularHours: 0,
    otHours: 0,
    dtHours: 0,
    isSeventhConsecutiveDay: seventhDayDates.has(date),
  }))

  // Step 1: apply 7th-day rule (CA) where eligible
  for (const day of baseDayBreakdown) {
    if (!day.isSeventhConsecutiveDay) continue
    const h = day.totalHours
    const first8 = Math.min(8, h)
    const over8 = Math.max(0, h - 8)
    day.otHours = roundQuarterHours(first8)
    day.dtHours = roundQuarterHours(over8)
  }

  // Step 2: apply daily 8/12 thresholds for remaining days
  for (const day of baseDayBreakdown) {
    if (day.isSeventhConsecutiveDay) continue
    const h = day.totalHours
    const reg = Math.min(8, h)
    const ot = Math.min(4, Math.max(0, h - 8))
    const dt = Math.max(0, h - 12)
    day.regularHours = roundQuarterHours(reg)
    day.otHours = roundQuarterHours(ot)
    day.dtHours = roundQuarterHours(dt)
  }

  // Step 3: apply weekly >40 rule for remaining regular hours not already OT/DT
  const totalHours = baseDayBreakdown.reduce((sum, d) => sum + d.totalHours, 0)
  const alreadyPremium = baseDayBreakdown.reduce((sum, d) => sum + d.otHours + d.dtHours, 0)
  const remainingRegular = Math.max(0, totalHours - alreadyPremium)
  const weeklyOver40 = Math.max(0, totalHours - 40)
  const weeklyOtToAllocate = Math.min(remainingRegular, weeklyOver40)

  let remaining = weeklyOtToAllocate
  // Allocate from latest days first (common payroll expectation) by converting regular -> OT.
  for (const day of [...baseDayBreakdown].sort((a, b) => (a.date < b.date ? 1 : -1))) {
    if (remaining <= 0) break
    if (day.isSeventhConsecutiveDay) continue // already premium on that day per CA rule
    const convertable = Math.min(day.regularHours, remaining)
    if (convertable <= 0) continue
    day.regularHours = roundQuarterHours(day.regularHours - convertable)
    day.otHours = roundQuarterHours(day.otHours + convertable)
    remaining = roundQuarterHours(remaining - convertable)
  }

  const regularHours = roundQuarterHours(baseDayBreakdown.reduce((sum, d) => sum + d.regularHours, 0))
  const otHours = roundQuarterHours(baseDayBreakdown.reduce((sum, d) => sum + d.otHours, 0))
  const dtHours = roundQuarterHours(baseDayBreakdown.reduce((sum, d) => sum + d.dtHours, 0))

  const seventhDayTriggered = baseDayBreakdown.some((d) => d.isSeventhConsecutiveDay)
  const premiumCost = roundQuarterHours(otHours * hourlyRate * 0.5 + dtHours * hourlyRate * 1.0)

  return {
    staffId: input.staffId,
    staffName: input.staffName,
    role,
    hourlyRate,
    weekStartDate: input.weekStartDate,
    regularHours,
    otHours,
    dtHours,
    seventhDayTriggered,
    consecutiveDaysWorked,
    premiumCost,
    dayBreakdown: baseDayBreakdown,
  }
}

