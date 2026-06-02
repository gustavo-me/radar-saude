import type { Sentimento, StatusDemanda } from "./types";

// Cores semânticas por nota (0-5)
export function corPorNota(nota: number): string {
  if (nota >= 4.4) return "#16A34A"; // verde
  if (nota >= 3.8) return "#F59E0B"; // amarelo
  return "#EF4444"; // vermelho
}

export function corPorSentimento(s: Sentimento): string {
  if (s === "positivo") return "#16A34A";
  if (s === "neutro") return "#F59E0B";
  return "#EF4444";
}

export function labelSentimento(s: Sentimento): string {
  if (s === "positivo") return "Positiva";
  if (s === "neutro") return "Neutra";
  return "Negativa";
}

const statusCores: Record<StatusDemanda, { bg: string; text: string; dot: string }> = {
  Aberta: { bg: "#FEF2F2", text: "#B91C1C", dot: "#EF4444" },
  "Em análise": { bg: "#FFF7ED", text: "#C2410C", dot: "#F97316" },
  "Em andamento": { bg: "#FEFCE8", text: "#A16207", dot: "#EAB308" },
  Resolvida: { bg: "#ECFDF5", text: "#15803D", dot: "#16A34A" },
};

export function corStatus(status: StatusDemanda) {
  return statusCores[status];
}

const MESES = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

export function formatarData(iso: string): string {
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2, "0")} ${MESES[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatarDataHora(iso: string): string {
  const d = new Date(iso);
  const hora = `${String(d.getHours()).padStart(2, "0")}h${String(
    d.getMinutes(),
  ).padStart(2, "0")}`;
  return `${formatarData(iso)} • ${hora}`;
}

export function diaSemanaCurto(iso: string): string {
  const dias = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  return dias[new Date(iso).getDay()];
}
