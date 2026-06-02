"use client";

import { corPorNota } from "@/lib/format";

export function NeighborhoodBars({
  data,
}: {
  data: { bairro: string; nota: number }[];
}) {
  const ordenado = [...data].sort((a, b) => b.nota - a.nota);
  return (
    <div className="space-y-2.5">
      {ordenado.map((d) => (
        <div key={d.bairro} className="flex items-center gap-3">
          <span className="w-[104px] shrink-0 text-[12px] text-ink truncate">
            {d.bairro}
          </span>
          <div className="flex-1 h-2 rounded-full bg-canvas overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${(d.nota / 5) * 100}%`,
                background: corPorNota(d.nota),
              }}
            />
          </div>
          <span className="w-8 shrink-0 text-right text-[12px] font-semibold text-ink">
            {d.nota.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}
          </span>
        </div>
      ))}
    </div>
  );
}
