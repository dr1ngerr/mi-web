import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { reportIncident } from "../../../../lib/monitor";

export const runtime = "nodejs";

const SESSION_COOKIE = "andrei_solicitudes_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 14;
const ALLOWED_STATUSES = new Set(["nueva", "contactada", "presupuesto", "cerrada"]);

type AdminAction =
  | { action: "request-link"; email?: string }
  | { action: "verify-link"; accessToken?: string }
  | { action: "logout" }
  | { action: "update-status"; id?: string; estado?: string };

type AdminConfig = {
  url: string;
  serviceKey: string;
  email: string;
};

function json(data: unknown, status = 200) {
  if (status >= 500) reportIncident("panel", status);
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

function getConfig(): AdminConfig | null {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const email = process.env.SOLICITUDES_ADMIN_EMAIL?.trim().toLowerCase();
  if (!url || !serviceKey || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return null;
  }
  return { url, serviceKey, email };
}

function signSession(email: string, expiresAt: number, serviceKey: string) {
  return createHmac("sha256", serviceKey)
    .update(`${email}:${expiresAt}`)
    .digest("hex");
}

function hasValidSession(request: Request, config: AdminConfig) {
  const cookie = request.headers
    .get("cookie")
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`))
    ?.slice(SESSION_COOKIE.length + 1);

  if (!cookie) return false;

  let value: string;
  try {
    value = decodeURIComponent(cookie);
  } catch {
    return false;
  }

  const [expiresText, signature, extra] = value.split(".");
  if (
    !expiresText ||
    !signature ||
    extra ||
    !/^\d+$/.test(expiresText) ||
    !/^[a-f0-9]{64}$/i.test(signature)
  ) {
    return false;
  }

  const expiresAt = Number(expiresText);
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000)) {
    return false;
  }

  const expected = Buffer.from(signSession(config.email, expiresAt, config.serviceKey), "hex");
  const supplied = Buffer.from(signature, "hex");
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

function setSessionCookie(response: NextResponse, config: AdminConfig) {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE;
  const value = `${expiresAt}.${signSession(config.email, expiresAt, config.serviceKey)}`;
  response.cookies.set(SESSION_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

function clearSessionCookie(response: NextResponse) {
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

async function postSupabaseAuth(
  config: AdminConfig,
  endpoint: "otp" | "verify",
  body: object,
  redirectTo?: string,
) {
  const url = new URL(`${config.url}/auth/v1/${endpoint}`);
  if (redirectTo) url.searchParams.set("redirect_to", redirectTo);

  return fetch(url, {
    method: "POST",
    headers: {
      apikey: config.serviceKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
}

export async function GET(request: Request) {
  const config = getConfig();
  if (!config) return json({ error: "El panel aún no está configurado." }, 503);
  if (!hasValidSession(request, config)) return json({ error: "Inicia sesión para ver las solicitudes." }, 401);

  try {
    const response = await fetch(
      `${config.url}/rest/v1/solicitudes?select=id,created_at,nombre,email,servicio,mensaje,estado&order=created_at.desc&limit=100`,
      {
        headers: {
          apikey: config.serviceKey,
          Authorization: `Bearer ${config.serviceKey}`,
        },
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      },
    );

    if (!response.ok) return json({ error: "No se pudieron cargar las solicitudes." }, 502);
    return json({ solicitudes: await response.json() });
  } catch {
    return json({ error: "No se pudieron cargar las solicitudes." }, 502);
  }
}

export async function POST(request: Request) {
  const config = getConfig();
  if (!config) return json({ error: "El panel aún no está configurado." }, 503);

  const body = (await request.json().catch(() => null)) as AdminAction | null;
  if (!body || typeof body !== "object" || typeof body.action !== "string") {
    return json({ error: "La solicitud no es válida." }, 400);
  }

  if (body.action === "logout") {
    const response = json({ ok: true });
    clearSessionCookie(response);
    return response;
  }

  if (body.action === "request-link") {
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: "Escribe un correo válido." }, 400);
    }

    // Respuesta genérica para no revelar qué correo tiene acceso al panel.
    if (email !== config.email) return json({ ok: true });

    try {
      const response = await postSupabaseAuth(config, "otp", {
        email,
        create_user: true,
      }, "https://www.andreibenedec.com/solicitudes");
      if (!response.ok) return json({ error: "No se pudo enviar el código. Inténtalo más tarde." }, 502);
      return json({ ok: true });
    } catch {
      return json({ error: "No se pudo enviar el código. Inténtalo más tarde." }, 502);
    }
  }

  if (body.action === "verify-link") {
    const accessToken = typeof body.accessToken === "string" ? body.accessToken.trim() : "";
    if (accessToken.length < 20 || accessToken.length > 5000) {
      return json({ error: "El enlace no es válido o ha caducado." }, 401);
    }
    try {
      const response = await fetch(`${config.url}/auth/v1/user`, {
        headers: {
          apikey: config.serviceKey,
          Authorization: `Bearer ${accessToken}`,
        },
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });
      const result = (await response.json().catch(() => null)) as {
        user?: { email?: string };
        email?: string;
      } | null;
      if (response.status >= 500) return json({ error: "No se pudo verificar el enlace." }, 502);
      const verifiedEmail = result?.user?.email ?? result?.email;

      if (!response.ok || verifiedEmail?.trim().toLowerCase() !== config.email) {
        return json({ error: "El enlace no es válido o ha caducado." }, 401);
      }

      const sessionResponse = json({ ok: true });
      setSessionCookie(sessionResponse, config);
      return sessionResponse;
    } catch {
      return json({ error: "No se pudo verificar el enlace. Inténtalo de nuevo." }, 502);
    }
  }

  if (body.action === "update-status") {
    if (!hasValidSession(request, config)) return json({ error: "La sesión ha caducado. Vuelve a entrar." }, 401);
    if (
      typeof body.id !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(body.id) ||
      typeof body.estado !== "string" ||
      !ALLOWED_STATUSES.has(body.estado)
    ) {
      return json({ error: "El cambio de estado no es válido." }, 400);
    }

    try {
      const query = new URLSearchParams({ id: `eq.${body.id}` });
      const response = await fetch(`${config.url}/rest/v1/solicitudes?${query}`, {
        method: "PATCH",
        headers: {
          apikey: config.serviceKey,
          Authorization: `Bearer ${config.serviceKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ estado: body.estado }),
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });

      if (!response.ok) return json({ error: "No se pudo actualizar el estado." }, 502);
      return json({ ok: true });
    } catch {
      return json({ error: "No se pudo actualizar el estado." }, 502);
    }
  }

  return json({ error: "Acción no reconocida." }, 400);
}
