"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { type Auto, fotosOrdenadas, img, msgFor, pad, similares, waLink } from "@/lib/autos";

type Props = {
  auto: Auto;
  /** Botón "Me interesa" */
  onWant: (slug: string) => void;
  /** En el modal, tocar un similar abre su ficha; en la página propia, navega a /autos/slug */
  onSimilar?: (slug: string) => void;
};

export default function FichaAuto({ auto: v, onWant, onSimilar }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [copiado, setCopiado] = useState<string | null>(null);
  const fotos = fotosOrdenadas(v);
  const total = fotos.length;

  const go = (n: number) => {
    const t = track.current;
    if (!t) return;
    const k = Math.max(0, Math.min(total - 1, n));
    t.scrollTo({ left: k * t.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const t = track.current;
    if (t) setI(Math.round(t.scrollLeft / t.clientWidth));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const compartir = async () => {
    const url = location.origin + "/autos/" + v.slug;
    try {
      await navigator.clipboard.writeText(url);
      setCopiado("¡Link copiado!");
    } catch {
      setCopiado(url);
    }
  };

  const rows: [string, string][] = [
    ["Año", v.anio], ["Kilómetros", v.km], ["Motor", v.motor], ["Combustible", v.comb],
    ["Transmisión", v.caja], ["Tracción", v.trac], ["Carrocería", v.carro], ["Color", v.color], ["Condición", v.cond],
  ];

  return (
    <>
      <div className="dx">
        <div className="gal">
          <div className="stage">
            <div className="track" ref={track} onScroll={onScroll}>
              {fotos.map((f, n) => (
                <figure key={f.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="bg" src={img(f.src)} alt="" aria-hidden="true" loading={Math.abs(n - i) > 2 ? "lazy" : "eager"} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="fg" src={img(f.src)} alt={`${v.titulo} – ${f.cap}`} loading={Math.abs(n - i) > 2 ? "lazy" : "eager"} />
                </figure>
              ))}
            </div>
            <button className="nv p" onClick={() => go(i - 1)} aria-label="Foto anterior">‹</button>
            <button className="nv n" onClick={() => go(i + 1)} aria-label="Foto siguiente">›</button>
            <span className="cnt">{pad(i + 1)} / {pad(total)}</span>
          </div>
          <div className="thumbs">
            {fotos.map((f, n) => (
              <button key={f.src} onClick={() => go(n)} aria-label={`Foto ${n + 1}`} aria-current={n === i}>
                {v.thumbs ? (
                  <span
                    className="tsp"
                    style={{
                      backgroundImage: `url('${img(v.thumbs)}')`,
                      backgroundPosition: `${total > 1 ? (v.fotos.findIndex((foto) => foto.src === f.src) * 100) / (total - 1) : 0}% 0`,
                      backgroundSize: `${total * 100}% 100%`,
                    }}
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img(f.th ?? f.src)} alt="" loading="lazy" decoding="async" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="info">
          <div className="brand">{v.marca} · {v.cond}</div>
          <h2>{v.titulo}</h2>
          <div className="chips"><span>{v.anio}</span><span>{v.km}</span><span>{v.caja}</span></div>
          <p className="pri" style={{ marginTop: 16 }}>
            {v.precio ?? "Precio a consultar"} · Hay financiación · Tomamos tu usado
          </p>
          <div className="dcta">
            <button className="btn y" onClick={() => onWant(v.slug)}>Me interesa este auto →</button>
            <a className="btn dark" href={waLink(msgFor(v))} target="_blank" rel="noopener">Consultar por WhatsApp</a>
          </div>
          <table className="specs"><tbody>
            {rows.map(([k, val]) => <tr key={k}><td>{k}</td><td>{val}</td></tr>)}
          </tbody></table>
          <h3>Equipamiento</h3>
          <ul className="equip">{v.equip.map((e) => <li key={e}>{e}</li>)}</ul>
          <p style={{ fontSize: 15, color: "#444" }}>{v.desc}</p>
          <button className="share" onClick={compartir}>{copiado ?? "Copiar link de este auto"}</button>
          <h3 style={{ marginTop: 18 }}>También te puede interesar</h3>
          <div className="sim">
            {similares(v).map((x) =>
              onSimilar ? (
                <button key={x.slug} onClick={() => onSimilar(x.slug)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(x.card)} alt="" loading="lazy" /><span>{x.titulo}</span>
                </button>
              ) : (
                <Link key={x.slug} href={`/autos/${x.slug}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(x.card)} alt="" loading="lazy" /><span>{x.titulo}</span>
                </Link>
              )
            )}
          </div>
        </div>
      </div>
      <div className="mbar">
        <button className="btn y" onClick={() => onWant(v.slug)}>Me interesa</button>
        <a className="btn dark" href={waLink(msgFor(v))} target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </>
  );
}
