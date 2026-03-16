"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"

interface CareLevelBarProps {
  data: { level: string; count: number }[]
  className?: string
}

const COLORS = [
  "#BCE7BE",
  "#81C784",
  "#50B86B",
  "#2E7D32",
]

export function CareLevelBar({ data, className }: CareLevelBarProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
          <XAxis
            dataKey="level"
            tick={{ fontSize: 11, fill: "#78716C" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#78716C" }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.70)",
              borderRadius: "16px",
              fontSize: "12px",
              color: "#000000",
              boxShadow: "0 8px 32px rgba(0,0,0,0.04)",
            }}
          />
          <Bar dataKey="count" radius={[8, 8, 0, 0]} name="Residents">
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
