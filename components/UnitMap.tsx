"use client";

import { useEffect } from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { corPorNota } from "@/lib/format";
import type { Unidade } from "@/lib/types";
import { CENTRO_RESENDE } from "@/lib/mock";

function pinIcon(nota: number, ativo: boolean) {
  const cor = corPorNota(nota);
  const size = ativo ? 38 : 32;
  return L.divIcon({
    className: "",
    html: `
      <div style="
        width:${size}px;height:${size}px;
        display:grid;place-items:center;
        border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);
        background:${cor};
        box-shadow:0 3px 10px rgba(11,46,79,${ativo ? 0.45 : 0.3});
        border:2.5px solid #fff;
      ">
        <span style="
          transform:rotate(45deg);
          color:#fff;font-size:${ativo ? 13 : 11}px;font-weight:700;
          font-family:Inter,sans-serif;
        ">${nota.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}</span>
      </div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
}

function Recenter({ unidade }: { unidade?: Unidade }) {
  const map = useMap();
  useEffect(() => {
    if (unidade) {
      map.flyTo([unidade.lat, unidade.lng], 15, { duration: 0.6 });
    }
  }, [unidade, map]);
  return null;
}

export default function UnitMap({
  unidades,
  selecionada,
  onSelect,
}: {
  unidades: Unidade[];
  selecionada?: Unidade;
  onSelect?: (u: Unidade) => void;
}) {
  return (
    <MapContainer
      center={CENTRO_RESENDE}
      zoom={13}
      scrollWheelZoom={false}
      zoomControl={false}
      style={{ height: "100%", width: "100%" }}
      attributionControl={true}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; OpenStreetMap, &copy; CARTO'
      />
      <Recenter unidade={selecionada} />
      {unidades.map((u) => (
        <Marker
          key={u.id}
          position={[u.lat, u.lng]}
          icon={pinIcon(u.nota, selecionada?.id === u.id)}
          eventHandlers={{ click: () => onSelect?.(u) }}
        >
          <Popup>
            <div style={{ minWidth: 150 }}>
              <strong style={{ color: "#0B2E4F", fontSize: 13 }}>
                {u.nome}
              </strong>
              <div style={{ color: "#5B6B7A", fontSize: 11, marginTop: 2 }}>
                {u.bairro}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontSize: 12,
                  fontWeight: 700,
                  color: corPorNota(u.nota),
                }}
              >
                ★ {u.nota.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}{" "}
                <span style={{ color: "#5B6B7A", fontWeight: 500 }}>
                  · {u.avaliacoes} avaliações
                </span>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
