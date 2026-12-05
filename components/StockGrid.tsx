"use client";

import { useRef } from "react";
import { AUTOS, img } from "@/lib/autos";
import { useSeleccion } from "./SeleccionProvider";

export default function StockGrid() {
  const { abrir } = useSeleccion();
  const precargados = useRef(new Set<string>());

  // Al pasar el mouse por una tarjeta, precarga las 3 primeras fotos de la ficha.
  const precargar = (slug: string) => {
    if (precargados.current.has(slug)) return;
    precargados.current.add(slug);
    AUTOS.find((a) => a.slug === slug)?.fotos.slice(0, 3).forEach((f) => { new Image().src = img(f.src); });
  };

  return (
    <div className="grid" id="grid">
      {AUTOS.map((v, i) => (
        <button
          key={v.slug}
          className="card"
          onClick={() => abrir(v.slug)}
          onPointerEnter={() => precargar(v.slug)}
          aria-label={`Ver ficha de ${v.titulo}`}
        >
          <div className="ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img(v.card)}
              alt={v.titulo}
              loading={i < 3 ? "eager" : "lazy"}
              fetchPriority={i < 3 ? "high" : undefined}
              decoding="async"
            />
            {v.cond === "0 km" && <span className="zero">0 KM</span>}
          </div>
          <div className="cb">
            <div className="brand">{v.marca}</div>
            <h3>{v.titulo.replace(v.marca + " ", "")}</h3>
            <div className="chips"><span>{v.anio}</span><span>{v.km}</span><span>{v.trac}</span><span>{v.comb}</span></div>
            <div className="see"><span>Ver fotos del vehículo y ficha técnica</span><span aria-hidden="true">→</span></div>
          </div>
        </button>
      ))}
    </div>
  );
}
