"use client";

import { useState } from "react";
import { Clock, MapPin, Stethoscope } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { AgendamentoPill } from "@/components/ui/StatusPill";
import { SegmentedControl } from "@/components/ui/Chip";
import { agendamentos, unidadeById } from "@/lib/mock";
import { diaSemanaCurto } from "@/lib/format";

type Aba = "proximos" | "anteriores";

export default function Agendamentos() {
  const [aba, setAba] = useState<Aba>("proximos");
  const hoje = new Date("2026-06-02");

  const lista = agendamentos
    .filter((a) =>
      aba === "proximos"
        ? new Date(a.data) >= hoje && a.status !== "Cancelado"
        : new Date(a.data) < hoje || a.status !== "Confirmado",
    )
    .sort((a, b) =>
      aba === "proximos"
        ? +new Date(a.data) - +new Date(b.data)
        : +new Date(b.data) - +new Date(a.data),
    );

  return (
    <div className="px-4 py-4 space-y-3 pb-6">
      <SegmentedControl<Aba>
        options={[
          { value: "proximos", label: "Próximos" },
          { value: "anteriores", label: "Anteriores" },
        ]}
        value={aba}
        onChange={setAba}
      />

      <div className="space-y-2.5">
        {lista.map((a) => {
          const u = unidadeById(a.unidadeId);
          const d = new Date(a.data);
          return (
            <Card key={a.id} className="p-3.5">
              <div className="flex gap-3.5">
                <div className="text-center shrink-0 rounded-xl bg-navy-50 text-navy px-2.5 py-2 w-[52px]">
                  <p className="text-[10px] uppercase leading-none">
                    {diaSemanaCurto(a.data)}
                  </p>
                  <p className="text-xl font-bold leading-tight">
                    {String(d.getDate()).padStart(2, "0")}
                  </p>
                  <p className="text-[10px]">
                    {d.toLocaleDateString("pt-BR", { month: "short" })}
                  </p>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-[14px] font-semibold text-ink">
                      <Stethoscope size={14} className="text-navy" />
                      {a.especialidade}
                    </p>
                    <AgendamentoPill status={a.status} />
                  </div>
                  <p className="text-[12px] text-muted mt-1.5 flex items-center gap-1">
                    <Clock size={12} />
                    {d.toLocaleTimeString("pt-BR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                    h • {a.profissional}
                  </p>
                  <p className="text-[12px] text-muted mt-0.5 flex items-center gap-1 truncate">
                    <MapPin size={12} /> {u?.nome} · {u?.bairro}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
        {lista.length === 0 && (
          <p className="text-center text-[13px] text-muted py-10">
            Nenhum agendamento {aba === "proximos" ? "futuro" : "anterior"}.
          </p>
        )}
      </div>
    </div>
  );
}
