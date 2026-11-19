import type { Metadata, Viewport } from "next";
import Image from "next/image";
import HeroVideo from "@/components/HeroVideo";
import { montserrat } from "../home/fonts";
import isotipo from "@/public/media/site/logo-header-isotipo.svg";
import wordmark from "@/public/media/site/logo-header-wordmark.svg";
import Confirmar from "./Confirmar";
import "./inauguracion.css";

// La invitación a la inauguración, con el mismo video de fondo que la lista
// de espera (/). La ruta va escrita tal como se repartió la invitación;
// /inauguracion1447 redirige aquí (next.config.ts). El formulario guarda en
// el sistema del club (app.eagleclub.cl/api/inauguracion), que le avisa a
// Sofía por correo.

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

const DESCRIPTION =
  "Miércoles 2 de diciembre de 2026, 18:30 horas. Hotel W Santiago, Local 201B, Las Condes. Confirme aquí su asistencia.";

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: "Inauguración · Eagle Club",
  description: DESCRIPTION,
  // Es una invitación: se comparte el enlace, no se busca en Google.
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Eagle Club",
    title: "Inauguración de Eagle Club",
    description: DESCRIPTION,
    images: [
      {
        url: "/media/inauguracion/invitacion.jpg",
        width: 1024,
        height: 1280,
        alt: "Invitación a la inauguración de Eagle Club",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Inauguración de Eagle Club",
    description: DESCRIPTION,
    images: ["/media/inauguracion/invitacion.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#190101",
};

const MAPS_URL =
  "https://maps.google.com/?q=Hotel+W+Santiago,+Isidora+Goyenechea+3000,+Las+Condes";

export default function Inauguracion() {
  return (
    <main className={`inv ${montserrat.variable}`}>
      <div className="inv-bg" aria-hidden>
        <HeroVideo />
        <div className="inv-veil" />
      </div>

      <div className="inv-content">
        <div className="inv-inner">
          <div className="inv-brand lp-rise">
            <Image src={isotipo} alt="" className="inv-isotipo" loading="eager" />
            <Image src={wordmark} alt="Eagle Club" className="inv-wordmark" loading="eager" />
          </div>

          <h1 className="inv-title lp-rise" style={{ animationDelay: "120ms" }}>
            Inauguración
          </h1>

          <hr className="inv-rule lp-rise" style={{ animationDelay: "200ms" }} />

          <p className="inv-lead lp-rise" style={{ animationDelay: "260ms" }}>
            Tenemos el agrado de invitar a nuestros socios, accionistas y
            autoridades a la inauguración de Eagle&nbsp;Club.
          </p>

          <p className="inv-when lp-rise" style={{ animationDelay: "320ms" }}>
            <time dateTime="2026-12-02T18:30:00-03:00">
              <span className="inv-date">Miércoles 2 de diciembre de 2026</span>
              <span className="inv-hour">18:30 horas</span>
            </time>
          </p>

          <hr className="inv-rule lp-rise" style={{ animationDelay: "380ms" }} />

          <address className="inv-where lp-rise" style={{ animationDelay: "440ms" }}>
            <span className="inv-venue">Hotel W Santiago</span>
            <span>Av. Isidora Goyenechea 3000</span>
            <span>Local 201B · Las Condes</span>
            <a className="inv-map" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              Ver en el mapa
            </a>
          </address>

          <hr className="inv-rule lp-rise" style={{ animationDelay: "500ms" }} />

          <div className="lp-rise" style={{ animationDelay: "560ms" }}>
            <p className="inv-hope">Esperamos contar con su presencia.</p>
            <p className="inv-valid">Invitación válida para usted y un acompañante.</p>
          </div>

          <section className="inv-rsvp lp-rise" style={{ animationDelay: "640ms" }}>
            <Confirmar />
          </section>
        </div>

        <footer className="inv-foot">
          <div className="inv-foot-row">
            <span className="lp-kicker">Eagle Club · Indoor Golf</span>
            <span className="lp-kicker inv-foot-dim">Inauguración · 02.12.2026</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
