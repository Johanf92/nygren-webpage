export const isProduction =
  (process.env.NETLIFY_CONTEXT || process.env.VERCEL_ENV) === "production";
export const siteHost = "www.carolinenygren.no";
export const siteUrl = `https://${siteHost}`;
