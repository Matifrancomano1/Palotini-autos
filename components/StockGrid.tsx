"use client";

import { useRef, useState } from "react";
import { AUTOS, fotosOrdenadas, img } from "@/lib/autos";
import { useSeleccion } from "./SeleccionProvider";

const CATEGORIAS = [
  { id: "todas", nombre: "Todos" },
  { id: "autos", nombre: "Autos" },
  { id: "suvs", nombre: "SUVs" },
  { id: "camionetas", nombre: "Camionetas" },
  { id: "motos", nombre: "Motos" },
  { id: "pickup", nombre: "Pick Up" },
] as const;

type CategoriaId = (typeof CATEGORIAS)[number]["id"];

const categoriaDe = (v: (typeof AUTOS)[number]): Exclude<CategoriaId, "todas"> => {
  if (v.cat === "suv") return "suvs";
  if (v.cat === "pickup") return "pickup";
  if (v.cat === "moto") return "motos";
  if (v.cat === "utilitario" || v.cat === "motorhome") return "camionetas";
  return "autos";
};

const priorizar0Km = (vehiculos: (typeof AUTOS)[number][]) =>
  [...vehiculos].sort((a, b) => Number(b.cond === "0 km") - Number(a.cond === "0 km"));

export default function StockGrid() {
  const { abrir } = useSeleccion();
  const precargados = useRef(new Set<string>());
  const [categoriaActiva, setCategoriaActiva] = useState<CategoriaId>("todas");
  const unidades0Km = AUTOS.filter((v) => v.cond === "0 km");

  // Al pasar el mouse por una tarjeta, precarga las 3 primeras fotos de la ficha.
  const precargar = (slug: string) => {
    if (precargados.current.has(slug)) return;
    precargados.current.add(slug);
    const auto = AUTOS.find((a) => a.slug === slug);
    if (!auto) return;
    fotosOrdenadas(auto).slice(0, 3).forEach((f) => { new Image().src = img(f.src); });
  };

  const categoriasVisibles = CATEGORIAS.filter(
    (categoria) =>
      categoria.id === "todas" ||
      AUTOS.some((v) => categoriaDe(v) === categoria.id)
  );

  const renderCard = (v: (typeof AUTOS)[number], i: number) => (
    <button
      key={v.slug}
      className="card"
      onClick={() => abrir(v.slug)}
      onPointerEnter={() => precargar(v.slug)}
      aria-label={`Ver ficha de ${v.titulo}`}
    >
      <div className={v.portada ? "ph full-image" : "ph"}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img(v.card)}
          alt={v.titulo}
          loading={i < 3 ? "eager" : "lazy"}
          fetchPriority={i < 3 ? "high" : undefined}
          decoding="async"
        />
        {v.cond === "0 km" && <span className="zero">0 KM</span>}
        {v.destacado && <span className="featured">{v.destacado}</span>}
      </div>
      <div className="cb">
        <div className="brand">{v.marca}</div>
        <h3>{v.titulo.replace(v.marca + " ", "")}</h3>
        <div className="chips"><span>{v.anio}</span><span>{v.km}</span><span>{v.trac}</span><span>{v.comb}</span></div>
        <div className="see"><span>Ver fotos del vehículo y ficha técnica</span><span aria-hidden="true">→</span></div>
      </div>
    </button>
  );

  return (
    <div id="grid">
      <div className="stock-filters" aria-label="Filtrar vehículos por categoría">
        {categoriasVisibles.map((categoria) => (
          <button
            key={categoria.id}
            type="button"
            className={categoriaActiva === categoria.id ? "active" : ""}
            aria-pressed={categoriaActiva === categoria.id}
            onClick={() => setCategoriaActiva(categoria.id)}
          >
            {categoria.nombre}
            {categoria.id !== "todas" && (
              <span>
                {AUTOS.filter((v) => categoriaDe(v) === categoria.id).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {categoriaActiva === "todas" ? (
        <>
          {unidades0Km.length > 0 && (
            <section className="stock-category stock-zero" aria-labelledby="categoria-0km">
              <div className="stock-category-head">
                <div>
                  <p className="stock-kicker">Nuevos · Sin uso</p>
                  <h3 id="categoria-0km">0 km</h3>
                </div>
                <span>{unidades0Km.length} {unidades0Km.length === 1 ? "unidad" : "unidades"}</span>
              </div>
              <div className="grid">
                {unidades0Km.map((v, i) => renderCard(v, i))}
              </div>
            </section>
          )}

          {CATEGORIAS.filter((categoria) => categoria.id !== "todas").map((categoria) => {
            const vehiculos = AUTOS.filter((v) => v.cond !== "0 km" && categoriaDe(v) === categoria.id);
            if (!vehiculos.length) return null;
            return (
              <section className="stock-category" key={categoria.id} aria-labelledby={`categoria-${categoria.id}`}>
                <div className="stock-category-head">
                  <h3 id={`categoria-${categoria.id}`}>{categoria.nombre}</h3>
                  <span>{vehiculos.length} {vehiculos.length === 1 ? "unidad" : "unidades"}</span>
                </div>
                <div className="grid">
                  {vehiculos.map((v, i) => renderCard(v, i))}
                </div>
              </section>
            );
          })}
        </>
      ) : (
        <div className="grid">
          {priorizar0Km(AUTOS.filter((v) => categoriaDe(v) === categoriaActiva)).map((v, i) => renderCard(v, i))}
        </div>
      )}
    </div>
  );
}
