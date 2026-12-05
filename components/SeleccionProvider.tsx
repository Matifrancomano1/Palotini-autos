"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { AUTOS } from "@/lib/autos";

type Ctx = {
  /** Slug del auto elegido en el formulario */
  seleccion: string;
  setSeleccion: (slug: string) => void;
  /** Slug del auto abierto en la ficha (modal), o null */
  abierto: string | null;
  abrir: (slug: string) => void;
  cerrar: () => void;
  /** "Me interesa": lo elige en el formulario y baja al paso 3 */
  elegir: (slug: string) => void;
};

const SeleccionContext = createContext<Ctx | null>(null);

export const useSeleccion = () => {
  const c = useContext(SeleccionContext);
  if (!c) throw new Error("useSeleccion tiene que usarse dentro de <SeleccionProvider>");
  return c;
};

const existe = (s: string) => AUTOS.some((a) => a.slug === s);

export default function SeleccionProvider({ children }: { children: ReactNode }) {
  const [seleccion, setSeleccion] = useState("");
  const [abierto, setAbierto] = useState<string | null>(null);

  const abrir = useCallback((slug: string) => {
    if (!existe(slug)) return;
    setAbierto(slug);
    history.replaceState(null, "", "#" + slug);
  }, []);

  const cerrar = useCallback(() => {
    setAbierto(null);
    if (existe(location.hash.slice(1))) history.replaceState(null, "", "#stock");
  }, []);

  const elegir = useCallback(
    (slug: string) => {
      setSeleccion(slug);
      cerrar();
      setTimeout(() => {
        document.getElementById("consulta")?.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => document.getElementById("fname")?.focus({ preventScroll: true }), 700);
      }, 60);
    },
    [cerrar]
  );

  // Links directos: /#ford-ranger-raptor-2025 abre la ficha; /?auto=slug#consulta lo preselecciona.
  useEffect(() => {
    const fromHash = () => {
      const s = location.hash.slice(1);
      if (existe(s)) setAbierto(s);
    };
    const q = new URLSearchParams(location.search).get("auto");
    if (q && existe(q)) setSeleccion(q);
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <SeleccionContext.Provider value={{ seleccion, setSeleccion, abierto, abrir, cerrar, elegir }}>
      {children}
    </SeleccionContext.Provider>
  );
}
