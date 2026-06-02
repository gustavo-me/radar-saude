# Radar da Saúde — MVP visual

App mobile-first para prefeituras acompanharem a **qualidade do atendimento** nas
unidades de saúde. Avaliações dos pacientes (coletadas por fora do app, após a consulta)
geram métricas por **bairro, unidade e período**, alimentam a **gestão de demandas** e uma
camada de **gamificação** entre as unidades. Há dois perfis: **Gestor** e **Cidadão**.

> MVP **visual e semi-funcional** com **dados mock** (sem backend), pensado para
> apresentação a gestores. Cidade de referência: **Resende/RJ** (bairros e unidades reais).

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Recharts (gráficos)
- Leaflet + React-Leaflet + OpenStreetMap (mapa das unidades)
- lucide-react (ícones)

## Rodando localmente

```bash
npm install
npm run dev
# abra http://localhost:3000
```

## Deploy (Vercel)

Importe o repositório na Vercel — detecta Next.js automaticamente. Nenhuma variável
de ambiente é necessária (tudo é mock).

## Estrutura

- `app/` — layout, estilos globais e página única (`AppShell`)
- `components/` — shell, navegação, UI base (`ui/`) e gráficos (`charts/`)
- `screens/gestor/` e `screens/cidadao/` — telas por perfil
- `lib/` — tipos, dados mock e helpers de formatação

Dados mock e cenários ficam em `lib/mock.ts`.
