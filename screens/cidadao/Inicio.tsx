"use client";

import {
  CalendarDays,
  ChevronRight,
  Clock,
  FileText,
  MapPin,
  Star,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusPill } from "@/components/ui/StatusPill";
import {
  agendamentos,
  demandasCidadao,
  unidadeById,
} from "@/lib/mock";
import { diaSemanaCurto, formatarData } from "@/lib/format";

export default function Inicio({
  onNavigate,
}: {
  onNavigate: (tab: string) => void;
}) {
  const proximos = agendamentos
    .filter((a) => a.status === "Confirmado")
    .sort((a, b) => +new Date(a.data) - +new Date(b.data));
  const proximo = proximos[0];
  const unidadeProx = proximo && unidadeById(proximo.unidadeId);
  const dataProx = proximo ? new Date(proximo.data) : null;

  const abertas = demandasCidadao.filter((d) => d.status !== "Resolvida");

  return (
    <div className="px-4 py-4 space-y-4 pb-6">
      {/* Próximo agendamento — destaque */}
      {proximo && dataProx && (
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-br from-navy to-navy-700 text-white p-4">
            <div className="flex items-center gap-2 text-white/80 text-[12px] font-medium">
              <CalendarDays size={14} /> Próximo agendamento
            </div>
            <div className="flex items-center gap-4 mt-3">
              <div className="text-center shrink-0 rounded-2xl bg-white/10 px-3 py-2 border border-white/15">
                <p className="text-[11px] uppercase text-white/70 leading-none">
                  {diaSemanaCurto(proximo.data)}
                </p>
                <p className="text-2xl font-bold leading-tight">
                  {String(dataProx.getDate()).padStart(2, "0")}
                </p>
                <p className="text-[11px] text-white/70">
                  {dataProx.toLocaleDateString("pt-BR", { month: "short" })}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-[16px] font-bold leading-tight">
                  {proximo.especialidade}
                </p>
                <p className="text-[12.5px] text-white/80 mt-1 flex items-center gap-1">
                  <Clock size={13} />{" "}
                  {dataProx.toLocaleTimeString("pt-BR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  h • {proximo.profissional}
                </p>
                <p className="text-[12.5px] text-white/80 mt-0.5 flex items-center gap-1 truncate">
                  <MapPin size={13} /> {unidadeProx?.nome}
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={() => onNavigate("agendamentos")}
            className="w-full flex items-center justify-between px-4 py-3 text-[13px] font-medium text-navy"
          >
            Ver todos os agendamentos
            <ChevronRight size={18} />
          </button>
        </Card>
      )}

      {/* Atalhos */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => onNavigate("perfil")}
          className="rounded-2xl bg-surface border border-line shadow-card p-4 text-left active:scale-[0.99] transition-transform"
        >
          <span className="grid place-items-center w-10 h-10 rounded-xl bg-brand-50 text-brand-600 mb-2">
            <Star size={20} />
          </span>
          <p className="text-[13.5px] font-semibold text-ink">
            Avaliar atendimento
          </p>
          <p className="text-[11.5px] text-muted mt-0.5">
            Conte como foi sua consulta
          </p>
        </button>
        <button
          onClick={() => onNavigate("demandas")}
          className="rounded-2xl bg-surface border border-line shadow-card p-4 text-left active:scale-[0.99] transition-transform"
        >
          <span className="grid place-items-center w-10 h-10 rounded-xl bg-navy-50 text-navy mb-2">
            <FileText size={20} />
          </span>
          <p className="text-[13.5px] font-semibold text-ink">Minhas demandas</p>
          <p className="text-[11.5px] text-muted mt-0.5">
            {abertas.length} em andamento
          </p>
        </button>
      </div>

      {/* Resumo das demandas */}
      <div>
        <p className="text-[15px] font-semibold text-ink mb-2.5 px-0.5">
          Acompanhamento
        </p>
        <div className="space-y-2.5">
          {demandasCidadao.map((d) => (
            <Card
              key={d.id}
              onClick={() => onNavigate("demandas")}
              className="p-3.5 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[13px] font-semibold text-ink leading-snug pr-2">
                  {d.titulo}
                </p>
                <StatusPill status={d.status} />
              </div>
              <p className="text-[11.5px] text-muted mt-1.5">
                {d.protocolo} • aberta em {formatarData(d.abertaEm)}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
