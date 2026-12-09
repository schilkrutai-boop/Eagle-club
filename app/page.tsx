import type { Metadata } from "next";
import HomePage from "@/components/site/HomePage";
import { datosDelClub } from "@/lib/club";
import { partnersDelClub } from "@/lib/partners";

// La portada de eagleclub.cl. Los precios, el horario punta, las horas de los
// socios, el horario del club y si las visitas pueden reservar se cambian en
// app.eagleclub.cl › Administración › Ajustes, sin publicar el sitio (lib/club.ts).
// Los logos del carrusel de partners, en Administración › App de socios (lib/partners.ts).
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;
const TITLE = "Eagle Club — Indoor Golf";
const DESCRIPTION =
  "El primer club de golf indoor de Chile. Bahías con tecnología Trackman, lounge y hospitalidad premium en Isidora Goyenechea 3000, Las Condes.";
const OG_IMAGE = { url: "/media/hero-poster.jpg", width: 1920, height: 1080, alt: "La recepción de Eagle Club" };

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { type: "website", siteName: "Eagle Club", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

export const revalidate = 60;

export default async function Page() {
  const [club, partners] = await Promise.all([datosDelClub(), partnersDelClub()]);
  return <HomePage club={club} partners={partners} />;
}
