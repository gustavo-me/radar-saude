import { Check } from "lucide-react";
import type { EventoTimeline, StatusDemanda } from "@/lib/types";
import { formatarDataHora } from "@/lib/format";
import { cn } from "@/lib/cn";

const ORDEM: StatusDemanda[] = [
  "Aberta",
  "Em análise",
  "Em andamento",
  "Resolvida",
];

export function Stepper({
  timeline,
  statusAtual,
}: {
  timeline: EventoTimeline[];
  statusAtual: StatusDemanda;
}) {
  const idxAtual = ORDEM.indexOf(statusAtual);

  return (
    <ol className="relative">
      {ORDEM.map((status, i) => {
        const evento = timeline.find((e) => e.status === status);
        const concluido = i < idxAtual;
        const atual = i === idxAtual;
        const futuro = i > idxAtual;
        const last = i === ORDEM.length - 1;

        return (
          <li key={status} className="flex gap-3 pb-4 last:pb-0">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "grid place-items-center w-6 h-6 rounded-full text-[11px] font-bold shrink-0 border-2",
                  concluido && "bg-brand border-brand text-white",
                  atual && "bg-navy border-navy text-white",
                  futuro && "bg-surface border-line text-muted",
                )}
              >
                {concluido ? <Check size={13} strokeWidth={3} /> : i + 1}
              </span>
              {!last && (
                <span
                  className={cn(
                    "w-0.5 flex-1 mt-1",
                    i < idxAtual ? "bg-brand" : "bg-line",
                  )}
                />
              )}
            </div>
            <div className={cn("pb-1", futuro && "opacity-50")}>
              <p
                className={cn(
                  "text-[13px] font-semibold leading-tight",
                  atual ? "text-navy" : "text-ink",
                )}
              >
                {status}
              </p>
              {evento ? (
                <>
                  <p className="text-[12px] text-muted mt-0.5">
                    {evento.descricao}
                  </p>
                  <p className="text-[10.5px] text-muted/70 mt-0.5">
                    {formatarDataHora(evento.data)}
                  </p>
                </>
              ) : (
                <p className="text-[12px] text-muted/70 mt-0.5">Pendente</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
