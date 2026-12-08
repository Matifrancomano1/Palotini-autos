import Link from "next/link";
import { INSTAGRAM, LOCALES, TEL, TEL2, waLink } from "@/lib/autos";

/** Piezas fijas del sitio: franja, encabezado, locales, pie y botón de WhatsApp. */

export function Header() {
  return (
    <>
      <div className="strip"><span>Necochea · Buenos Aires</span><span>0 km y usados · Multimarca</span></div>
      <header>
        <div className="wrap">
          <Link className="logo" href="/#inicio">
            <span className="badge">PALOTINI</span>
            <span><b>PALOTINI</b><small>AUTOS</small></span>
          </Link>
          <nav>
            <Link href="/#stock">Unidades</Link>
            <Link href="/#comprar">Financiación y usado</Link>
            <Link href="/#consulta">Consultar</Link>
            <Link href="/#locales">Locales</Link>
          </nav>
          <div className="hdr-note">Financiación y<br />permutas</div>
        </div>
      </header>
    </>
  );
}

export function Locales() {
  return (
    <section className="band" id="locales">
      <div className="wrap">
        <p className="eyebrow">Te esperamos en la agencia</p>
        <h2 className="disp title">Locales y<br /><span>horarios.</span></h2>
        <div className="locs">
          {LOCALES.map((l) => (
            <div className="loc" key={l.dir}>
              <b>{l.nombre}</b>
              <p>{l.dir}<br />Necochea, Buenos Aires</p>
              <a
                href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(l.dir + " Necochea, Buenos Aires")}
                target="_blank"
                rel="noopener"
              >
                Cómo llegar →
              </a>
            </div>
          ))}
        </div>
        <table style={{ marginTop: 20 }}>
          <tbody>
            <tr><td>Lunes a viernes</td><td>9:00 a 12:30 y 16:00 a 20:00</td></tr>
            <tr><td>Sábados</td><td>9:30 a 12:30</td></tr>
            <tr><td>Domingos</td><td>Cerrado</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© Palotini Autos · {LOCALES.map((l) => l.dir).join(" y ")} · Necochea</span>
        <span>
          <a href={INSTAGRAM} target="_blank" rel="noopener">Instagram @palotiniautos</a> · Tel. {TEL} · {TEL2}
        </span>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a className="fab" href={waLink("¡Hola Palotini Autos! Quiero hacer una consulta.")} target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">
      <svg viewBox="0 0 24 24">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2s-1 .3-3.4-.7a11.6 11.6 0 0 1-4.6-4.1c-.4-.6-1-1.6-1-2.6s.5-1.6.8-1.9.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6a8.5 8.5 0 0 0 1.6 2 7.7 7.7 0 0 0 2.3 1.4c.3.1.5.1.6-.1l.8-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3s.1.7-.1 1.3z" />
      </svg>
    </a>
  );
}

export function FlechaAbajo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4v15m0 0-6-6m6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}
