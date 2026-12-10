import ConsultaForm from "@/components/ConsultaForm";
import FichaDialog from "@/components/FichaDialog";
import Journey from "@/components/Journey";
import { FlechaAbajo, Footer, Header, Locales, WhatsAppFab } from "@/components/Layout";
import SeleccionProvider from "@/components/SeleccionProvider";
import StockGrid from "@/components/StockGrid";
import { waLink } from "@/lib/autos";

export default function Home() {
  return (
    <SeleccionProvider>
      <Header />

      <section className="hero" id="inicio">
        <div className="hero-cars" aria-label="Peugeot 208 y Ford Territory, ambos en vista 3/4">
          <figure className="hero-car hero-peugeot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/peugeot-208-0km-03.webp"
              alt="Peugeot 208 0 km de frente en vista 3/4"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>Peugeot 208 · 0 km</figcaption>
          </figure>
          <figure className="hero-car hero-territory">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/ford-territory-titanium-2026-12.webp"
              alt="Ford Territory Titanium 0 km de frente en vista 3/4"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>Ford Territory · 0 km</figcaption>
          </figure>
        </div>
        <div className="wrap">
          <div className="dot">Palotini Autos · Necochea</div>
          <h1 className="disp">Encontrá<br />tu próximo<br /><em>auto.</em></h1>
          <p>Unidades reales de nuestra agencia. Mirá los vehículos publicados y dejanos tus datos si alguno te interesa.</p>
          <div className="tags"><span>Vehículos reales</span><span>Consultas sin compromiso</span></div>
          <div className="ctas">
            <a className="btn y" href="#stock">Ver unidades disponibles ↓</a>
            <a className="btn out" href="#consulta">Dejar mis datos</a>
          </div>
        </div>
      </section>

      <main>
        <Journey />

        {/* PASO 1 */}
        <section className="band" id="stock">
          <div className="wrap">
            <p className="eyebrow">Paso 1 de 3 · Elegí tu auto</p>
            <h2 className="disp title">Unidades<br /><span>disponibles.</span></h2>
            <p className="lead">Fotos reales de unidades exclusivas de nuestra agencia. Tocá un auto para ver las fotos del vehículo y su ficha técnica.</p>
            <a className="down" href="#grid" aria-label="Bajar a ver las unidades disponibles">
              <span>Ver las unidades</span><FlechaAbajo />
            </a>
            <StockGrid />
            <div className="note">
              <i>i</i>
              <span>Las publicaciones no garantizan stock actual. Consultanos por el vehículo que te interesa y confirmamos disponibilidad, precio y características.</span>
            </div>
            <a className="next" href="#comprar">
              <span><small>Siguiente · Paso 2</small>¿Cómo lo pagás? Financiación y usado</span><FlechaAbajo />
            </a>
          </div>
        </section>

        {/* PASO 2 */}
        <section className="band" id="comprar" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <p className="eyebrow">Paso 2 de 3 · Financiación y usado</p>
            <h2 className="disp title">Comprá con<br /><span>tranquilidad.</span></h2>
            <div className="why">
              <div><b>Financiación</b><p>Hay financiación para tu próximo auto. Te armamos las opciones en persona, a tu medida.</p></div>
              <div><b>Tomamos tu usado</b><p>Entregá tu auto como parte de pago y pagá la diferencia.</p></div>
              <div><b>Multimarca</b><p>0 km y usados de todas las marcas, en nuestros locales de Necochea.</p></div>
              <div><b>Lo ves en persona</b><p>Coordinamos tu visita para que veas y pruebes el auto en el salón.</p></div>
            </div>
            <div className="trade" id="usado">
              <div>
                <p className="eyebrow" style={{ color: "#141414" }}>¿Tenés un auto para entregar?</p>
                <h2 className="disp title">Cotizá tu<br /><span>auto usado.</span></h2>
              </div>
              <div>
                <ul>
                  <li>Mandanos marca, modelo, año y km.</li>
                  <li>Sumá 4 fotos: frente, costado, interior y tablero.</li>
                  <li>Te pasamos la cotización y lo usás como parte de pago.</li>
                </ul>
                <a
                  className="btn dark"
                  href={waLink("¡Hola Palotini Autos! Quiero cotizar mi usado para entregarlo como parte de pago. Les paso marca, modelo, año, km y fotos.")}
                  target="_blank"
                  rel="noopener"
                  style={{ marginTop: 20 }}
                >
                  Cotizar por WhatsApp →
                </a>
              </div>
            </div>
            <a className="next" href="#consulta">
              <span><small>Siguiente · Paso 3</small>Dejá tu consulta por el auto que te gustó</span><FlechaAbajo />
            </a>
          </div>
        </section>

        {/* PASO 3 */}
        <section className="band dark" id="consulta">
          <ConsultaForm />
        </section>

        <Locales />
      </main>

      <Footer />
      <WhatsAppFab />
      <FichaDialog />
    </SeleccionProvider>
  );
}
