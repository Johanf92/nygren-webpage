import { createHash } from "node:crypto";

import { business } from "../../data/business.ts";
const recipient = business.email;
const topics = new Set(["Behandling", "Gavekort", "Annet"]);
const maxBytes = 12_288;

// Best-effort limits per running function instance, not a distributed quota.
const counts = new Map<string, number>();
let until = 0;
function allow(request: Request) {
  if (Date.now() >= until) {
    counts.clear();
    until = Date.now() + 10 * 60_000;
  }
  const ip = process.env.NETLIFY_CONTEXT
    ? request.headers.get("x-nf-client-connection-ip")
    : request.headers.get("x-vercel-forwarded-for")?.split(",")[0];
  const key = createHash("sha256").update(ip?.trim() || "local").digest("hex");
  const count = counts.get(key) ?? 0;
  const total = counts.get("total") ?? 0;
  if (count >= 5 || total >= 20) return false;
  counts.set(key, count + 1);
  counts.set("total", total + 1);
  return true;
}

function result(status: number) {
  return Response.json(
    { ok: status === 200 },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

async function readFields(request: Request) {
  if (!request.body) return null;
  const reader = request.body.getReader();
  let size = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const { person, email, topic, message, website } = body;
  if (
    website !== "" ||
    !topics.has(topic) ||
    typeof person !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string"
  )
    return null;
  if (
    !person.trim() ||
    person.length > 80 ||
    /[\r\n\0]/.test(person) ||
    !message.trim() ||
    message.length > 650 ||
    message.includes("\0") ||
    email.length > 160 ||
    !/^[a-z0-9_+.'%-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email) ||
    /\s|\.\./.test(email)
  )
    return null;
  return { name: person.trim(), email, topic, message: message.trim() };
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  // Next.js can use an internal hostname for request.url behind a proxy.
  const host = request.headers.get("host");
  const protocol =
    process.env.NETLIFY_CONTEXT || process.env.VERCEL === "1"
      ? "https:"
      : new URL(request.url).protocol;
  if (
    !host ||
    origin !== protocol + "//" + host ||
    request.headers.get("sec-fetch-site") === "cross-site"
  )
    return result(403);
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
    "application/json"
  )
    return result(415);
  if (Number(request.headers.get("content-length")) > maxBytes)
    return result(413);
  const data = await readFields(request).catch(() => null);
  if (!data) return result(400);
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return result(503);
  // Only the Resend account owner can receive messages from the test sender.
  const sender =
    process.env.RESEND_FROM_EMAIL?.trim() || "onboarding@resend.dev";
  if (!allow(request)) return result(429);

  const { name, email, topic, message } = data;
  const escape = (text: string) =>
    text
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  const payload = JSON.stringify({
    from: `Nygren Massasje <${sender}>`,
    to: [recipient],
    reply_to: email,
    subject: "Nygren Massasje · " + topic,
    text: [topic, name, email, "", message].join("\n"),
    html: `<div style="background:#f5e9db;padding:24px;font:16px/1.6 Arial;color:#39281f">
      <div style="max-width:560px;margin:auto;background:#fffcf7;border-radius:16px;overflow:hidden">
      <div style="padding:22px;background:#813f2b;color:white">NYGREN MASSASJE<br>
      <strong style="font:28px Georgia">${topic}</strong></div>
      <div style="padding:22px;overflow-wrap:anywhere"><strong>${escape(name)}</strong><br>${escape(email)}
      <p>${escape(message).replaceAll("\n", "<br>")}</p>
      <small>Bruk «Svar» for å svare avsenderen. E-postadressen er oppgitt av kunden.</small></div></div></div>`,
  });
  // A retry after a timeout should not send the same inquiry twice.
  const key = createHash("sha256").update(payload).digest("hex");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      redirect: "error",
      cache: "no-store",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
        "Idempotency-Key": key,
      },
      body: payload,
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) return result(response.status === 429 ? 429 : 502);
    const receipt = await response.json();
    return result(typeof receipt?.id === "string" && receipt.id ? 200 : 502);
  } catch {
    return result(502);
  }
}
