import { fetchInstagramPosts, getInstagramConfig } from "../../lib/instagram";

const responseHeaders = { "Cache-Control": "no-store" };

function unavailable() {
  return Response.json(
    { posts: [], error: "instagram_unavailable" },
    { status: 503, headers: responseHeaders },
  );
}

export async function GET() {
  const config = getInstagramConfig({
    INSTAGRAM_API_HOST: process.env.INSTAGRAM_API_HOST,
    INSTAGRAM_USER_ID: process.env.INSTAGRAM_USER_ID,
    INSTAGRAM_ACCESS_TOKEN: process.env.INSTAGRAM_ACCESS_TOKEN,
    INSTAGRAM_API_VERSION: process.env.INSTAGRAM_API_VERSION,
  });

  if (!config) return unavailable();

  try {
    const posts = await fetchInstagramPosts(config);
    return Response.json({ posts }, { headers: responseHeaders });
  } catch {
    return unavailable();
  }
}
