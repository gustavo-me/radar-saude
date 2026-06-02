"use client";

import { Activity, ChevronRight, ShieldCheck, User } from "lucide-react";
import type { Persona } from "./AppShell";

export function Login({ onSelect }: { onSelect: (p: Persona) => void }) {
  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-navy to-navy-700 text-white px-6">
      <div className="flex-1 flex flex-col justify-center">
        <div className="flex items-center gap-2.5 mb-1">
          <span className="grid place-items-center w-11 h-11 rounded-2xl bg-brand shadow-lg">
            <Activity size={24} strokeWidth={2.5} />
          </span>
          <div>
            <h1 className="text-2xl font-bold leading-none tracking-tight">
              Radar da Saúde
            </h1>
          </div>
        </div>
        <p className="text-white/70 text-[13.5px] mt-3 leading-relaxed max-w-[280px]">
          Qualidade do atendimento nas unidades de saúde de Resende, em tempo
          real. Selecione como deseja entrar.
        </p>

        <div className="mt-8 space-y-3">
          <button
            onClick={() => onSelect("gestor")}
            className="w-full flex items-center gap-3.5 rounded-2xl bg-white text-ink p-4 text-left shadow-float active:scale-[0.99] transition-transform"
          >
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-navy-50 text-navy">
              <ShieldCheck size={22} />
            </span>
            <span className="flex-1">
              <span className="block font-semibold text-[15px]">
                Sou Gestor
              </span>
              <span className="block text-[12px] text-muted">
                Secretaria de Saúde / coordenação
              </span>
            </span>
            <ChevronRight size={20} className="text-muted" />
          </button>

          <button
            onClick={() => onSelect("cidadao")}
            className="w-full flex items-center gap-3.5 rounded-2xl bg-white/10 border border-white/15 text-white p-4 text-left backdrop-blur active:scale-[0.99] transition-transform"
          >
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand/20 text-brand">
              <User size={22} />
            </span>
            <span className="flex-1">
              <span className="block font-semibold text-[15px]">
                Sou Cidadão
              </span>
              <span className="block text-[12px] text-white/60">
                Acompanhe demandas e agendamentos
              </span>
            </span>
            <ChevronRight size={20} className="text-white/50" />
          </button>
        </div>
      </div>

      <p className="text-center text-[11px] text-white/40 pb-6">
        MVP de demonstração • dados fictícios • Prefeitura de Resende/RJ
      </p>
    </div>
  );
}
