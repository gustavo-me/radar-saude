export type Sentimento = "positivo" | "neutro" | "negativo";

export type CategoriaAvaliacao =
  | "Atendimento"
  | "Tempo de espera"
  | "Limpeza"
  | "Infraestrutura"
  | "Medicação";

export type StatusDemanda =
  | "Aberta"
  | "Em análise"
  | "Em andamento"
  | "Resolvida";

export type Prioridade = "Alta" | "Média" | "Baixa";

export interface Unidade {
  id: string;
  nome: string;
  bairro: string;
  endereco: string;
  lat: number;
  lng: number;
  nota: number; // 0-5
  avaliacoes: number;
  positivas: number; // %
  neutras: number; // %
  negativas: number; // %
  tendencia: number; // variação de nota no período (ex: +0.3)
  taxaResolucao: number; // % de demandas resolvidas
  tempoResposta: number; // horas médias para 1ª resposta
}

export interface Avaliacao {
  id: string;
  unidadeId: string;
  bairro: string;
  paciente: string;
  nota: number;
  sentimento: Sentimento;
  categoria: CategoriaAvaliacao;
  comentario: string;
  data: string; // ISO
}

export interface EventoTimeline {
  status: StatusDemanda;
  data: string; // ISO
  descricao: string;
}

export interface Demanda {
  id: string;
  protocolo: string;
  titulo: string;
  descricao: string;
  unidadeId: string;
  bairro: string;
  categoria: CategoriaAvaliacao;
  status: StatusDemanda;
  prioridade: Prioridade;
  abertaEm: string; // ISO
  cidadao: string;
  timeline: EventoTimeline[];
}

export type StatusAgendamento = "Confirmado" | "Realizado" | "Cancelado";

export interface Agendamento {
  id: string;
  especialidade: string;
  unidadeId: string;
  profissional: string;
  data: string; // ISO (com hora)
  status: StatusAgendamento;
}

export interface RankingItem {
  unidadeId: string;
  pontos: number;
  posicao: number;
  posicaoAnterior: number;
  badges: string[];
}

export interface PontoTendencia {
  mes: string;
  satisfacao: number; // %
  nota: number; // 0-5
}
