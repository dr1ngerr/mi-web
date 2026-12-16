import { after } from "next/server";
import nodemailer from "nodemailer";

const incidents = {
  storage: "No se ha podido guardar una solicitud. Revisa Supabase.",
  notification: "Solicitud guardada sin aviso. Consulta el panel de solicitudes.",
  contact: "Fallo inesperado al procesar el formulario.",
  panel: "El panel de solicitudes ha devuelto un error de servidor.",
  server: "Next.js ha detectado una excepción no controlada.",
};

type Incident = keyof typeof incidents;
const lastAlert = new Map<Incident, number>();

export async function alertOperator(code: Incident) {
  if (process.env.VERCEL_ENV !== "production") return;
  const now = Date.now();
  if (now - (lastAlert.get(code) ?? 0) < 900_000) return;
  lastAlert.set(code, now);

  const user = process.env.SMTP_USER || "contacto@andreibenedec.com";
  const to = process.env.SOLICITUDES_ADMIN_EMAIL || process.env.CONTACT_TO || user;
  const subject = "[Alerta web] " + incidents[code];
  const text = [
    incidents[code], new Date(now).toISOString(),
    "Busca web_error y el código " + code + " en los registros de Vercel.",
    "https://www.andreibenedec.com/es/solicitudes",
  ].join("\n");

  try {
    if (process.env.SMTP_PASS) {
      const port = Number(process.env.SMTP_PORT || 465);
      const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.hostinger.com", port, secure: port === 465,
        auth: { user, pass: process.env.SMTP_PASS },
        connectionTimeout: 4000, greetingTimeout: 4000, socketTimeout: 5000,
      });
      await transport.sendMail({ from: user, to, subject, text });
    } else {
      const address = process.env.CONTACT_TO || user;
      const response = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(address), {
        method: "POST", signal: AbortSignal.timeout(5000),
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: subject, message: text, _captcha: "false", name: "Monitor web" }),
      });
      if (!response.ok || String((await response.json()).success) !== "true") throw new Error();
    }
  } catch {
    console.error(JSON.stringify({ event: "web_alert_failed", code }));
  }
}

export function reportIncident(code: Incident, status: number, error?: unknown) {
  const kind = error instanceof Error ? error.name : "";
  console.error(JSON.stringify({
    event: "web_error", code, status,
    kind: ["TypeError", "TimeoutError", "AbortError", "SyntaxError"].includes(kind) ? kind : "Error",
  }));
  if (process.env.VERCEL_ENV === "production") after(() => alertOperator(code));
}
