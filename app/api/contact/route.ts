import { caroline } from "../../data/caroline";
import { formatContactEmail, safeSender, validateContactMessage } from "../../lib/contact";

export const runtime = "nodejs";

const responseHeaders = { "Cache-Control": "no-store" };
const recentRequests = new Map<string, number>();
const MIN_INTERVAL_MS = 30_000;

function reply(message: string, status: number) {
  return Response.json({ message }, { status, headers: responseHeaders });
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return reply("Ugyldig forespørsel.", 415);
  }

  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  let sameOrigin = false;
  try {
    sameOrigin = Boolean(origin && host && new URL(origin).host === host);
  } catch {
    sameOrigin = false;
  }
  if (!sameOrigin) return reply("Ugyldig forespørsel.", 403);

  const apiKey = process.env.RESEND_API_KEY;
  const from = safeSender(process.env.CONTACT_FROM_EMAIL);
  if (!apiKey || !from) {
    return reply("Skjemaet er ikke aktivert ennå. Ta kontakt på e-post.", 503);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 10_000) return reply("Meldingen er for lang.", 413);

  let raw: Record<string, unknown>;
  try {
    const body = await request.text();
    if (body.length > 10_000) return reply("Meldingen er for lang.", 413);
    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid payload");
    raw = parsed as Record<string, unknown>;
  } catch {
    return reply("Kontroller feltene og prøv igjen.", 400);
  }

  // A hidden field catches simple bots without presenting an extra challenge.
  if (raw.website) return Response.json({ message: "Takk for henvendelsen." }, { headers: responseHeaders });

  const contact = validateContactMessage(raw);
  if (!contact) return reply("Kontroller navn, e-postadresse og melding.", 400);

  // Lightweight abuse protection. Add a durable rate limiter/CAPTCHA before heavy traffic.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const last = recentRequests.get(ip);
  if (last && now - last < MIN_INTERVAL_MS) {
    return reply("Prøv igjen om et lite øyeblikk.", 429);
  }

  if (recentRequests.size > 2000) recentRequests.clear();
  recentRequests.set(ip, now);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
        "User-Agent": "nygren-massasje/1.0",
      },
      body: JSON.stringify({
        from,
        to: [caroline.email],
        reply_to: contact.email,
        subject: "Ny henvendelse fra nettsiden",
        text: formatContactEmail(contact),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      return reply("Kunne ikke sende meldingen. Prøv igjen senere, eller bruk e-postadressen.", 502);
    }

    return reply("Takk! Meldingen er sendt til Caroline.", 200);
  } catch {
    return reply("Kunne ikke sende meldingen. Prøv igjen senere, eller bruk e-postadressen.", 502);
  }
}
