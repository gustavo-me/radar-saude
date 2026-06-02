"use client";

import { useState } from "react";
import { CheckCircle2, CreditCard, IdCard, Star, User } from "lucide-react";
import { Card, SectionTitle } from "@/components/ui/Card";
import { cidadaoAtual, unidades } from "@/lib/mock";
import { cn } from "@/lib/cn";
import type { CategoriaAvaliacao } from "@/lib/types";

const categorias: CategoriaAvaliacao[] = [
  "Atendimento",
  "Tempo de espera",
  "Limpeza",
  "Infraestrutura",
  "Medicação",
];

export default function Perfil() {
  const [nota, setNota] = useState(0);
  const [cat, setCat] = useState<CategoriaAvaliacao | null>(null);
  const [comentario, setComentario] = useState("");
  const [enviado, setEnviado] = useState(false);

  const ultimaConsulta = unidades[2]; // Campos Elíseos (bairro do cidadão mock)

  function enviar() {
    setEnviado(true);
  }

  return (
    <div className="px-4 py-4 space-y-4 pb-6">
      {/* Cartão do perfil */}
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center w-14 h-14 rounded-2xl bg-navy text-white text-lg font-bold">
            {cidadaoAtual.primeiroNome[0]}
          </span>
          <div className="min-w-0">
            <p className="text-[16px] font-bold text-ink leading-tight">
              {cidadaoAtual.nome}
            </p>
            <p className="text-[12px] text-muted">{cidadaoAtual.bairro}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4">
          <div className="rounded-xl bg-canvas p-3">
            <p className="flex items-center gap-1 text-[10.5px] text-muted">
              <IdCard size={12} /> CPF
            </p>
            <p className="text-[13px] font-semibold text-ink mt-0.5">
              {cidadaoAtual.cpf}
            </p>
          </div>
          <div className="rounded-xl bg-canvas p-3">
            <p className="flex items-center gap-1 text-[10.5px] text-muted">
              <CreditCard size={12} /> Cartão SUS
            </p>
            <p className="text-[13px] font-semibold text-ink mt-0.5">
              {cidadaoAtual.cartaoSus}
            </p>
          </div>
        </div>
      </Card>

      {/* Avaliar atendimento */}
      <div>
        <SectionTitle title="Avaliar atendimento" />
        <Card className="p-4">
          {enviado ? (
            <div className="flex flex-col items-center text-center py-6 animate-fade-in">
              <CheckCircle2 size={44} className="text-brand" />
              <p className="text-[15px] font-bold text-ink mt-3">
                Avaliação enviada!
              </p>
              <p className="text-[12.5px] text-muted mt-1 max-w-[240px]">
                Obrigado por contribuir com a melhoria do atendimento na rede de
                saúde de Resende.
              </p>
              <button
                onClick={() => {
                  setEnviado(false);
                  setNota(0);
                  setCat(null);
                  setComentario("");
                }}
                className="mt-4 text-[13px] font-semibold text-navy"
              >
                Avaliar outro atendimento
              </button>
            </div>
          ) : (
            <>
              <p className="text-[12.5px] text-muted">
                Última consulta •{" "}
                <span className="font-medium text-ink">
                  {ultimaConsulta.nome}
                </span>
              </p>

              <div className="flex justify-center gap-1.5 my-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <button key={i} onClick={() => setNota(i)} className="p-1">
                    <Star
                      size={34}
                      strokeWidth={1.8}
                      className={cn(
                        "transition-colors",
                        nota >= i ? "text-amber-400" : "text-line",
                      )}
                      fill={nota >= i ? "#FBBF24" : "none"}
                    />
                  </button>
                ))}
              </div>

              <p className="text-[12.5px] font-medium text-ink mb-2">
                O que você quer destacar?
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {categorias.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-[12px] font-medium border transition-colors",
                      cat === c
                        ? "bg-navy text-white border-navy"
                        : "bg-surface text-muted border-line",
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <textarea
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                placeholder="Conte com suas palavras como foi o atendimento (opcional)…"
                rows={3}
                className="w-full rounded-xl border border-line bg-canvas p-3 text-[13px] text-ink placeholder:text-muted/70 resize-none focus:outline-none focus:ring-2 focus:ring-navy/30"
              />

              <button
                onClick={enviar}
                disabled={nota === 0}
                className={cn(
                  "w-full mt-3 rounded-xl py-3 text-[14px] font-semibold transition-all",
                  nota === 0
                    ? "bg-line text-muted cursor-not-allowed"
                    : "bg-brand text-white active:scale-[0.99]",
                )}
              >
                Enviar avaliação
              </button>
            </>
          )}
        </Card>
      </div>

      <div className="space-y-1">
        {["Dados pessoais", "Notificações", "Privacidade", "Ajuda"].map(
          (item) => (
            <button
              key={item}
              className="w-full flex items-center gap-3 rounded-xl bg-surface border border-line px-4 py-3 text-[13.5px] text-ink"
            >
              <User size={16} className="text-muted" />
              {item}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
