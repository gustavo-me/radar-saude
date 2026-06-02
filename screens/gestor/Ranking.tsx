"use client";

import { Award, Minus, Sparkles, TrendingDown, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ranking, unidadeById } from "@/lib/mock";

function Delta({ atual, anterior }: { atual: number; anterior: number }) {
  const diff = anterior - atual; // positivo = subiu
  if (diff === 0)
    return (
      <span className="flex items-center gap-0.5 text-[11px] text-muted font-semibold">
        <Minus size={12} /> 0
      </span>
    );
  if (diff > 0)
    return (
      <span className="flex items-center gap-0.5 text-[11px] text-pos font-semibold">
        <TrendingUp size={12} /> {diff}
      </span>
    );
  return (
    <span className="flex items-center gap-0.5 text-[11px] text-neg font-semibold">
      <TrendingDown size={12} /> {Math.abs(diff)}
    </span>
  );
}

const podiumOrder = [1, 0, 2]; // 2º, 1º, 3º
const podiumStyle = [
  { h: "h-20", ring: "ring-amber-300", medal: "🥇", grad: "from-amber-400 to-amber-500" },
  { h: "h-16", ring: "ring-slate-300", medal: "🥈", grad: "from-slate-300 to-slate-400" },
  { h: "h-12", ring: "ring-orange-300", medal: "🥉", grad: "from-orange-300 to-orange-400" },
];

export default function Ranking() {
  const top3 = ranking.slice(0, 3);
  const resto = ranking.slice(3);
  const destaque = ranking.find((r) => r.badges.includes("Maior evolução"));
  const destaqueU = destaque && unidadeById(destaque.unidadeId);

  return (
    <div className="px-4 py-4 space-y-4 pb-6">
      {/* Banner do ciclo */}
      <div className="rounded-2xl bg-gradient-to-br from-navy to-navy-700 text-white p-4 shadow-card">
        <div className="flex items-center gap-2">
          <Award size={18} className="text-amber-300" />
          <p className="text-[13px] font-semibold">Ciclo de Junho/2026</p>
        </div>
        <p className="text-[12px] text-white/70 mt-1">
          Pontuação por satisfação, resolução de demandas e tempo de resposta.
          Faltam 12 dias para o encerramento.
        </p>
      </div>

      {/* Pódio */}
      <Card className="p-4 pt-5">
        <div className="flex items-end justify-center gap-3">
          {podiumOrder.map((idx, i) => {
            const item = top3[idx];
            const u = unidadeById(item.unidadeId);
            const st = podiumStyle[idx];
            return (
              <div key={item.unidadeId} className="flex flex-col items-center w-[30%]">
                <div className="text-2xl leading-none mb-1">{st.medal}</div>
                <p className="text-[11px] font-semibold text-ink text-center leading-tight line-clamp-2 h-[28px]">
                  {u?.bairro}
                </p>
                <p className="text-[11px] text-muted mb-1.5">{item.pontos} pts</p>
                <div
                  className={`w-full ${st.h} rounded-t-xl bg-gradient-to-b ${st.grad} grid place-items-start justify-center pt-1.5`}
                >
                  <span className="text-white font-bold text-[15px]">
                    {item.posicao}º
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Destaque do mês */}
      {destaqueU && (
        <Card className="p-4 flex items-center gap-3 border-brand-50 bg-brand-50/40">
          <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand text-white shrink-0">
            <Sparkles size={20} />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold text-brand-700">
              Destaque do mês
            </p>
            <p className="text-[14px] font-bold text-ink leading-tight">
              {destaqueU.nome}
            </p>
            <p className="text-[12px] text-muted">
              Maior evolução: subiu {destaque!.posicaoAnterior - destaque!.posicao}{" "}
              posições no ranking.
            </p>
          </div>
        </Card>
      )}

      {/* Lista completa */}
      <div>
        <p className="text-[15px] font-semibold text-ink mb-2.5 px-0.5">
          Classificação geral
        </p>
        <Card className="divide-y divide-line overflow-hidden">
          {resto.map((item) => {
            const u = unidadeById(item.unidadeId);
            return (
              <div key={item.unidadeId} className="flex items-center gap-3 p-3.5">
                <span className="w-6 text-center text-[14px] font-bold text-muted shrink-0">
                  {item.posicao}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[13.5px] font-semibold text-ink truncate">
                    {u?.nome}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                    {item.badges.length > 0 ? (
                      item.badges
                        .slice(0, 2)
                        .map((b) => (
                          <Badge
                            key={b}
                            tone={
                              b === "Precisa de atenção" ? "danger" : "neutral"
                            }
                          >
                            {b}
                          </Badge>
                        ))
                    ) : (
                      <span className="text-[11.5px] text-muted">
                        {u?.bairro}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[14px] font-bold text-ink leading-none">
                    {item.pontos}
                  </p>
                  <div className="flex justify-end mt-1">
                    <Delta
                      atual={item.posicao}
                      anterior={item.posicaoAnterior}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
}
