"use client"

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

interface OccupancyDonutProps {
  occupied: number
  total: number
  className?: string
}

export function OccupancyDonut({ occupied, total, className }: OccupancyDonutProps) {
  const rate = Math.round((occupied / total) * 100)
  const data = [
    { name: "Occupied", value: occupied },
    { name: "Vacant", value: total - occupied },
  ]

  return (
    <div className={className}>
      <div className="relative">
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={78}
              paddingAngle={4}
              dataKey="value"
              strokeWidth={0}
            >
              <Cell fill="#50B86B" />
              <Cell fill="rgba(0,0,0,0.08)" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[2rem] font-bold font-mono text-[var(--foreground)] leading-none">{rate}%</span>
          <span className="text-xs text-[var(--muted-foreground)] mt-0.5 font-medium">Occupancy</span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-5 text-xs text-[var(--muted-foreground)] font-medium">
        <div className="flex items-center gap-1.5">
          <div className="size-2.5 rounded-full bg-[var(--primary)]" />
          <span>{occupied} Occupied</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="size-2.5 rounded-full bg-[var(--border)]" />
          <span>{total - occupied} Vacant</span>
        </div>
      </div>
    </div>
  )
}
