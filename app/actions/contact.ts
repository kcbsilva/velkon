"use server";

export type ContactState = { status: "idle" } | { status: "ok" } | { status: "error"; message: string };

const TO = "info@velkon.net";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, key: string, max: number) {
  const value = formData.get(key);
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function escape(text: string) {
  return text.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch] ?? ch);
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  if (field(formData, "company", 120)) {
    return { status: "ok" };
  }

  const name = field(formData, "name", 120);
  const email = field(formData, "email", 200);
  const phone = field(formData, "phone", 40);
  const type = field(formData, "type", 80);
  const message = field(formData, "message", 4000);

  if (!name || !email || !type) {
    return { status: "error", message: "missing" };
  }
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "email" };
  }

  const subject = `Contato Velkon: ${type} — ${name}`;
  const text = [
    `Nome: ${name}`,
    `E-mail: ${email}`,
    `Telefone: ${phone || "—"}`,
    `Tipo: ${type}`,
    "",
    message || "(sem mensagem)",
  ].join("\n");

  try {
    if (process.env.RESEND_API_KEY) {
      const sent = await sendWithResend({ subject, text, replyTo: email, name });
      if (!sent) return { status: "error", message: "send" };
      return { status: "ok" };
    }

    const sent = await sendWithFormSubmit({ name, email, phone, type, message, subject });
    if (!sent) return { status: "error", message: "send" };
    return { status: "ok" };
  } catch {
    return { status: "error", message: "send" };
  }
}

async function sendWithResend(input: { subject: string; text: string; replyTo: string; name: string }) {
  const from = process.env.RESEND_FROM || "Velkon <beth.t@example.com>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [TO],
      reply_to: input.replyTo,
      subject: input.subject,
      text: input.text,
      html: `<pre style="font-family:sans-serif;white-space:pre-wrap">${escape(input.text)}</pre>`,
    }),
  });
  return res.ok;
}

async function sendWithFormSubmit(input: {
  name: string;
  email: string;
  phone: string;
  type: string;
  message: string;
  subject: string;
}) {
  const res = await fetch(`https://formsubmit.co/ajax/${TO}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: input.name,
      email: input.email,
      phone: input.phone,
      type: input.type,
      message: input.message,
      _subject: input.subject,
      _template: "table",
      _captcha: "false",
    }),
  });
  if (!res.ok) return false;
  const data = (await res.json().catch(() => null)) as { success?: string | boolean } | null;
  if (!data) return res.ok;
  return data.success === true || data.success === "true";
}
