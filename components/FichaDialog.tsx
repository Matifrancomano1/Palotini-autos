"use client";

import { useEffect, useRef } from "react";
import { getAuto } from "@/lib/autos";
import FichaAuto from "./FichaAuto";
import { useSeleccion } from "./SeleccionProvider";

/** Modal con la ficha del auto abierto. */
export default function FichaDialog() {
  const { abierto, abrir, cerrar, elegir } = useSeleccion();
  const ref = useRef<HTMLDialogElement>(null);
  const auto = abierto ? getAuto(abierto) : undefined;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (auto && !d.open) d.showModal();
    if (!auto && d.open) d.close();
    if (auto) d.scrollTop = 0;
  }, [auto]);

  return (
    <dialog
      ref={ref}
      aria-label="Ficha del vehículo"
      onClose={cerrar}
      onClick={(e) => { if (e.target === ref.current) cerrar(); }}
    >
      <button className="x" onClick={cerrar} aria-label="Cerrar">×</button>
      {auto && <FichaAuto key={auto.slug} auto={auto} onWant={elegir} onSimilar={abrir} />}
    </dialog>
  );
}
