"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";

type Solicitud = {
  id: string;
  created_at: string;
  nombre: string;
  email: string;
  servicio: string | null;
  mensaje: string;
  estado: string;
};

type Estado = "nueva" | "contactada" | "presupuesto" | "cerrada";
type Filtro = "todas" | Estado;
type Pantalla = "checking" | "email" | "link" | "inbox";

const estados: { value: Estado; label: string }[] = [
  { value: "nueva", label: "Nueva" },
  { value: "contactada", label: "Contactada" },
  { value: "presupuesto", label: "Presupuesto enviado" },
  { value: "cerrada", label: "Cerrada" },
];

function fecha(value: string) {
  return new Intl.DateTimeFormat("es-ES", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

async function leerError(response: Response, fallback: string) {
  const data = (await response.json().catch(() => null)) as { error?: string } | null;
  return data?.error || fallback;
}

export function SolicitudesPanel() {
  const [pantalla, setPantalla] = useState<Pantalla>("checking");
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const [actualizandoId, setActualizandoId] = useState("");

  const cargarSolicitudes = useCallback(async () => {
    const response = await fetch("/api/admin/solicitudes", {
      cache: "no-store",
      credentials: "same-origin",
    });

    if (response.status === 401) {
      setPantalla("email");
      return false;
    }
    if (!response.ok) throw new Error(await leerError(response, "No se pudo abrir la bandeja."));

    const data = (await response.json()) as { solicitudes: Solicitud[] };
    setSolicitudes(data.solicitudes);
    setPantalla("inbox");
    return true;
  }, []);

  useEffect(() => {
    let active = true;
    async function iniciar() {
      const fragment = new URLSearchParams(window.location.hash.slice(1));
      const accessToken = fragment.get("access_token");
      const authError = fragment.get("error") || fragment.get("error_description");

      if (accessToken || authError) {
        // Supabase devuelve el acceso en el fragmento, que no se envÃ­a al servidor.
        // Se elimina enseguida del historial y se valida sin guardarlo en el navegador.
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        if (authError) setError("El enlace de acceso ha caducado o ya se ha utilizado.");
        if (accessToken) {
          const verification = await fetch("/api/admin/solicitudes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({ action: "verify-link", accessToken }),
          });
          if (!verification.ok) throw new Error(await leerError(verification, "El enlace no es vÃ¡lido o ha caducado."));
        }
      }

      if (!active) return;
      await cargarSolicitudes();
    }

    iniciar().catch((cause: unknown) => {
        if (!active) return;
        setError(cause instanceof Error ? cause.message : "No se pudo abrir la bandeja.");
        setPantalla("email");
      });
    return () => {
      active = false;
    };
  }, [cargarSolicitudes]);

  const visibles = useMemo(
    () => (filtro === "todas" ? solicitudes : solicitudes.filter((solicitud) => solicitud.estado === filtro)),
    [filtro, solicitudes],
  );
  const nuevas = solicitudes.filter((solicitud) => solicitud.estado === "nueva").length;

  async function solicitarEnlace() {
    setError("");
    setMensaje("");
    setCargando(true);
    try {
      const response = await fetch("/api/admin/solicitudes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ action: "request-link", email }),
      });
      if (!response.ok) throw new Error(await leerError(response, "No se pudo enviar el cÃ³digo."));
      setPantalla("link");
      setMensaje("Si el correo estÃ¡ autorizado, recibirÃ¡s un enlace. Ãbrelo desde este mÃ³vil para entrar a la bandeja.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "No se pudo enviar el enlace.");
    } finally {
      setCargando(false);
    }
  }

  async function pedirEnlace(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await solicitarEnlace();
  }

  async function actualizarEstado(solicitud: Solicitud, estado: Estado) {
    setError("");
    setActualizandoId(solicitud.id);
    try {
      const response = await fetch("/api/admin/solicitudes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ action: "update-status", id: solicitud.id, estado }),
      });
      if (!response.ok) throw new Error(await leerError(response, "No se pudo guardar el cambio."));
      setSolicitudes((current) => current.map((item) => (item.id === solicitud.id ? { ...item, estado } : item)));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "No se pudo guardar el cambio.");
    } finally {
      setActualizandoId("");
    }
  }

  async function cerrarSesion() {
    await fetch("/api/admin/solicitudes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ action: "logout" }),
    });
    setSolicitudes([]);
    setEmail("");
    setMensaje("");
    setError("");
    setPantalla("email");
  }

  return (
    <main className="min-h-screen bg-paper px-4 py-6 text-ink sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-8 flex items-center justify-between gap-4">
          <Link className="text-sm font-semibold tracking-tight text-ink-soft" href="/">
            Andrei Benedec <span className="font-normal text-ink-mute">/ Panel privado</span>
          </Link>
          {pantalla === "inbox" && (
            <button
              className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink-soft transition hover:bg-card"
              onClick={cerrarSesion}
              type="button"
            >
              Salir
            </button>
          )}
        </header>

        {pantalla === "checking" ? (
          <div className="rounded-3xl border border-line bg-card p-6 text-sm text-ink-mute shadow-sm">
            Abriendo tu bandejaâ€¦
          </div>
        ) : pantalla === "email" || pantalla === "link" ? (
          <section className="mx-auto max-w-md rounded-3xl border border-line bg-card p-6 shadow-sm sm:p-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-wine">Solo para ti</p>
            <h1 className="font-display text-3xl tracking-tight sm:text-4xl">Tus solicitudes, a mano.</h1>
            <p className="mt-3 text-sm leading-6 text-ink-mute">
              Entra con un enlace enviado a tu correo. Esta bandeja es privada.
            </p>

            {pantalla === "email" ? (
              <form className="mt-7 space-y-4" onSubmit={pedirEnlace}>
                <label className="block text-sm font-medium" htmlFor="admin-email">Tu correo</label>
                <input
                  autoComplete="email"
                  className="w-full rounded-2xl border border-line bg-white px-4 py-3 text-base outline-none transition focus:border-wine focus:ring-2 focus:ring-wine/15"
                  id="admin-email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="nombre@correo.com"
                  required
                  type="email"
                  value={email}
                />
                <button
                  className="w-full rounded-2xl bg-wine px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-wine-dark disabled:cursor-wait disabled:opacity-60"
                  disabled={cargando}
                  type="submit"
                >
                  {cargando ? "Enviandoâ€¦" : "Enviarme un enlace"}
                </button>
              </form>
            ) : (
              <div className="mt-7 space-y-4">
                <p className="text-sm leading-6 text-ink-soft">Revisa <strong>{email}</strong> y abre el enlace desde este mismo mÃ³vil. El acceso es de un solo uso.</p>
                <button
                  className="w-full rounded-2xl bg-wine px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-wine-dark disabled:cursor-wait disabled:opacity-60"
                  disabled={cargando}
                  onClick={() => void solicitarEnlace()}
                  type="button"
                >
                  {cargando ? "Enviandoâ€¦" : "Reenviar enlace"}
                </button>
                <button
                  className="w-full py-2 text-sm font-medium text-ink-mute underline-offset-4 hover:underline"
                  onClick={() => { setPantalla("email"); setError(""); setMensaje(""); }}
                  type="button"
                >
                  Usar otro correo
                </button>
              </div>
            )}

            {mensaje && <p className="mt-4 rounded-2xl bg-paper px-4 py-3 text-sm text-ink-soft" role="status">{mensaje}</p>}
            {error && <p className="mt-4 rounded-2xl bg-wine-soft px-4 py-3 text-sm text-wine-dark" role="alert">{error}</p>}
          </section>
        ) : (
          <>
            <section className="mb-6 rounded-3xl border border-line bg-card p-5 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-wine">Panel privado</p>
                  <h1 className="font-display text-3xl tracking-tight sm:text-4xl">Solicitudes</h1>
                  <p className="mt-2 text-sm text-ink-mute">Tu historial de contactos, tambiÃ©n cÃ³modo desde el mÃ³vil.</p>
                </div>
                <button
                  className="rounded-full border border-line px-4 py-2.5 text-sm font-medium text-ink-soft transition hover:bg-paper disabled:opacity-60"
                  disabled={cargando}
                  onClick={async () => {
                    setCargando(true);
                    setError("");
                    try { await cargarSolicitudes(); }
                    catch (cause) { setError(cause instanceof Error ? cause.message : "No se pudo actualizar."); }
                    finally { setCargando(false); }
                  }}
                  type="button"
                >
                  {cargando ? "Actualizandoâ€¦" : "Actualizar"}
                </button>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-paper px-4 py-3">
                  <p className="text-xs text-ink-mute">En la bandeja</p>
                  <p className="mt-1 text-2xl font-semibold">{solicitudes.length}</p>
                </div>
                <div className="rounded-2xl bg-wine-soft px-4 py-3">
                  <p className="text-xs text-wine-dark">Nuevas</p>
                  <p className="mt-1 text-2xl font-semibold text-wine-dark">{nuevas}</p>
                </div>
              </div>
            </section>

            <nav aria-label="Filtrar solicitudes" className="mb-4 flex gap-2 overflow-x-auto pb-2">
              {([
                ["todas", "Todas"],
                ["nueva", "Nuevas"],
                ["contactada", "Contactadas"],
                ["presupuesto", "Presupuesto"],
                ["cerrada", "Cerradas"],
              ] as [Filtro, string][]).map(([value, label]) => (
                <button
                  aria-pressed={filtro === value}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${filtro === value ? "bg-ink text-white" : "border border-line bg-card text-ink-soft hover:bg-paper"}`}
                  key={value}
                  onClick={() => setFiltro(value)}
                  type="button"
                >
                  {label}
                </button>
              ))}
            </nav>

            {error && <p className="mb-4 rounded-2xl bg-wine-soft px-4 py-3 text-sm text-wine-dark" role="alert">{error}</p>}

            {visibles.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-line bg-card px-6 py-12 text-center">
                <p className="font-display text-2xl">{solicitudes.length ? "No hay solicitudes en este filtro" : "TodavÃ­a no hay solicitudes"}</p>
                <p className="mt-2 text-sm text-ink-mute">Cuando alguien use el formulario, aparecerÃ¡ aquÃ­.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {visibles.map((solicitud) => (
                  <article className="rounded-3xl border border-line bg-card p-5 shadow-sm sm:p-6" key={solicitud.id}>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="break-words text-lg font-semibold">{solicitud.nombre}</p>
                        <a className="mt-1 inline-block break-all text-sm text-wine underline decoration-wine/30 underline-offset-4 hover:decoration-wine" href={`mailto:${solicitud.email}`}>
                          {solicitud.email}
                        </a>
                        <p className="mt-2 text-xs text-ink-mute">{fecha(solicitud.created_at)}</p>
                      </div>
                      <label className="sr-only" htmlFor={`estado-${solicitud.id}`}>Estado de {solicitud.nombre}</label>
                      <select
                        className="max-w-full rounded-full border border-line bg-paper px-3 py-2 text-sm font-medium text-ink outline-none focus:border-wine focus:ring-2 focus:ring-wine/15"
                        disabled={actualizandoId === solicitud.id}
                        id={`estado-${solicitud.id}`}
                        onChange={(event) => void actualizarEstado(solicitud, event.target.value as Estado)}
                        value={ALLOWED_STATE(solicitud.estado)}
                      >
                        {estados.map((estado) => <option key={estado.value} value={estado.value}>{estado.label}</option>)}
                      </select>
                    </div>
                    {solicitud.servicio && (
                      <p className="mt-4 inline-flex rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink-soft">{solicitud.servicio}</p>
                    )}
                    <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6 text-ink-soft">{solicitud.mensaje}</p>
                  </article>
                ))}
              </div>
            )}
            <p className="py-8 text-center text-xs text-ink-mute">Se muestran las 100 solicitudes mÃ¡s recientes.</p>
          </>
        )}
      </div>
    </main>
  );
}

function ALLOWED_STATE(value: string): Estado {
  return estados.some((estado) => estado.value === value) ? value as Estado : "nueva";
}
