"use client";

import { useState } from "react";
import { ChevronDown, MapPin, Plus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StatusPill } from "@/components/ui/StatusPill";
import { Stepper } from "@/components/ui/Stepper";
import { demandasCidadao, unidadeById } from "@/lib/mock";
import { formatarData } from "@/lib/format";
import { cn } from "@/lib/cn";

export default function DemandasCidadao() {
  const [aberta, setAberta] = useState<string | null>(demandasCidadao[0]?.id ?? null);

  return (
    <div className="px-4 py-4 space-y-3 pb-6">
      <button className="w-full flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line text-navy py-3 text-[13.5px] font-semibold active:scale-[0.99] transition-transform">
        <Plus size={18} /> Abrir nova demanda
      </button>

      {demandasCidadao.map((d) => {
        const u = unidadeById(d.unidadeId);
        const expandida = aberta === d.id;
        return (
          <Card key={d.id} className="overflow-hidden">
            <button
              onClick={() => setAberta(expandida ? null : d.id)}
              className="w-full text-left p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-muted font-medium">
                  {d.protocolo}
                </span>
                <StatusPill status={d.status} />
              </div>
              <p className="text-[14px] font-semibold text-ink mt-1.5 leading-snug">
                {d.titulo}
              </p>
              <div className="flex items-center justify-between mt-2">
                <p className="flex items-center gap-1 text-[11.5px] text-muted truncate">
                  <MapPin size={12} /> {u?.nome}
                </p>
                <span className="flex items-center gap-1 text-[11.5px] text-navy font-medium shrink-0">
                  {expandida ? "Ocultar" : "Acompanhar"}
                  <ChevronDown
                    size={14}
                    className={cn(
                      "transition-transform",
                      expandida && "rotate-180",
                    )}
                  />
                </span>
              </div>
            </button>

            {expandida && (
              <div className="px-4 pb-4 pt-1 border-t border-line animate-fade-in">
                <div className="flex items-center gap-2 my-3">
                  <Badge tone="navy">{d.categoria}</Badge>
                  <span className="text-[11.5px] text-muted">
                    Aberta em {formatarData(d.abertaEm)}
                  </span>
                </div>
                <p className="text-[12.5px] text-ink/80 leading-relaxed mb-4">
                  {d.descricao}
                </p>
                <Stepper timeline={d.timeline} statusAtual={d.status} />
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}
