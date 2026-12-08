import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { SITE_URL } from "@/lib/autos";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700", "800", "900"], variable: "--font-inter-tight" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Palotini Autos · Encontrá tu próximo auto", template: "%s · Palotini Autos" },
  description:
    "Palotini Autos: concesionaria multimarca de autos 0 km y usados en Necochea. Unidades reales con fotos y ficha completa. Financiación y permutas. Consultá por WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    title: "Palotini Autos · Encontrá tu próximo auto",
    description: "Unidades reales de nuestra agencia en Necochea. Fotos y ficha de cada auto. Financiación y permutas.",
    images: ["/img/og.jpg"],
    url: "/",
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#141414" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  name: "Palotini Autos",
  description: "Concesionaria multimarca de autos 0 km y usados en Necochea.",
  url: SITE_URL,
  telephone: ["+54 9 2262 62-1288", "+54 9 2262 635053"],
  image: SITE_URL + "/img/og.jpg",
  sameAs: ["https://www.instagram.com/palotiniautos"],
  address: [
    { "@type": "PostalAddress", streetAddress: "Av. 59 N° 1444", addressLocality: "Necochea", addressRegion: "Buenos Aires", postalCode: "B7630", addressCountry: "AR" },
    { "@type": "PostalAddress", streetAddress: "Av. Diagonal San Martín 1060", addressLocality: "Necochea", addressRegion: "Buenos Aires", postalCode: "B7630", addressCountry: "AR" },
  ],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "12:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "16:00", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:30", closes: "12:30" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${inter.variable} ${interTight.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
