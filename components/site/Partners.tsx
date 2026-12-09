import type { Partner } from "@/lib/partners";
import Reveal from "@/components/site/Reveal";

/**
 * Carrusel de logos de los partners: una fila que avanza lento, sin fin
 * (la lista va dos veces) y se detiene al pasar el mouse. Con movimiento
 * reducido, los logos quedan quietos, centrados. Sin partners no se dibuja.
 */
export default function Partners({ partners }: { partners: Partner[] }) {
  if (partners.length === 0) return null;
  // Más logos, más largo el recorrido: la velocidad se mantiene parecida.
  const duracion = `${Math.max(28, partners.length * 7)}s`;
  const fila = (copia: boolean) => (
    <ul className="site-partners-row" aria-hidden={copia || undefined}>
      {partners.map((p, i) => (
        <li key={`${copia ? "b" : "a"}-${i}`} className="site-partners-item">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.logo} alt={copia ? "" : p.nombre} loading="lazy" decoding="async" />
        </li>
      ))}
    </ul>
  );
  return (
    <section id="partners" className="site-section site-partners" aria-label="Partners">
      <div className="site-wrap">
        <Reveal>
          <p className="site-eyebrow">Partners</p>
          <div className="site-eyebrow-rule" />
        </Reveal>
        <Reveal delay={120}>
          <p className="site-partners-note">Beneficios para nuestros socios en estas marcas.</p>
        </Reveal>
      </div>
      <div className="site-partners-track" style={{ ["--site-partners-dur" as string]: duracion }}>
        <div className="site-partners-belt">
          {fila(false)}
          {fila(true)}
        </div>
      </div>
    </section>
  );
}
