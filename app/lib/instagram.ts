export type InstagramPost = {
  id: string;
  imageUrl: string;
  videoUrl?: string;
  clips?: { url: string; poster: string }[];
  permalink: string;
  caption: string;
  mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  timestamp: string | null;
};

type InstagramHost = "graph.instagram.com" | "graph.facebook.com";

export type InstagramConfig = {
  host: InstagramHost;
  userId: string;
  accessToken: string;
  apiVersion: string;
};

type InstagramEnvironment = {
  INSTAGRAM_API_HOST?: string;
  INSTAGRAM_USER_ID?: string;
  INSTAGRAM_ACCESS_TOKEN?: string;
  INSTAGRAM_API_VERSION?: string;
};

type InstagramFetchOptions = RequestInit & {
  next: { revalidate: number };
};

type InstagramFetch = (
  input: string | URL,
  init: InstagramFetchOptions,
) => Promise<Response>;

const MAX_POSTS = 6;
const MEDIA_FIELDS = [
  "id",
  "caption",
  "media_type",
  "media_url",
  "thumbnail_url",
  "permalink",
  "timestamp",
  "children{media_type,media_url,thumbnail_url}",
].join(",");

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Keep environment access in the route. This module only accepts explicit inputs.
export function getInstagramConfig(env: InstagramEnvironment): InstagramConfig | null {
  const host = env.INSTAGRAM_API_HOST?.trim();
  const userId = env.INSTAGRAM_USER_ID?.trim();
  const accessToken = env.INSTAGRAM_ACCESS_TOKEN?.trim();
  const apiVersion = env.INSTAGRAM_API_VERSION?.trim() || "v27.0";

  if (host !== "graph.instagram.com" && host !== "graph.facebook.com") return null;
  if (!userId || !/^\d+$/.test(userId)) return null;
  if (!accessToken || /\s/.test(accessToken)) return null;
  if (!/^v[1-9]\d*\.\d+$/.test(apiVersion)) return null;

  return { host, userId, accessToken, apiVersion };
}

function parseHttpsUrl(value: unknown): URL | null {
  if (typeof value !== "string" || /[\u0000-\u0020\u007f]/.test(value)) return null;

  // Reject even explicit default ports and empty user-info before URL normalizes them.
  const authority = value.match(/^https:\/\/([^/?#]+)/i)?.[1];
  if (!authority || authority.includes(":") || authority.includes("@")) return null;

  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
    return url;
  } catch {
    return null;
  }
}

function imageUrl(value: unknown): string | null {
  const url = parseHttpsUrl(value);
  if (!url) return null;

  const allowedHost = ["cdninstagram.com", "fbcdn.net"].some(
    (host) => url.hostname === host || url.hostname.endsWith(`.${host}`),
  );
  if (!allowedHost) return null;

  try {
    if (/\.(?:mp4|m4v|mov|webm|avi|mkv|mpeg|mpg|3gp)$/i.test(decodeURIComponent(url.pathname))) {
      return null;
    }
  } catch {
    return null;
  }

  // CDN signatures are needed to load the image; they must not be removed.
  url.hash = "";
  return url.toString();
}

function videoUrl(value: unknown): string | null {
  const url = parseHttpsUrl(value);
  if (!url) return null;
  const allowedHost = ["cdninstagram.com", "fbcdn.net"].some(
    (host) => url.hostname === host || url.hostname.endsWith(`.${host}`),
  );
  if (!allowedHost) return null;
  // Instagram/Facebook CDN video endpoints can use extensionless signed paths.
  // Restrict the origin and reject obvious non-video media, rather than requiring .mp4.
  try {
    const path = decodeURIComponent(url.pathname);
    if (!path || path === "/" || /\.(?:jpe?g|png|webp|gif|svg|avif|heic|bmp)(?:$|\/)/i.test(path)) return null;
  } catch {
    return null;
  }
  url.hash = "";
  return url.toString();
}

function postPermalink(value: unknown): string | null {
  const url = parseHttpsUrl(value);
  if (!url || (url.hostname !== "instagram.com" && url.hostname !== "www.instagram.com")) return null;
  if (!/^\/(?:p|reel)\/[A-Za-z0-9_-]+\/?$/.test(url.pathname)) return null;

  // Post links do not need tracking, sharing or authentication query parameters.
  url.search = "";
  url.hash = "";
  return url.toString();
}

function previewForMedia(media: Record<string, unknown>): string | null {
  if (media.media_type === "IMAGE") return imageUrl(media.media_url);
  if (media.media_type === "VIDEO") return imageUrl(media.thumbnail_url);
  return null;
}

function albumChildren(media: Record<string, unknown>) {
  const children = isRecord(media.children) && Array.isArray(media.children.data)
    ? media.children.data
    : [];

  return children.filter(isRecord);
}

function albumPreview(media: Record<string, unknown>): string | null {
  for (const child of albumChildren(media)) {
    const preview = previewForMedia(child);
    if (preview) return preview;
  }

  return imageUrl(media.media_url) ?? imageUrl(media.thumbnail_url);
}

export function normalizeInstagramPosts(payload: unknown): InstagramPost[] {
  if (!isRecord(payload) || !Array.isArray(payload.data)) return [];

  const posts: InstagramPost[] = [];
  const seenIds = new Set<string>();

  for (const media of payload.data) {
    if (!isRecord(media) || typeof media.id !== "string" || !media.id.trim()) continue;
    if (seenIds.has(media.id)) continue;

    const mediaType = media.media_type;
    if (mediaType !== "IMAGE" && mediaType !== "VIDEO" && mediaType !== "CAROUSEL_ALBUM") continue;

    const preview = mediaType === "CAROUSEL_ALBUM" ? albumPreview(media) : previewForMedia(media);
    const permalink = postPermalink(media.permalink);
    if (!preview || !permalink) continue;

    const clips = mediaType === "CAROUSEL_ALBUM" ? albumChildren(media).flatMap(child => {
      const url = child.media_type === "VIDEO" && videoUrl(child.media_url);
      return url ? [{ url, poster: imageUrl(child.thumbnail_url) ?? preview }] : [];
    }) : [];
    const parsedTimestamp = typeof media.timestamp === "string" ? Date.parse(media.timestamp) : NaN;
    posts.push({
      id: media.id,
      imageUrl: preview,
      ...(mediaType === "VIDEO" && videoUrl(media.media_url) ? { videoUrl: videoUrl(media.media_url)! } : {}),
      ...(clips.length ? { clips } : {}),
      permalink,
      caption: typeof media.caption === "string" ? media.caption : "",
      mediaType,
      timestamp: Number.isNaN(parsedTimestamp) ? null : new Date(parsedTimestamp).toISOString(),
    });
    seenIds.add(media.id);
    if (posts.length === MAX_POSTS) break;
  }

  return posts;
}

export async function fetchInstagramPosts(
  config: InstagramConfig,
  fetcher: InstagramFetch = fetch,
): Promise<InstagramPost[]> {
  try {
    const url = new URL(`https://${config.host}/${config.apiVersion}/${config.userId}/media`);
    url.searchParams.set("fields", MEDIA_FIELDS);
    url.searchParams.set("limit", String(MAX_POSTS));

    const response = await fetcher(url, {
      headers: { Authorization: `Bearer ${config.accessToken}` },
      signal: AbortSignal.timeout(8_000),
      redirect: "error",
      next: { revalidate: 300 },
    });

    if (!response.ok) throw new Error("Instagram request failed");
    const payload: unknown = await response.json();
    if (!isRecord(payload) || !Array.isArray(payload.data) || payload.error) {
      throw new Error("Invalid Instagram response");
    }

    return normalizeInstagramPosts(payload);
  } catch {
    // Do not propagate provider errors, request URLs, headers or token-bearing causes.
    throw new Error("Instagram feed unavailable");
  }
}
