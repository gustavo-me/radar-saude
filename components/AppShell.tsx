"use client";

import { useState } from "react";
import {
  CalendarDays,
  ClipboardList,
  FileText,
  Home,
  LayoutDashboard,
  MapPin,
  Trophy,
  User,
} from "lucide-react";
import { PhoneFrame } from "./PhoneFrame";
import { BottomNav, type NavItem } from "./BottomNav";
import { TopBar } from "./TopBar";
import { Login } from "./Login";

import Dashboard from "@/screens/gestor/Dashboard";
import Unidades from "@/screens/gestor/Unidades";
import DemandasGestor from "@/screens/gestor/Demandas";
import Ranking from "@/screens/gestor/Ranking";

import Inicio from "@/screens/cidadao/Inicio";
import Agendamentos from "@/screens/cidadao/Agendamentos";
import DemandasCidadao from "@/screens/cidadao/Demandas";
import Perfil from "@/screens/cidadao/Perfil";

import { cidadaoAtual } from "@/lib/mock";

export type Persona = "gestor" | "cidadao";

const gestorTabs: NavItem[] = [
  { key: "visao", label: "Visão Geral", icon: LayoutDashboard },
  { key: "unidades", label: "Unidades", icon: MapPin },
  { key: "demandas", label: "Demandas", icon: ClipboardList },
  { key: "ranking", label: "Ranking", icon: Trophy },
];

const cidadaoTabs: NavItem[] = [
  { key: "inicio", label: "Início", icon: Home },
  { key: "agendamentos", label: "Agenda", icon: CalendarDays },
  { key: "demandas", label: "Demandas", icon: FileText },
  { key: "perfil", label: "Perfil", icon: User },
];

const titulos: Record<string, { title: string; subtitle?: string }> = {
  "gestor/visao": { title: "Visão Geral", subtitle: "Rede municipal • Resende/RJ" },
  "gestor/unidades": { title: "Unidades de Saúde", subtitle: "Nota média por unidade" },
  "gestor/demandas": { title: "Demandas", subtitle: "Gestão de ocorrências" },
  "gestor/ranking": { title: "Ranking", subtitle: "Competição entre unidades" },
  "cidadao/inicio": { title: `Olá, ${cidadaoAtual.primeiroNome} 👋`, subtitle: "Bem-vinda de volta" },
  "cidadao/agendamentos": { title: "Meus Agendamentos", subtitle: "Consultas e exames" },
  "cidadao/demandas": { title: "Minhas Demandas", subtitle: "Acompanhe seus protocolos" },
  "cidadao/perfil": { title: "Avaliar & Perfil", subtitle: "Sua opinião melhora o SUS" },
};

export default function AppShell() {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [gestorTab, setGestorTab] = useState("visao");
  const [cidadaoTab, setCidadaoTab] = useState("inicio");

  if (!persona) {
    return (
      <PhoneFrame>
        <Login onSelect={setPersona} />
      </PhoneFrame>
    );
  }

  const isGestor = persona === "gestor";
  const tabs = isGestor ? gestorTabs : cidadaoTabs;
  const activeTab = isGestor ? gestorTab : cidadaoTab;
  const setTab = isGestor ? setGestorTab : setCidadaoTab;
  const head = titulos[`${persona}/${activeTab}`];

  function renderScreen() {
    if (isGestor) {
      if (gestorTab === "visao") return <Dashboard />;
      if (gestorTab === "unidades") return <Unidades />;
      if (gestorTab === "demandas") return <DemandasGestor />;
      if (gestorTab === "ranking") return <Ranking />;
    } else {
      if (cidadaoTab === "inicio") return <Inicio onNavigate={setCidadaoTab} />;
      if (cidadaoTab === "agendamentos") return <Agendamentos />;
      if (cidadaoTab === "demandas") return <DemandasCidadao />;
      if (cidadaoTab === "perfil") return <Perfil />;
    }
    return null;
  }

  return (
    <PhoneFrame>
      <TopBar
        title={head.title}
        subtitle={head.subtitle}
        onExit={() => setPersona(null)}
      />
      <main
        key={`${persona}-${activeTab}`}
        className="flex-1 overflow-y-auto no-scrollbar bg-canvas animate-fade-in"
      >
        {renderScreen()}
      </main>
      <BottomNav items={tabs} active={activeTab} onChange={setTab} />
    </PhoneFrame>
  );
}
