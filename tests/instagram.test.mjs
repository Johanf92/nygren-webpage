import assert from "node:assert/strict";
import test from "node:test";
import {
  fetchInstagramPosts,
  getInstagramConfig,
  normalizeInstagramPosts,
} from "../app/lib/instagram.ts";

const secret = "server-only-test-token";
const environment = {
  INSTAGRAM_API_HOST: "graph.instagram.com",
  INSTAGRAM_USER_ID: "17841400000000000",
  INSTAGRAM_ACCESS_TOKEN: secret,
};

function image(overrides = {}) {
  return {
    id: "1001",
    media_type: "IMAGE",
    media_url: "https://scontent.cdninstagram.com/photo.jpg?signature=temporary",
    permalink: "https://www.instagram.com/p/Example_01/",
    caption: "En liten pause fra hverdagen.",
    timestamp: "2026-11-28T08:00:00+0100",
    ...overrides,
  };
}

test("requires an explicit approved API host and server credentials", () => {
  assert.equal(getInstagramConfig({}), null);
  for (const key of Object.keys(environment)) {
    const missing = { ...environment };
    delete missing[key];
    assert.equal(getInstagramConfig(missing), null);
  }
  for (const host of ["graph.instagram.com.evil.test", "https://graph.instagram.com", "localhost", "graph.facebook.com:443"]) {
    assert.equal(getInstagramConfig({ ...environment, INSTAGRAM_API_HOST: host }), null);
  }
  for (const userId of ["me", "123/media", "123?access_token=x", "123 456"]) {
    assert.equal(getInstagramConfig({ ...environment, INSTAGRAM_USER_ID: userId }), null);
  }
  for (const token of ["", "   ", "token\nInjected: true", "two tokens"]) {
    assert.equal(getInstagramConfig({ ...environment, INSTAGRAM_ACCESS_TOKEN: token }), null);
  }
  assert.equal(getInstagramConfig({ ...environment, INSTAGRAM_API_VERSION: "v27.0/../me" }), null);
  assert.equal(getInstagramConfig(environment).apiVersion, "v27.0");
  assert.equal(getInstagramConfig({ ...environment, INSTAGRAM_API_HOST: "graph.facebook.com", INSTAGRAM_API_VERSION: "v26.0" }).host, "graph.facebook.com");
});

test("returns only display fields and strips query parameters from post links", () => {
  const posts = normalizeInstagramPosts({
    data: [image({
      permalink: `https://www.instagram.com/p/Example_01/?access_token=${secret}#tracking`,
      access_token: secret,
      private_provider_metadata: { token: secret },
    })],
    paging: { next: `https://graph.instagram.com/next?access_token=${secret}` },
  });
  assert.equal(posts.length, 1);
  assert.equal(posts[0].permalink, "https://www.instagram.com/p/Example_01/");
  assert.equal(posts[0].imageUrl, "https://scontent.cdninstagram.com/photo.jpg?signature=temporary");
  assert.equal(posts[0].timestamp, "2026-11-28T07:00:00.000Z");
  assert.deepEqual(Object.keys(posts[0]).sort(), ["caption", "id", "imageUrl", "mediaType", "permalink", "timestamp"]);
  assert.equal(JSON.stringify(posts).includes(secret), false);
});

test("uses a video's thumbnail, never its movie URL", () => {
  const posts = normalizeInstagramPosts({ data: [image({
    media_type: "VIDEO",
    media_url: "https://video.fbcdn.net/movie.mp4",
    thumbnail_url: "https://scontent.fbcdn.net/movie-preview.jpg",
    permalink: "https://www.instagram.com/reel/Example_01/",
  })] });
  assert.equal(posts[0].mediaType, "VIDEO");
  assert.equal(posts[0].imageUrl, "https://scontent.fbcdn.net/movie-preview.jpg");
  assert.deepEqual(normalizeInstagramPosts({ data: [image({ media_type: "VIDEO" })] }), []);
});

test("keeps valid Instagram video sources for playback without exposing unrelated domains", () => {
  const playable = normalizeInstagramPosts({ data: [image({
    media_type: "VIDEO",
    media_url: "https://video.fbcdn.net/video.mp4?signature=temporary",
    thumbnail_url: "https://scontent.fbcdn.net/cover.jpg",
    permalink: "https://www.instagram.com/reel/Example_01/",
  })] });
  assert.equal(playable[0].videoUrl, "https://video.fbcdn.net/video.mp4?signature=temporary");

  const blocked = normalizeInstagramPosts({ data: [image({
    media_type: "VIDEO",
    media_url: "https://untrusted.example/video.mp4",
    thumbnail_url: "https://scontent.fbcdn.net/cover.jpg",
  })] });
  assert.equal(blocked[0].videoUrl, undefined);

  const extensionless = normalizeInstagramPosts({ data: [image({
    media_type: "VIDEO",
    media_url: "https://scontent.cdninstagram.com/o1/v/t2/f2/video-asset?signature=temporary",
    thumbnail_url: "https://scontent.fbcdn.net/cover.jpg",
  })] });
  assert.equal(extensionless[0].videoUrl, "https://scontent.cdninstagram.com/o1/v/t2/f2/video-asset?signature=temporary");

  const wrongMedia = normalizeInstagramPosts({ data: [image({
    media_type: "VIDEO",
    media_url: "https://scontent.fbcdn.net/photo.jpg",
    thumbnail_url: "https://scontent.fbcdn.net/cover.jpg",
  })] });
  assert.equal(wrongMedia[0].videoUrl, undefined);
});

test("an album beginning with video keeps that video's real cover", () => {
  const posts = normalizeInstagramPosts({ data: [image({
    media_type: "CAROUSEL_ALBUM",
    media_url: "https://video.fbcdn.net/album-first.mp4",
    children: { data: [
      { media_type: "VIDEO", media_url: "https://video.fbcdn.net/first.mp4", thumbnail_url: "https://scontent.fbcdn.net/first-cover.jpg" },
      { media_type: "IMAGE", media_url: "https://scontent.fbcdn.net/second.jpg" },
    ] },
  })] });
  assert.equal(posts[0].mediaType, "CAROUSEL_ALBUM");
  assert.equal(posts[0].imageUrl, "https://scontent.fbcdn.net/first-cover.jpg");
});

test("an album can use another real child preview when its first preview is absent", () => {
  const posts = normalizeInstagramPosts({ data: [image({
    media_type: "CAROUSEL_ALBUM",
    media_url: "https://video.fbcdn.net/album.mp4",
    children: { data: [
      { media_type: "VIDEO", media_url: "https://video.fbcdn.net/first.mp4" },
      { media_type: "IMAGE", media_url: "https://scontent.cdninstagram.com/second.jpg" },
    ] },
  })] });
  assert.equal(posts[0].imageUrl, "https://scontent.cdninstagram.com/second.jpg");
});

test("rejects unsafe image URLs and video paths presented as images", () => {
  const invalidUrls = [
    "http://scontent.cdninstagram.com/photo.jpg",
    "https://cdninstagram.com.evil.test/photo.jpg",
    "https://evil.test/photo.jpg",
    "https://user:password@scontent.cdninstagram.com/photo.jpg",
    "https://@scontent.cdninstagram.com/photo.jpg",
    "https://scontent.cdninstagram.com:443/photo.jpg",
    "https://scontent.cdninstagram.com:8443/photo.jpg",
    "https://scontent.cdninstagram.com/movie.mp4?signature=x",
    "https://scontent.fbcdn.net/movie%2Emp4",
    "data:image/svg+xml,<svg/>",
    "javascript:alert(1)",
  ];
  for (const media_url of invalidUrls) {
    assert.deepEqual(normalizeInstagramPosts({ data: [image({ media_url })] }), [], media_url);
  }
});

test("rejects links outside Instagram post and reel pages", () => {
  const invalidLinks = [
    "https://www.instagram.com.evil.test/p/Example_01/",
    "http://www.instagram.com/p/Example_01/",
    "https://www.instagram.com:443/p/Example_01/",
    "https://user:password@www.instagram.com/p/Example_01/",
    "https://www.instagram.com/stories/example/123/",
    "https://www.instagram.com/massasjenygren/",
    "javascript:alert(1)",
  ];
  for (const permalink of invalidLinks) {
    assert.deepEqual(normalizeInstagramPosts({ data: [image({ permalink })] }), [], permalink);
  }
});

test("accepts absent captions, handles bad timestamps and skips incomplete items", () => {
  const posts = normalizeInstagramPosts({ data: [
    null,
    image({ id: "", caption: "Missing ID" }),
    image({ media_type: "UNKNOWN" }),
    image({ media_url: null }),
    image({ caption: undefined, timestamp: "not-a-date" }),
  ] });
  assert.equal(posts.length, 1);
  assert.equal(posts[0].caption, "");
  assert.equal(posts[0].timestamp, null);
  assert.deepEqual(normalizeInstagramPosts({ data: [] }), []);
  assert.deepEqual(normalizeInstagramPosts(null), []);
});

test("returns at most six distinct usable posts", () => {
  const posts = normalizeInstagramPosts({ data: [
    image({ media_url: "https://evil.test/image.jpg" }),
    image(),
    image(),
    ...Array.from({ length: 10 }, (_, index) => image({ id: String(2000 + index) })),
  ] });
  assert.equal(posts.length, 6);
  assert.equal(new Set(posts.map((post) => post.id)).size, 6);
  assert.equal(posts[0].id, "1001");
});

test("requests only the configured account, keeps the token in a header and returns no provider metadata", async () => {
  const config = getInstagramConfig(environment);
  let requestedUrl;
  let requestedOptions;
  const posts = await fetchInstagramPosts(config, async (url, options) => {
    requestedUrl = new URL(url);
    requestedOptions = options;
    return Response.json({ data: [image()], access_token: secret, paging: { next: secret } });
  });
  assert.equal(requestedUrl.origin, "https://graph.instagram.com");
  assert.equal(requestedUrl.pathname, "/v27.0/17841400000000000/media");
  assert.equal(requestedUrl.searchParams.get("limit"), "6");
  assert.ok(requestedUrl.searchParams.get("fields").includes("children{media_type,media_url,thumbnail_url}"));
  assert.equal(requestedUrl.toString().includes(secret), false);
  assert.equal(new Headers(requestedOptions.headers).get("authorization"), `Bearer ${secret}`);
  assert.equal(requestedOptions.redirect, "error");
  assert.equal(requestedOptions.next.revalidate, 300);
  assert.ok(requestedOptions.signal instanceof AbortSignal);
  assert.equal(JSON.stringify(posts).includes(secret), false);
});

test("supports the explicitly selected Facebook host and API version", async () => {
  const config = getInstagramConfig({ ...environment, INSTAGRAM_API_HOST: "graph.facebook.com", INSTAGRAM_API_VERSION: "v26.0" });
  let requestedUrl;
  const posts = await fetchInstagramPosts(config, async (url) => {
    requestedUrl = new URL(url);
    return Response.json({ data: [] });
  });
  assert.equal(requestedUrl.origin, "https://graph.facebook.com");
  assert.equal(requestedUrl.pathname, "/v26.0/17841400000000000/media");
  assert.deepEqual(posts, []);
});

test("sanitizes HTTP, JSON, provider and network failures", async () => {
  const failedFetches = [
    async () => new Response(`access_token=${secret}`, { status: 401 }),
    async () => new Response(`invalid JSON ${secret}`, { status: 200 }),
    async () => Response.json({ data: [], error: { message: secret } }),
    async () => Response.json({ unexpected: secret }),
    async () => { throw new Error(`Request failed with Bearer ${secret}`); },
    async () => { throw new DOMException(`Timeout with ${secret}`, "TimeoutError"); },
  ];
  for (const fetcher of failedFetches) {
    await assert.rejects(fetchInstagramPosts(getInstagramConfig(environment), fetcher), (error) => {
      assert.equal(error.message, "Instagram feed unavailable");
      assert.equal(error.cause, undefined);
      assert.equal(error.stack.includes(secret), false);
      return true;
    });
  }
});

test("bounds the provider request with an eight-second abort signal", async (context) => {
  const controller = new AbortController();
  let timeout;
  context.mock.method(AbortSignal, "timeout", (milliseconds) => {
    timeout = milliseconds;
    return controller.signal;
  });
  await fetchInstagramPosts(getInstagramConfig(environment), async (_url, options) => {
    assert.equal(options.signal, controller.signal);
    return Response.json({ data: [] });
  });
  assert.equal(timeout, 8000);
});

test("mixed albums keep signed video clips in order, with safe covers", () => {
  const cover = "https://scontent.fbcdn.net/cover.jpg";
  const first = "https://video.fbcdn.net/clip?signature=temporary";
  const second = "https://scontent.cdninstagram.com/another.mp4";
  const [album] = normalizeInstagramPosts({ data: [image({
    media_type: "CAROUSEL_ALBUM",
    children: { data: [
      { media_type: "IMAGE", media_url: cover },
      { media_type: "VIDEO", media_url: first, thumbnail_url: "https://bad.example/image" },
      { media_type: "VIDEO", media_url: "https://bad.example/file.mp4" },
      null,
      { media_type: "VIDEO", media_url: second, thumbnail_url: cover },
    ] },
  })] });
  assert.deepEqual(album.clips, [{ url: first, poster: cover }, { url: second, poster: cover }]);
  assert.equal(album.imageUrl, cover);
});
