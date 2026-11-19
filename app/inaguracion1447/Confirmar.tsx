"use client";

import { useEffect, useRef, useState } from "react";

// Las confirmaciones se guardan en el sistema del club, que también le
// manda el correo a Sofía. NEXT_PUBLIC_ERP_URL sirve para probar en local.
const ERP = (process.env.NEXT_PUBLIC_ERP_URL || "https://app.eagleclub.cl").replace(/\/+$/, "");

type Estado = "idle" | "sending" | "done";
type Campo = "name" | "attending" | "withGuest";

const NO_SE_PUDO = "No pudimos guardar su confirmación. Intente de nuevo o escriba a sofia@eagleclub.cl.";

export default function Confirmar() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState(false);
  const [withGuest, setWithGuest] = useState<boolean | null>(null);
  const [guestName, setGuestName] = useState("");
  const [nota, setNota] = useState(""); // campo trampa: una persona no lo ve
  const [estado, setEstado] = useState<Estado>("idle");
  const [error, setError] = useState<{ campo?: Campo; texto: string } | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const attendingRef = useRef<HTMLInputElement>(null);
  const siRef = useRef<HTMLInputElement>(null);
  const graciasRef = useRef<HTMLHeadingElement>(null);

  // Al confirmar, el lector de pantalla y el teclado siguen al agradecimiento.
  useEffect(() => {
    if (estado === "done") graciasRef.current?.focus();
  }, [estado]);

  const sending = estado === "sending";

  function invalido(campo: Campo, texto: string) {
    setError({ campo, texto });
    ({ name: nameRef, attending: attendingRef, withGuest: siRef })[campo].current?.focus();
  }

  /** Lo que la persona corrige deja de marcarse como error. */
  function corregido(campo: Campo) {
    if (error?.campo === campo) setError(null);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    const nombre = name.replace(/\s+/g, " ").trim();
    if ([...nombre].length < 2) return invalido("name", "Escriba su nombre.");
    if (!attending) return invalido("attending", "Marque «Confirmo mi asistencia» para enviar.");
    if (withGuest === null) return invalido("withGuest", "Indique si vendrá con acompañante.");

    setEstado("sending");
    setError(null);
    try {
      const res = await fetch(`${ERP}/api/inauguracion`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nombre,
          attending,
          withGuest,
          guestName: withGuest ? guestName : "",
          nota,
        }),
        // Safari anterior a la 16 no tiene AbortSignal.timeout: ahí espera sin plazo.
        signal: typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(20000) : undefined,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError({ texto: typeof data.error === "string" ? data.error : NO_SE_PUDO });
        setEstado("idle");
        return;
      }
      setEstado("done");
    } catch {
      setError({ texto: "No pudimos enviar su confirmación. Revise su conexión e intente de nuevo." });
      setEstado("idle");
    }
  }

  /** Para quien confirma por otra persona (una secretaria, una familia). */
  function otraPersona() {
    setName("");
    setAttending(false);
    setWithGuest(null);
    setGuestName("");
    setError(null);
    setEstado("idle");
    requestAnimationFrame(() => nameRef.current?.focus());
  }

  if (estado === "done") {
    const primerNombre = name.trim().split(/\s+/)[0];
    return (
      <div className="inv-done fade-in" role="status">
        <p className="inv-kicker">Asistencia confirmada</p>
        <h2 className="inv-done-title" tabIndex={-1} ref={graciasRef}>
          Gracias, {primerNombre}.
        </h2>
        <p className="inv-done-text">
          Será un gusto contar con su presencia{withGuest ? " y la de su acompañante" : ""} el
          miércoles 2 de diciembre a las 18:30 horas en el Hotel W Santiago.
        </p>
        <p className="inv-fine">
          Si necesita cambiar algo, escriba a{" "}
          <a href="mailto:sofia@eagleclub.cl">sofia@eagleclub.cl</a>.
        </p>
        <button type="button" className="inv-again" onClick={otraPersona}>
          Confirmar a otra persona
        </button>
      </div>
    );
  }

  const errorDe = (campo: Campo) =>
    error?.campo === campo ? { "aria-invalid": true as const, "aria-describedby": "inv-error" } : {};

  return (
    <form className="inv-form" onSubmit={onSubmit} noValidate aria-labelledby="inv-rsvp-title">
      <h2 id="inv-rsvp-title" className="inv-kicker">
        Confirmar asistencia
      </h2>

      <div className="inv-field">
        <label htmlFor="inv-name">Nombre y apellido</label>
        <input
          id="inv-name"
          ref={nameRef}
          type="text"
          autoComplete="name"
          maxLength={120}
          placeholder="Su nombre"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            corregido("name");
          }}
          disabled={sending}
          {...errorDe("name")}
        />
      </div>

      <label className="inv-check">
        <input
          ref={attendingRef}
          type="checkbox"
          checked={attending}
          onChange={(e) => {
            setAttending(e.target.checked);
            corregido("attending");
          }}
          disabled={sending}
          {...errorDe("attending")}
        />
        <span>Confirmo mi asistencia</span>
      </label>

      <fieldset
        className="inv-guest"
        disabled={sending}
        aria-describedby={error?.campo === "withGuest" ? "inv-error" : undefined}
      >
        <legend>¿Asistirá con acompañante?</legend>
        <div className="inv-choices">
          <label className={`inv-choice${withGuest === true ? " is-on" : ""}`}>
            <input
              ref={siRef}
              type="radio"
              name="withGuest"
              value="si"
              checked={withGuest === true}
              onChange={() => {
                setWithGuest(true);
                corregido("withGuest");
              }}
            />
            <span>Sí</span>
          </label>
          <label className={`inv-choice${withGuest === false ? " is-on" : ""}`}>
            <input
              type="radio"
              name="withGuest"
              value="no"
              checked={withGuest === false}
              onChange={() => {
                setWithGuest(false);
                corregido("withGuest");
              }}
            />
            <span>No</span>
          </label>
        </div>
      </fieldset>

      {withGuest && (
        <div className="inv-field fade-in">
          <label htmlFor="inv-guest-name">
            Nombre del acompañante <span className="inv-opt">(opcional)</span>
          </label>
          <input
            id="inv-guest-name"
            type="text"
            autoComplete="off"
            maxLength={120}
            placeholder="Nombre y apellido"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            disabled={sending}
          />
        </div>
      )}

      {/* Campo trampa: fuera de la pantalla y fuera del tabulador. Un robot lo llena. */}
      <div className="inv-trap" aria-hidden="true">
        <label htmlFor="inv-nota">Nota</label>
        <input
          id="inv-nota"
          name="nota"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={nota}
          onChange={(e) => setNota(e.target.value)}
        />
      </div>

      {error && (
        <p id="inv-error" className="inv-error" role="alert">
          {error.texto}
        </p>
      )}

      <button type="submit" className="btn btn--gold btn--lg inv-submit" disabled={sending}>
        {sending ? "Enviando…" : "Enviar confirmación"}
      </button>

      <p className="inv-fine">
        También puede confirmar escribiendo a{" "}
        <a href="mailto:sofia@eagleclub.cl">sofia@eagleclub.cl</a> o{" "}
        <a href="mailto:admin@eagleclub.cl">admin@eagleclub.cl</a>.
      </p>
    </form>
  );
}
