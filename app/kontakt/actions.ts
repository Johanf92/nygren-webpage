"use server";

import { caroline } from "../data/caroline";

export async function sendContactRequest(form: FormData) {
  const name = form.get("name");
  const email = form.get("email");
  const message = form.get("message");

  if (form.get("website") || typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return { ok: false };
  }

  const senderName = name.trim();
  const replyTo = email.trim();
  const body = message.trim();
  if (
    !senderName || senderName.length > 100 ||
    replyTo.length > 200 || !/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(replyTo) ||
    !body || body.length > 2000
  ) {
    return { ok: false };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return { ok: false };

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [caroline.email],
        reply_to: replyTo,
        subject: "Ny forespørsel fra Nygren Massasje",
        text: `Navn: ${senderName}\nE-post: ${replyTo}\n\n${body}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    return { ok: response.ok };
  } catch {
    return { ok: false };
  }
}
