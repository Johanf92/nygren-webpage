import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV === "development") return NextResponse.next();

  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const preview = process.env.VERCEL_ENV === "preview";
  const toolbar = preview ? " https://vercel.live" : "";
  const media = "https://*.cdninstagram.com https://*.fbcdn.net";
  const policy = [
    "default-src 'self'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    // Both contact views open an email draft via JS. Never submit fields by GET.
    "form-action 'none'",
    `script-src 'self' 'nonce-${nonce}'${toolbar}`,
    "script-src-attr 'none'",
    `style-src 'self' 'unsafe-inline'${toolbar}`,
    `img-src 'self' data: blob: ${media}${toolbar}`,
    `media-src 'self' ${media}`,
    `font-src 'self'${toolbar}`,
    `connect-src 'self'${toolbar}${preview ? " wss://ws-us3.pusher.com" : ""}`,
    `frame-src https://www.google.com/maps/${toolbar}`,
  ].join("; ");

  // Next reads the request CSP to attach the nonce to framework scripts.
  const headers = new Headers(request.headers);
  headers.set("Content-Security-Policy", policy);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = { matcher: ["/", "/design-v27", "/kontakt"] };
