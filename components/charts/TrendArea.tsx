"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { PontoTendencia } from "@/lib/types";

export function TrendArea({ data }: { data: PontoTendencia[] }) {
  return (
    <div className="w-full h-[150px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 4, left: -22, bottom: 0 }}>
          <defs>
            <linearGradient id="satFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1FA45A" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#1FA45A" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="mes"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#5B6B7A" }}
            dy={6}
          />
          <YAxis
            domain={[50, 90]}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#5B6B7A" }}
            width={42}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip
            cursor={{ stroke: "#163E63", strokeWidth: 1, strokeDasharray: "4 4" }}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #E6EAEF",
              boxShadow: "0 8px 30px rgba(11,46,79,0.12)",
              fontSize: 12,
            }}
            formatter={(v: number) => [`${v}%`, "Satisfação"]}
          />
          <Area
            type="monotone"
            dataKey="satisfacao"
            stroke="#1FA45A"
            strokeWidth={2.5}
            fill="url(#satFill)"
            dot={{ r: 3, fill: "#1FA45A", strokeWidth: 0 }}
            activeDot={{ r: 5, fill: "#1FA45A", stroke: "#fff", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
