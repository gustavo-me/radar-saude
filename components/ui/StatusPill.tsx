import { corStatus } from "@/lib/format";
import type { StatusAgendamento, StatusDemanda } from "@/lib/types";

export function StatusPill({ status }: { status: StatusDemanda }) {
  const c = corStatus(status);
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
      style={{ backgroundColor: c.bg, color: c.text }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: c.dot }}
      />
      {status}
    </span>
  );
}

const agStyles: Record<StatusAgendamento, { bg: string; text: string }> = {
  Confirmado: { bg: "#E7F6EE", text: "#15803D" },
  Realizado: { bg: "#EAF1F7", text: "#163E63" },
  Cancelado: { bg: "#F3F4F6", text: "#6B7280" },
};

export function AgendamentoPill({ status }: { status: StatusAgendamento }) {
  const c = agStyles[status];
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold"
      style={{ backgroundColor: c.bg, color: c.text }}
    >
      {status}
    </span>
  );
}
