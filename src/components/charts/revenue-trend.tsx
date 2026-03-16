"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface RevenueTrendProps {
  data: { month: string; revenue: number; expenses: number }[]
  className?: string
}

export function RevenueTrend({ data, className }: RevenueTrendProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#50B86B" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#50B86B" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#BCE7BE" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#BCE7BE" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "#78716C" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#78716C" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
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
            formatter={(value) => [`$${Number(value).toLocaleString()}`]}
          />
          <Area type="monotone" dataKey="revenue" stroke="#50B86B" fill="url(#revGradient)" strokeWidth={2} name="Revenue" />
          <Area type="monotone" dataKey="expenses" stroke="#BCE7BE" fill="url(#expGradient)" strokeWidth={2} strokeDasharray="4 4" name="Expenses" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
