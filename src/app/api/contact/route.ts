import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

type ContactBody = {
  name?: string;
  email?: string;
  message?: string;
  website?: string;
  need?: string;
  site?: string;
};

const DEFAULT_CONTACT_TO = "contacto@andreibenedec.com";

async function saveContact(options: {
  name: string;
  email: string;
  need: string;
  message: string;
}) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase no está configurado.");

  const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/solicitudes`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      nombre: options.name,
      email: options.email,
      servicio: options.need || null,
      mensaje: options.message,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Supabase rechazó el registro (HTTP ${response.status}).`);
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function sendWithSmtp(options: {
  smtpUser: string;
  smtpPass: string;
  contactTo: string;
  name: string;
  email: string;
  message: string;
}) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.hostinger.com",
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: true,
    auth: {
      user: options.smtpUser,
      pass: options.smtpPass,
    },
  });

  const result = await transporter.sendMail({
    from: `"Web Andrei Benedec" <${options.smtpUser}>`,
    to: options.contactTo,
    replyTo: options.email,
    subject: `Consulta web de ${options.name}`,
    text: `Nombre: ${options.name}\nEmail: ${options.email}\n\n${options.message}`,
    html: `
      <p><strong>Nombre:</strong> ${escapeHtml(options.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(options.email)}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${escapeHtml(options.message).replace(/\n/g, "<br>")}</p>
    `,
  });
  if (result.accepted.length === 0 || result.rejected.length > 0) {
    throw new Error("El servidor de correo no aceptó el destinatario.");
  }
}

async function sendWithFormSubmit(options: {
  contactTo: string;
  name: string;
  email: string;
  message: string;
}) {
  const response = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(options.contactTo)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        name: options.name,
        email: options.email,
        message: options.message,
        _replyto: options.email,
        _subject: `Consulta web de ${options.name}`,
        _template: "table",
        _captcha: "false",
      }),
    },
  );

  const data = (await response.json().catch(() => null)) as {
    success?: string | boolean;
    message?: string;
  } | null;

  if (!response.ok || (data?.success !== true && data?.success !== "true")) {
    const msg = data?.message?.toLowerCase() ?? "";
    if (msg.includes("activate") || msg.includes("confirm")) {
      throw new Error(
        "Revisa el buzón de contacto@andreibenedec.com, confirma el enlace de FormSubmit y vuelve a enviar el formulario.",
      );
    }
    throw new Error(data?.message ?? "No se pudo enviar el mensaje.");
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody | null;
    if (!body || typeof body !== "object" || Array.isArray(body) ||
        Object.values(body).some(value => value != null && typeof value !== "string")) {
      return NextResponse.json({ error: "Datos no válidos." }, { status: 400 });
    }

    // Campo trampa: solo lo rellenan los bots. Fingimos éxito para no darles pistas.
    if (body.website) {
      return NextResponse.json({ ok: true });
    }

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const need = body.need?.trim().slice(0, 100) ?? "";
    const site = body.site?.trim().slice(0, 200) ?? "";
    const text = body.message?.trim() ?? "";

    if (!name || !email || !text) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios." },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Email no válido." }, { status: 400 });
    }

    if (name.length > 100 || email.length > 200 || text.length > 5000) {
      return NextResponse.json({ error: "Mensaje demasiado largo." }, { status: 400 });
    }

    // Lo que necesita y su web van delante del mensaje para leerlo de un vistazo.
    const header = [need && `Necesita: ${need}`, site && `Web actual: ${site}`].filter(Boolean);
    const message = header.length ? `${header.join("\n")}\n\n${text}` : text;

    const smtpUser = process.env.SMTP_USER ?? DEFAULT_CONTACT_TO;
    const smtpPass = process.env.SMTP_PASS;
    const contactTo = process.env.CONTACT_TO ?? smtpUser ?? DEFAULT_CONTACT_TO;

    // El historial central es el registro principal: no confirmar al cliente
    // ni enviar un aviso si antes no quedó guardada la solicitud.
    try {
      await saveContact({ name, email, need, message });
    } catch (error) {
      console.error("No se pudo registrar la solicitud:", error);
      return NextResponse.json(
        { error: "No se pudo registrar tu solicitud. Inténtalo de nuevo en unos minutos." },
        { status: 503 },
      );
    }

    try {
      if (smtpPass) {
        await sendWithSmtp({ smtpUser, smtpPass, contactTo, name, email, message });
      } else {
        await sendWithFormSubmit({ contactTo, name, email, message });
      }
    } catch (error) {
      // La solicitud ya está guardada y se puede recuperar desde Supabase.
      console.error("La solicitud quedó guardada, pero falló el aviso por correo:", error);
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error enviando formulario de contacto:", error);
    return NextResponse.json({ error: "No se pudo enviar el mensaje." }, { status: 500 });
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
