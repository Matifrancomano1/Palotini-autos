"use client";

import { useEffect, useState } from "react";

const PASOS = [
  { href: "#stock", n: 1, t: "Elegí tu auto" },
  { href: "#comprar", n: 2, t: "Financiación y usado" },
  { href: "#consulta", n: 3, t: "Dejá tu consulta" },
];

/** Barra fija de pasos 1-2-3 que marca en qué sección estás. */
export default function Journey() {
  const [on, setOn] = useState(-1);

  useEffect(() => {
    const mark = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let k = -1;
      PASOS.forEach((p, i) => {
        const el = document.querySelector<HTMLElement>(p.href);
        if (el && el.offsetTop <= y) k = i;
      });
      const loc = document.getElementById("locales");
      if (loc && y > loc.offsetTop) k = -1;
      setOn(k);
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    return () => window.removeEventListener("scroll", mark);
  }, []);

  return (
    <nav className="journey" aria-label="Pasos">
      <div className="wrap">
        {PASOS.map((p, i) => (
          <a key={p.href} href={p.href} className={i === on ? "on" : undefined}>
            <em>{p.n}</em><span>{p.t}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
