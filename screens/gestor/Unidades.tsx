"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { ChevronRight, MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { RatingStars, SentimentBar } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { unidades } from "@/lib/mock";
import { corPorNota } from "@/lib/format";
import type { Unidade } from "@/lib/types";

const UnitMap = dynamic(() => import("@/components/UnitMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full grid place-items-center bg-[#e9eef3] text-muted text-[12px]">
      Carregando mapa…
    </div>
  ),
});

export default function Unidades() {
  const ordenadas = useMemo(
    () => [...unidades].sort((a, b) => b.nota - a.nota),
    [],
  );
  const [selecionada, setSelecionada] = useState<Unidade | undefined>();

  return (
    <div className="pb-6">
      {/* Mapa */}
      <div className="relative h-[230px] w-full border-b border-line">
        <UnitMap
          unidades={unidades}
          selecionada={selecionada}
          onSelect={setSelecionada}
        />
        {/* Legenda */}
        <div className="absolute z-[500] bottom-3 left-3 rounded-xl bg-surface/95 backdrop-blur border border-line shadow-card px-3 py-2 flex items-center gap-3 text-[10.5px] font-medium">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-pos" /> ≥ 4,4
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-neu" /> 3,8–4,3
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-neg" /> &lt; 3,8
          </span>
        </div>
      </div>

      {/* Lista */}
      <div className="px-4 py-4 space-y-2.5">
        <p className="text-[12px] text-muted px-0.5">
          {unidades.length} unidades • toque para localizar no mapa
        </p>
        {ordenadas.map((u, i) => {
          const ativa = selecionada?.id === u.id;
          return (
            <Card
              key={u.id}
              onClick={() => setSelecionada(u)}
              className={`p-3.5 cursor-pointer transition-all ${
                ativa ? "ring-2 ring-navy/60" : "hover:shadow-float"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className="grid place-items-center w-10 h-10 rounded-xl text-white text-[13px] font-bold shrink-0"
                  style={{ background: corPorNota(u.nota) }}
                >
                  {u.nota.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[13.5px] font-semibold text-ink truncate">
                      {u.nome}
                    </p>
                    {i === 0 && <Badge tone="brand">Top 1</Badge>}
                  </div>
                  <p className="flex items-center gap-1 text-[11.5px] text-muted mt-0.5">
                    <MapPin size={12} /> {u.bairro} · {u.avaliacoes} avaliações
                  </p>
                </div>
                <ChevronRight size={18} className="text-muted shrink-0" />
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex-1">
                  <SentimentBar
                    pos={u.positivas}
                    neu={u.neutras}
                    neg={u.negativas}
                  />
                </div>
                <RatingStars nota={u.nota} size={12} />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
