import type { NextConfig } from "next";

const netlify = process.env.NETLIFY === "true";

const nextConfig: NextConfig = {
  // Netlify provides CONTEXT at build time. Only expose the deployment type.
  env: {
    NETLIFY_CONTEXT: netlify ? (process.env.CONTEXT || "preview") : "",
  },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/massasje/caroline", destination: "/#om", permanent: true },
      { source: "/design-v27", destination: "/", permanent: false },
    ];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ...(netlify || process.env.VERCEL === "1"
          ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]
          : []),
      ],
    }];
  },
  images: {
    maximumRedirects: 0,
    remotePatterns: [
      { protocol: "https", hostname: "**.cdninstagram.com", port: "", pathname: "/**" },
      { protocol: "https", hostname: "**.fbcdn.net", port: "", pathname: "/**" },
    ],
  },
};

export default nextConfig;
