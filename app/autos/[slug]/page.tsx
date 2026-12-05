import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header, WhatsAppFab } from "@/components/Layout";
import FichaPagina from "./FichaPagina";
import { AUTOS, getAuto, img } from "@/lib/autos";

type Params = { params: Promise<{ slug: string }> };

/** Genera una página estática por auto: /autos/ford-ranger-raptor-2025, etc. (bueno para Google y para compartir). */
export function generateStaticParams() {
  return AUTOS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const v = getAuto((await params).slug);
  if (!v) return {};
  const title = `${v.titulo} ${v.anio} · ${v.km}`;
  const description = v.desc.slice(0, 155);
  return {
    title,
    description,
    alternates: { canonical: `/autos/${v.slug}` },
    openGraph: { title, description, images: [img(v.card)], url: `/autos/${v.slug}` },
  };
}

export default async function AutoPage({ params }: Params) {
  const v = getAuto((await params).slug);
  if (!v) notFound();

  return (
    <>
      <Header />
      <main className="band" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <Link href="/#stock" className="share" style={{ display: "inline-block", marginBottom: 16 }}>← Ver todas las unidades</Link>
          <div style={{ background: "#fff" }}>
            <FichaPagina slug={v.slug} />
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
