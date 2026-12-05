"use client";

import { useRouter } from "next/navigation";
import FichaAuto from "@/components/FichaAuto";
import { getAuto } from "@/lib/autos";

/** Ficha en su propia página: "Me interesa" lleva al formulario de la home con el auto ya elegido. */
export default function FichaPagina({ slug }: { slug: string }) {
  const router = useRouter();
  const v = getAuto(slug)!;
  return <FichaAuto auto={v} onWant={(s) => router.push(`/?auto=${s}#consulta`)} />;
}
