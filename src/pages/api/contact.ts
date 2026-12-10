import type { APIRoute } from "astro";
import { Resend } from "resend";

export const prerender = false;

const CONTACT_TO_EMAIL = import.meta.env.CONTACT_TO_EMAIL;
const CONTACT_FROM_EMAIL =
  import.meta.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

export const POST: APIRoute = async ({ request }) => {
  if (!import.meta.env.RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    return Response.json(
      {
        success: false,
        message: "El formulario de contacto no está disponible en este momento.",
      },
      { status: 500 },
    );
  }

  let payload: { name?: unknown; email?: unknown; message?: unknown } | null;

  try {
    payload = await request.json();
  } catch {
    return Response.json(
      {
        success: false,
        message: "Solicitud inválida.",
      },
      { status: 400 },
    );
  }

  const name = typeof payload?.name === "string" ? payload.name.trim() : "";
  const email = typeof payload?.email === "string" ? payload.email.trim() : "";
  const message = typeof payload?.message === "string" ? payload.message.trim() : "";

  if (!name || !email || !message) {
    return Response.json(
      {
        success: false,
        message: "Completa todos los campos.",
      },
      { status: 400 },
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return Response.json(
      {
        success: false,
        message: "Ingresa un email válido.",
      },
      { status: 400 },
    );
  }

  try {
    const resend = new Resend(import.meta.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      subject: `Nuevo mensaje de ${name}`,
      replyTo: email,
      html: `
        <h2>Nuevo mensaje desde tu portfolio</h2>
        <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>
      `,
    });

    if (error) {
      return Response.json({ success: false, message: "El servicio de correo rechazó el envío. Intenta de nuevo." }, { status: 502 });
    }
    return Response.json({ success: true });
  } catch {
    return Response.json(
      {
        success: false,
        message: "No se pudo enviar el mensaje. Intenta de nuevo.",
      },
      { status: 500 },
    );
  }
};
