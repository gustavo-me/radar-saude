"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

export function SentimentDonut({
  pos,
  neu,
  neg,
}: {
  pos: number;
  neu: number;
  neg: number;
}) {
  const data = [
    { name: "Positivas", value: pos, color: "#16A34A" },
    { name: "Neutras", value: neu, color: "#F59E0B" },
    { name: "Negativas", value: neg, color: "#EF4444" },
  ];

  return (
    <div className="flex items-center gap-4">
      <div className="relative w-[112px] h-[112px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={38}
              outerRadius={54}
              paddingAngle={2}
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center">
            <div className="text-xl font-bold text-ink leading-none">
              {pos}%
            </div>
            <div className="text-[10px] text-muted">positivas</div>
          </div>
        </div>
      </div>
      <div className="flex-1 space-y-2">
        {data.map((d) => (
          <div key={d.name} className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[12.5px] text-ink">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: d.color }}
              />
              {d.name}
            </span>
            <span className="text-[12.5px] font-semibold text-ink">
              {d.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
