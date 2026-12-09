/**
 * Los logos de los convenios del club (partners), para el carrusel de la
 * portada. Se cargan en app.eagleclub.cl › Administración › App de socios
 * (los beneficios activos con logo) y se ven acá sin publicar el sitio.
 * Si el sistema no responde, no se muestra el carrusel: nunca frena la portada.
 */
export type Partner = { nombre: string; logo: string };

export async function partnersDelClub(): Promise<Partner[]> {
  try {
    const r = await fetch("https://app.eagleclub.cl/api/public/beneficios", {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return [];
    const j = (await r.json()) as { beneficios?: { nombre?: unknown; logo?: unknown }[] };
    return (j.beneficios ?? [])
      .filter((b): b is Partner => typeof b.nombre === "string" && typeof b.logo === "string" && /^https:\/\//.test(b.logo))
      .slice(0, 40);
  } catch {
    return [];
  }
}
