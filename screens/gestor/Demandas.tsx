"use client";

import { useMemo, useState } from "react";
import { ChevronRight, MapPin, X } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StatusPill } from "@/components/ui/StatusPill";
import { ChipScroller } from "@/components/ui/Chip";
import { Stepper } from "@/components/ui/Stepper";
import { demandas, unidadeById } from "@/lib/mock";
import { formatarData } from "@/lib/format";
import type { Demanda, Prioridade, StatusDemanda } from "@/lib/types";

type Filtro = "todas" | StatusDemanda;

const prioridadeTone: Record<Prioridade, "danger" | "warn" | "neutral"> = {
  Alta: "danger",
  Média: "warn",
  Baixa: "neutral",
};

export default function Demandas() {
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [aberta, setAberta] = useState<Demanda | null>(null);

  const contagem = useMemo(() => {
    const c: Record<string, number> = { todas: demandas.length };
    for (const d of demandas) c[d.status] = (c[d.status] ?? 0) + 1;
    return c;
  }, []);

  const filtradas =
    filtro === "todas"
      ? demandas
      : demandas.filter((d) => d.status === filtro);

  const opcoes: { value: Filtro; label: string }[] = [
    { value: "todas", label: `Todas ${contagem.todas}` },
    { value: "Aberta", label: `Abertas ${contagem["Aberta"] ?? 0}` },
    { value: "Em análise", label: `Em análise ${contagem["Em análise"] ?? 0}` },
    { value: "Em andamento", label: `Em andamento ${contagem["Em andamento"] ?? 0}` },
    { value: "Resolvida", label: `Resolvidas ${contagem["Resolvida"] ?? 0}` },
  ];

  return (
    <div className="px-4 py-4 space-y-3 pb-6">
      <ChipScroller options={opcoes} value={filtro} onChange={setFiltro} />

      <div className="space-y-2.5">
        {filtradas.map((d) => {
          const u = unidadeById(d.unidadeId);
          return (
            <Card
              key={d.id}
              onClick={() => setAberta(d)}
              className="p-4 cursor-pointer hover:shadow-float transition-shadow"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge tone={prioridadeTone[d.prioridade]}>
                    {d.prioridade}
                  </Badge>
                  <span className="text-[11px] text-muted font-medium">
                    {d.protocolo}
                  </span>
                </div>
                <StatusPill status={d.status} />
              </div>
              <p className="text-[14px] font-semibold text-ink mt-2 leading-snug">
                {d.titulo}
              </p>
              <div className="flex items-center justify-between mt-2.5">
                <p className="flex items-center gap-1 text-[11.5px] text-muted truncate">
                  <MapPin size={12} /> {u?.nome} · {d.bairro}
                </p>
                <span className="flex items-center gap-0.5 text-[11.5px] text-navy font-medium shrink-0">
                  Detalhes <ChevronRight size={14} />
                </span>
              </div>
            </Card>
          );
        })}
      </div>

      {aberta && (
        <DetalheDemanda demanda={aberta} onClose={() => setAberta(null)} />
      )}
    </div>
  );
}

function DetalheDemanda({
  demanda,
  onClose,
}: {
  demanda: Demanda;
  onClose: () => void;
}) {
  const u = unidadeById(demanda.unidadeId);
  return (
    <div className="absolute inset-0 z-[600] flex flex-col justify-end">
      <button
        aria-label="Fechar"
        onClick={onClose}
        className="absolute inset-0 bg-ink/40 backdrop-blur-[1px] animate-fade-in"
      />
      <div className="relative bg-surface rounded-t-3xl max-h-[88%] flex flex-col animate-[fade-in_0.25s_ease-out] shadow-float">
        <div className="shrink-0 pt-2.5">
          <div className="mx-auto w-10 h-1 rounded-full bg-line" />
        </div>
        <div className="flex items-start justify-between gap-3 px-5 pt-3 pb-3 border-b border-line">
          <div>
            <p className="text-[11px] text-muted font-medium">
              {demanda.protocolo}
            </p>
            <h3 className="text-[16px] font-bold text-ink leading-tight mt-0.5">
              {demanda.titulo}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="grid place-items-center w-8 h-8 rounded-full bg-canvas text-muted shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        <div className="overflow-y-auto no-scrollbar px-5 py-4 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <StatusPill status={demanda.status} />
            <Badge tone="navy">{demanda.categoria}</Badge>
            <Badge>{demanda.prioridade} prioridade</Badge>
          </div>

          <p className="text-[13px] text-ink/85 leading-relaxed">
            {demanda.descricao}
          </p>

          <div className="grid grid-cols-2 gap-2 text-[12px]">
            <div className="rounded-xl bg-canvas p-3">
              <p className="text-muted text-[11px]">Unidade</p>
              <p className="text-ink font-semibold mt-0.5">{u?.nome}</p>
              <p className="text-muted">{demanda.bairro}</p>
            </div>
            <div className="rounded-xl bg-canvas p-3">
              <p className="text-muted text-[11px]">Aberta em</p>
              <p className="text-ink font-semibold mt-0.5">
                {formatarData(demanda.abertaEm)}
              </p>
              <p className="text-muted">por {demanda.cidadao}</p>
            </div>
          </div>

          <div>
            <p className="text-[13px] font-semibold text-ink mb-3">
              Histórico
            </p>
            <Stepper timeline={demanda.timeline} statusAtual={demanda.status} />
          </div>
        </div>

        <div className="shrink-0 border-t border-line p-4 pb-5">
          <button className="w-full rounded-xl bg-navy text-white py-3 text-[14px] font-semibold active:scale-[0.99] transition-transform">
            Atualizar status
          </button>
        </div>
      </div>
    </div>
  );
}
