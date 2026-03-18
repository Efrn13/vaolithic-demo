"use client"

import { AreaChart, Area, XAxis, YAxis, ReferenceLine, Tooltip, ResponsiveContainer } from "recharts"

interface OccupancyForecastProps {
  data: { period: string; occupancy: number }[]
  target: number
  className?: string
}

export function OccupancyForecastChart({ data, target, className }: OccupancyForecastProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#50B86B" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#50B86B" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="period"
            tick={{ fontSize: 11, fill: "#78716C" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[88, 100]}
            tick={{ fontSize: 11, fill: "#78716C" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v}%`}
          />
          <ReferenceLine
            y={target}
            stroke="#2E7D32"
            strokeDasharray="6 4"
            strokeWidth={1.5}
            label={{ value: `Target ${target}%`, position: "right", fontSize: 10, fill: "#2E7D32" }}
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
            formatter={(value) => [`${value}%`, "Occupancy"]}
          />
          <Area
            type="monotone"
            dataKey="occupancy"
            stroke="#50B86B"
            fill="url(#forecastGradient)"
            strokeWidth={2.5}
            dot={{ fill: "#50B86B", stroke: "#fff", strokeWidth: 2, r: 4 }}
            activeDot={{ fill: "#2E7D32", stroke: "#fff", strokeWidth: 2, r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
