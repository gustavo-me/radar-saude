"use client";

import { useMemo, useState } from "react";
import { MessageSquareText, Star, ThumbsUp, TriangleAlert } from "lucide-react";
import { Card, SectionTitle } from "@/components/ui/Card";
import { Stat } from "@/components/ui/Stat";
import { SegmentedControl, ChipScroller } from "@/components/ui/Chip";
import { SentimentDonut } from "@/components/charts/SentimentDonut";
import { TrendArea } from "@/components/charts/TrendArea";
import { NeighborhoodBars } from "@/components/charts/NeighborhoodBars";
import { avaliacoes, demandas, tendencia, unidades } from "@/lib/mock";
import { corPorSentimento, formatarData, labelSentimento } from "@/lib/format";

type Periodo = "7" | "30" | "90";

export default function Dashboard() {
  const [periodo, setPeriodo] = useState<Periodo>("30");
  const [bairro, setBairro] = useState<string>("todos");

  const bairrosOpts = useMemo(
    () => [
      { value: "todos", label: "Todos os bairros" },
      ...Array.from(new Set(unidades.map((u) => u.bairro))).map((b) => ({
        value: b,
        label: b,
      })),
    ],
    [],
  );

  // Filtro funcional por bairro; o período ajusta levemente os números (mock).
  const unidadesFiltradas =
    bairro === "todos" ? unidades : unidades.filter((u) => u.bairro === bairro);

  const fator = periodo === "7" ? 0.25 : periodo === "30" ? 1 : 2.8;

  const agregado = useMemo(() => {
    const totalAval = Math.round(
      unidadesFiltradas.reduce((s, u) => s + u.avaliacoes, 0) * fator,
    );
    const notaMedia =
      unidadesFiltradas.reduce((s, u) => s + u.nota * u.avaliacoes, 0) /
      Math.max(
        unidadesFiltradas.reduce((s, u) => s + u.avaliacoes, 0),
        1,
      );
    const pos = Math.round(
      unidadesFiltradas.reduce((s, u) => s + u.positivas, 0) /
        unidadesFiltradas.length,
    );
    const neu = Math.round(
      unidadesFiltradas.reduce((s, u) => s + u.neutras, 0) /
        unidadesFiltradas.length,
    );
    const neg = 100 - pos - neu;
    return { totalAval, notaMedia, pos, neu, neg };
  }, [unidadesFiltradas, fator]);

  const demandasAbertas = demandas.filter(
    (d) =>
      d.status !== "Resolvida" &&
      (bairro === "todos" || d.bairro === bairro),
  ).length;

  const recentes = (
    bairro === "todos"
      ? avaliacoes
      : avaliacoes.filter((a) => a.bairro === bairro)
  ).slice(0, 4);

  const barrasBairro = useMemo(() => {
    const map = new Map<string, { soma: number; peso: number }>();
    for (const u of unidadesFiltradas) {
      const cur = map.get(u.bairro) ?? { soma: 0, peso: 0 };
      cur.soma += u.nota * u.avaliacoes;
      cur.peso += u.avaliacoes;
      map.set(u.bairro, cur);
    }
    return Array.from(map.entries())
      .map(([b, v]) => ({ bairro: b, nota: +(v.soma / v.peso).toFixed(1) }))
      .slice(0, 8);
  }, [unidadesFiltradas]);

  return (
    <div className="px-4 py-4 space-y-4 pb-6">
      {/* Filtros */}
      <div className="space-y-3">
        <SegmentedControl<Periodo>
          options={[
            { value: "7", label: "7 dias" },
            { value: "30", label: "30 dias" },
            { value: "90", label: "90 dias" },
          ]}
          value={periodo}
          onChange={setPeriodo}
        />
        <ChipScroller options={bairrosOpts} value={bairro} onChange={setBairro} />
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3">
        <Stat
          label="Nota média"
          value={agregado.notaMedia.toLocaleString("pt-BR", {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          })}
          hint="de 5,0"
          icon={<Star size={15} />}
          accent="brand"
        />
        <Stat
          label="Satisfação"
          value={`${agregado.pos}%`}
          trend={3}
          icon={<ThumbsUp size={15} />}
          accent="brand"
        />
        <Stat
          label="Avaliações"
          value={agregado.totalAval.toLocaleString("pt-BR")}
          hint={`últimos ${periodo} dias`}
          icon={<MessageSquareText size={15} />}
        />
        <Stat
          label="Demandas abertas"
          value={String(demandasAbertas)}
          hint="aguardando ação"
          icon={<TriangleAlert size={15} />}
        />
      </div>

      {/* Sentimento geral */}
      <Card className="p-4">
        <SectionTitle title="Avaliações por sentimento" />
        <SentimentDonut
          pos={agregado.pos}
          neu={agregado.neu}
          neg={agregado.neg}
        />
      </Card>

      {/* Tendência */}
      <Card className="p-4">
        <SectionTitle title="Evolução da satisfação" />
        <TrendArea data={tendencia} />
      </Card>

      {/* Por bairro */}
      <Card className="p-4">
        <SectionTitle title="Nota média por bairro" />
        <NeighborhoodBars data={barrasBairro} />
      </Card>

      {/* Avaliações recentes */}
      <div>
        <SectionTitle title="Avaliações recentes" />
        <div className="space-y-2.5">
          {recentes.map((a) => (
            <Card key={a.id} className="p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-ink">
                    {a.paciente}
                    <span className="font-normal text-muted">
                      {" "}
                      · {a.bairro}
                    </span>
                  </p>
                  <p className="text-[12.5px] text-ink/80 mt-1 leading-snug">
                    “{a.comentario}”
                  </p>
                </div>
                <span
                  className="shrink-0 rounded-lg px-2 py-1 text-[11px] font-semibold"
                  style={{
                    background: `${corPorSentimento(a.sentimento)}1A`,
                    color: corPorSentimento(a.sentimento),
                  }}
                >
                  {labelSentimento(a.sentimento)}
                </span>
              </div>
              <div className="flex items-center justify-between mt-2 text-[11px] text-muted">
                <span className="rounded-full bg-canvas px-2 py-0.5">
                  {a.categoria}
                </span>
                <span>{formatarData(a.data)}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
