import data from "@/data/autos.json";

export type Foto = { src: string; cap: string; th?: string };

export type Auto = {
  slug: string;
  titulo: string;
  marca: string;
  modelo: string;
  anio: string;
  km: string;
  comb: string;
  motor: string;
  caja: string;
  trac: string;
  color: string;
  carro: string;
  cat: string;
  cond: string;
  destacado?: string;
  precio: string | null;
  desc: string;
  equip: string[];
  fotos: Foto[];
  portada?: string;
  card: string;
  thumbs?: string;
};

/** Todo el stock sale de data/autos.json. Para agregar o sacar un auto, editá ese archivo. */
export const AUTOS = data as Auto[];

export const SITE_URL = "https://www.palotiniautos.com.ar";
export const WA = "5492262621288";
export const WA2 = "5492262635053";
export const TEL = "2262 62-1288";
export const TEL2 = "2262 635053";
export const INSTAGRAM = "https://www.instagram.com/palotiniautos";

export const LOCALES = [
  { nombre: "Palotini Autos · Av. 59", dir: "Av. 59 N° 1444" },
  { nombre: "Palotini Autos · Diagonal San Martín", dir: "Av. Diagonal San Martín 1060" },
];

export const getAuto = (slug: string) => AUTOS.find((a) => a.slug === slug);

/** Las rutas del JSON son "img/x.webp"; en Next se sirven desde /public, así que van con "/" adelante. */
export const img = (p: string) => (p.startsWith("/") || p.startsWith("http") ? p : "/" + p);

export const fotosOrdenadas = (v: Auto): Foto[] => {
  if (!v.portada) return v.fotos;
  const index = v.fotos.findIndex((foto) => foto.src === v.portada);
  if (index < 0) throw new Error(`La portada ${v.portada} no pertenece a ${v.slug}`);
  return index === 0 ? v.fotos : [v.fotos[index], ...v.fotos.slice(0, index), ...v.fotos.slice(index + 1)];
};

export const waLink = (m: string) => "https://wa.me/" + WA + "?text=" + encodeURIComponent(m);
export const msgFor = (v: Auto) => `¡Hola! Me interesa la ${v.titulo} (${v.anio}, ${v.km}). Ref: ${v.slug}`;
export const pad = (n: number) => String(n).padStart(2, "0");

export const similares = (v: Auto, n = 3) =>
  AUTOS.filter((x) => x.slug !== v.slug)
    .sort((a, b) => Number(b.cat === v.cat) - Number(a.cat === v.cat))
    .slice(0, n);
