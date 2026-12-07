/**
 * Lo que la portada muestra del club y se cambia en el sistema, sin publicar
 * el sitio de nuevo: app.eagleclub.cl › Administración › Ajustes (precios,
 * horario punta, horas de los socios y la sección «Sitio web»). La portada lo
 * vuelve a pedir cada minuto.
 */
export type Club = {
  /** Las visitas pueden reservar en app.eagleclub.cl/reservar. */
  reservasWeb: boolean;
  precios: { punta: number; valle: number };
  /** Cuándo es horario punta, en palabras. */
  punta: string;
  /** Horas de bahía al mes sin costo y descuento en las siguientes. */
  socios: { horas: number; descuento: number };
  /** Una línea por renglón, con «/» entre días y horas. */
  horario: string;
};

// Solo si el sistema no responde al publicar: lo último conocido, con las
// reservas cerradas (nunca ofrecer algo que quizás no está).
const RESPALDO: Club = {
  reservasWeb: false,
  precios: { punta: 70000, valle: 50000 },
  punta: "lunes a viernes desde las 17:00, y sábado y domingo todo el día",
  socios: { horas: 6, descuento: 15 },
  horario: "Lunes a sábado / 07:00 AM - 10:00 PM\nDomingos y festivos / Cerrado",
};

export async function datosDelClub(): Promise<Club> {
  try {
    const r = await fetch("https://app.eagleclub.cl/api/public/club", {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`club: ${r.status}`);
    const j = (await r.json()) as Partial<Club>;
    return {
      ...RESPALDO,
      ...j,
      precios: { ...RESPALDO.precios, ...j.precios },
      socios: { ...RESPALDO.socios, ...j.socios },
    };
  } catch (err) {
    // Al publicar se usa el respaldo; ya publicado, se sigue mostrando la
    // última portada buena en vez de una con datos inventados.
    if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") throw err;
    return RESPALDO;
  }
}
