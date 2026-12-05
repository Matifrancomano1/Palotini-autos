"use client";

import { useState, type FormEvent } from "react";
import { AUTOS, getAuto, img, msgFor, waLink } from "@/lib/autos";
import { useSeleccion } from "./SeleccionProvider";

/** Paso 3: columna izquierda (texto + "tu elección") y formulario que arma el mensaje de WhatsApp. */
export default function ConsultaForm() {
  const { seleccion, setSeleccion } = useSeleccion();
  const [error, setError] = useState("");
  const elegido = getAuto(seleccion);

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? "").trim();
    if (!g("vehiculo") || !g("nombre") || !g("telefono")) return setError("Completá vehículo, nombre y teléfono.");
    if (!f.get("ok")) return setError("Necesitamos tu autorización para responderte.");
    setError("");
    const v = getAuto(g("vehiculo"));
    let m = `¡Hola Palotini Autos! Soy ${g("nombre")}. ` + (v ? msgFor(v).replace("¡Hola! ", "") : "Quiero consultar por un vehículo.");
    m += `\nTeléfono: ${g("telefono")}`;
    if (g("email")) m += `\nEmail: ${g("email")}`;
    if (g("usado")) m += `\nUsado para entregar: ${g("usado")}`;
    if (g("mensaje")) m += `\nConsulta: ${g("mensaje")}`;
    window.location.href = waLink(m);
  };

  return (
    <div className="wrap formcols">
      <div>
        <p className="eyebrow">Paso 3 de 3 · Dejá tu consulta</p>
        <h2 className="disp title">¿Te interesa<br /><em>alguno?</em></h2>
        <p className="lead">
          Completá el formulario y el equipo de Palotini Autos te contacta por WhatsApp para darte más información y coordinar tu visita a la agencia.
        </p>
        {elegido && (
          <div className="pick">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(elegido.card)} alt="" />
            <div>
              <small>Tu elección</small>
              <b>{elegido.titulo}</b>
              <div style={{ color: "#bbb", fontSize: 13 }}>{elegido.anio} · {elegido.km}</div>
            </div>
          </div>
        )}
        <a className="btn out" href="#stock" style={{ marginTop: 22 }}>← Volver a las unidades</a>
      </div>

      <form className="form" onSubmit={enviar} noValidate>
        <div className="fh"><span>Dejanos tus datos</span><span>Paso 3 / 3</span></div>

        <label htmlFor="fveh">¿Qué vehículo te interesa? <i>*</i></label>
        <select id="fveh" name="vehiculo" required value={seleccion} onChange={(e) => setSeleccion(e.target.value)}>
          <option value="">Seleccioná un vehículo</option>
          {AUTOS.map((v) => <option key={v.slug} value={v.slug}>{v.titulo} · {v.anio}</option>)}
          <option value="otro">Otro / todavía no sé</option>
        </select>

        <label htmlFor="fname">Nombre y apellido <i>*</i></label>
        <input id="fname" name="nombre" autoComplete="name" placeholder="Tu nombre completo" required />

        <label htmlFor="ftel">Teléfono / WhatsApp <i>*</i></label>
        <input id="ftel" name="telefono" type="tel" autoComplete="tel" placeholder="Ej.: 2262 123456" required />

        <label htmlFor="fmail">Correo electrónico <small>(opcional)</small></label>
        <input id="fmail" name="email" type="email" autoComplete="email" placeholder="tunombre@correo.com" />

        <label htmlFor="fusado">¿Tenés un usado para entregar? <small>(opcional)</small></label>
        <select id="fusado" name="usado" defaultValue="">
          <option value="">Elegí una opción</option>
          <option>No</option>
          <option>Sí, tengo un usado para entregar</option>
        </select>

        <label htmlFor="fmsg">¿Querés preguntarnos algo? <small>(opcional)</small></label>
        <textarea id="fmsg" name="mensaje" placeholder="Financiación, permuta, disponibilidad…" />

        <label className="chk">
          <input type="checkbox" name="ok" /> Autorizo a Palotini Autos a usar mis datos únicamente para responder esta consulta.
        </label>
        <button className="btn y" type="submit"><span>Enviar mi consulta</span><span>→</span></button>
        <div className="err" role="alert">{error}</div>
        <p className="fine">* Campos obligatorios · Sin compromiso de compra. La consulta se envía por WhatsApp.</p>
      </form>
    </div>
  );
}
