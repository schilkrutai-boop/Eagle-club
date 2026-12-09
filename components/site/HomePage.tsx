import Image from "next/image";
import SiteHeader from "@/components/site/SiteHeader";
import Reveal from "@/components/site/Reveal";
import Parallax from "@/components/site/Parallax";
import SiteHeroVideo from "@/components/site/SiteHeroVideo";
import ClubForm from "@/components/site/ClubForm";
import Partners from "@/components/site/Partners";
import type { Club } from "@/lib/club";
import type { Partner } from "@/lib/partners";
import { montserrat, formata } from "@/app/home/fonts";
import "@/app/home/home.css";

import trioExecutive from "@/public/media/site/trio-executive.jpg";
import clubLocker from "@/public/media/site/club-locker.jpg";
import clubGlove from "@/public/media/site/club-glove.jpg";
import clubBay from "@/public/media/site/club-bay.jpg";
import logoFooter from "@/public/media/site/logo-footer.svg";

// El botón de socio abre un correo a admin@eagleclub.cl: desde ahí se responde a todos.
const SOCIO_MAILTO =
  "mailto:admin@eagleclub.cl" +
  "?subject=" + encodeURIComponent("Quiero ser socio de Eagle Club") +
  "&body=" +
  encodeURIComponent(
    "Hola,\n\nMe interesa ser socio de Eagle Club y quisiera recibir la información de la Membresía Fundadores.\n\nNombre:\nTeléfono:\n\nGracias."
  );

const MAPS_URL =
  "https://maps.google.com/?q=Isidora+Goyenechea+3000,+Las+Condes,+Santiago";

const RESERVAR_URL = "https://app.eagleclub.cl/reservar";

const clp = (n: number) => "$" + n.toLocaleString("es-CL");

/** La portada (maqueta de la agencia). Los datos del club vienen del sistema: lib/club.ts. */
export default function HomePage({ club, partners = [] }: { club: Club; partners?: Partner[] }) {
  const { horas, descuento } = club.socios;
  return (
    <div
      id="inicio"
      className={`site ${montserrat.variable} ${formata.variable}`}
    >
      <SiteHeader />

      {/* ============ HERO — video a sangre ============ */}
      <section className="site-hero" aria-label="Eagle Club">
        <div className="site-hero-media">
          <SiteHeroVideo poster="/media/hero-poster.jpg" />
          <div className="site-hero-veil" />
        </div>
      </section>

      {/* ============ 1 · CLUB ============ */}
      <section id="club" className="site-section">
        <Parallax speed={0.02} className="site-wrap">
          <Reveal>
            <p className="site-eyebrow">
              El
              <br />
              club
            </p>
            <div className="site-eyebrow-rule" />
          </Reveal>
          <Reveal delay={120}>
            <h2 className="site-h2" style={{ marginTop: 46 }}>
              La diferencia está en los detalles
            </h2>
          </Reveal>
          <Reveal delay={220}>
            <p className="site-body" style={{ marginTop: 30 }}>
              Eagle Club nace para ofrecer una nueva forma de vivir el golf: un
              espacio exclusivo donde la tecnología, el diseño y la
              hospitalidad crean una experiencia pensada para quienes valoran
              la excelencia en cada detalle.
            </p>
          </Reveal>
        </Parallax>

        <div className="site-wrap">
          <div className="site-mosaic">
            <div className="site-mosaic-col">
              <Parallax speed={0.06}>
                <Reveal>
                  <figure className="site-fig--locker">
                    <Image
                      src={clubLocker}
                      placeholder="blur"
                      alt="Chaqueta, gorra, reloj, guantes y bolsa de palos en el casillero del club"
                      sizes="(max-width: 720px) 100vw, 41vw"
                    />
                  </figure>
                </Reveal>
              </Parallax>
              <Parallax speed={0.15}>
                <Reveal delay={120}>
                  <figure className="site-fig--glove">
                    <Image
                      src={clubGlove}
                      placeholder="blur"
                      alt="Mano con guante de Eagle Club sosteniendo una pelota de golf"
                      sizes="(max-width: 720px) 100vw, 41vw"
                    />
                  </figure>
                </Reveal>
              </Parallax>
            </div>

            <div className="site-mosaic-col site-mosaic-col--offset">
              <Parallax speed={0.17}>
                <Reveal delay={80}>
                  <figure className="site-fig--bay">
                    <Image
                      src={clubBay}
                      placeholder="blur"
                      alt="Bahía de simulador de Eagle Club con el logotipo en la pared"
                      sizes="(max-width: 720px) 100vw, 41vw"
                    />
                  </figure>
                </Reveal>
              </Parallax>
              <Parallax speed={0.04}>
                <Reveal delay={200}>
                  <figure className="site-fig--exec">
                    <Image
                      src={trioExecutive}
                      placeholder="blur"
                      alt="Golfista de traje con un palo y una pelota"
                      sizes="(max-width: 720px) 100vw, 41vw"
                    />
                  </figure>
                </Reveal>
              </Parallax>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 2 · RESERVAR ============ */}
      <section id="reservar" className="site-section site-eventos">
        <div className="site-wrap">
          <Reveal>
            <p className="site-eyebrow">Reservar</p>
            <div className="site-eyebrow-rule" />
          </Reveal>
          <Reveal delay={280}>
            <dl className="site-prices">
              <p className="site-prices-title">Precio por hora</p>
              <div className="site-price-row">
                <dt>Horario punta</dt>
                <dd>{clp(club.precios.punta)}</dd>
              </div>
              <div className="site-price-row">
                <dt>Horario valle</dt>
                <dd>{clp(club.precios.valle)}</dd>
              </div>
              <div className="site-price-row site-price-row--socios">
                <dt>Socios</dt>
                <dd>{horas} horas al mes sin costo</dd>
              </div>
              <p className="site-price-note">
                Horario punta: {club.punta}.
                {descuento > 0 ? " Pasadas sus " + horas + " horas del mes, los socios reservan con " + descuento + " % de descuento." : ""}
              </p>
            </dl>
          </Reveal>

          <Reveal>
            {club.reservasWeb ? (
              <div className="site-actions">
                <a className="site-btn" href={RESERVAR_URL}>
                  Reserva tu bahía
                </a>
                <a className="site-btn site-btn--ghost" href={SOCIO_MAILTO}>
                  Quiero ser socio
                </a>
              </div>
            ) : (
              <div className="site-pronto">
                <p className="site-prices-title">Muy pronto</p>
                <p className="site-body">
                  Las reservas en línea abren pronto. Déjanos tus datos y te
                  avisamos apenas puedas reservar tu bahía.
                </p>
                <ClubForm
                  boton="Avísame"
                  gracias="Te avisamos apenas puedas reservar tu bahía en línea."
                />
                <p className="site-price-note site-pronto-socios">
                  ¿Ya eres socio? Reserva desde la app de Eagle Club o en{" "}
                  <a href="https://app.eagleclub.cl/socios">app.eagleclub.cl/socios</a>.
                  ¿Quieres serlo? <a href={SOCIO_MAILTO}>Escríbenos</a>.
                </p>
              </div>
            )}
          </Reveal>

        </div>
      </section>

      {/* ============ PARTNERS · carrusel de logos (solo si hay) ============ */}
      <Partners partners={partners} />

      {/* ============ 3 · UBICACIÓN ============ */}
      <section id="ubicacion" className="site-section">
        <div className="site-wrap">
          <Reveal>
            <p className="site-eyebrow site-eyebrow--bright">Ubicación</p>
            <div className="site-eyebrow-rule" />
          </Reveal>
          <Reveal>
            <div className="site-info" style={{ marginTop: "clamp(34px, 3.4vw, 60px)" }}>
              <div>
                <h4>Dirección</h4>
                <p style={{ margin: 0 }}>
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                    Isidora Goyenechea 3000, segundo piso
                    <br />
                    Las Condes, Santiago, Chile.
                  </a>
                </p>
              </div>
              <div>
                <h4>Horario</h4>
                <p style={{ margin: 0, whiteSpace: "pre-line" }}>{club.horario}</p>
              </div>
              <div>
                <h4>Contacto</h4>
                <p style={{ margin: 0 }}>
                  <a href="mailto:admin@eagleclub.cl">admin@eagleclub.cl</a>
                  <br />
                  <a
                    href="https://www.instagram.com/eagleclub.cl/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @eagleclub.cl
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="site-section" style={{ paddingTop: 0 }}>
        <div className="site-wrap">
          <Reveal>
            {/* 02 · LOGO WEB FOOTER de la agencia: trae Estd. 2026, Stgo · Chile e Indoor Golf */}
            <Image
              src={logoFooter}
              alt="Eagle Club — Indoor Golf"
              className="site-footer-logo"
            />
          </Reveal>

          <hr className="site-hairline" style={{ marginTop: "clamp(40px, 4vw, 76px)" }} />

          <div className="site-footer-bar" style={{ marginTop: 26 }}>
            <span>Eagle Club - Indoor Golf</span>
            <span>Estd. 2026 - Stgo. CL.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
