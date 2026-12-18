// Run against the local production build with npm start on port 5173.
import test from "node:test";
import assert from "node:assert/strict";

const origin = "http://127.0.0.1:5173";
test("pages use independent nonces and framing protection", async () => {
  const used = new Set();
  for (const path of ["/", "/kontakt?emne=gavekort", "/kontakt", "/personvern", "/"]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200);
    const { headers } = response;
    assert.equal(headers.get("x-content-type-options"), "nosniff");
    assert.equal(headers.get("x-frame-options"), "DENY");
    assert.equal(
      headers.get("referrer-policy"),
      "strict-origin-when-cross-origin",
    );
    assert.match(headers.get("permissions-policy"), /camera=\(\)/);
    assert.equal(headers.has("x-powered-by"), false);
    assert.match(headers.get("cache-control"), /no-store/);
    const policy = headers.get("content-security-policy");
    assert.match(policy, /frame-ancestors 'none'/);
    assert.match(policy, /object-src 'none'/);
    const scripts = policy
      .split(";")
      .find((rule) => rule.trim().startsWith("script-src "));
    assert.doesNotMatch(scripts, /unsafe-inline|unsafe-eval/);
    const nonce = scripts.match(/'nonce-([^']+)'/)[1];
    assert.ok(!used.has(nonce));
    used.add(nonce);
    const html = await response.text();
    assert.ok(html.includes('nonce="' + nonce + '"'));
    assert.match(html, /name="robots" content="noindex, nofollow"/);
    assert.match(html, /property="og:locale" content="nb_NO"/);
    const titles = {
      "/": /<title>Nygren Massasje [|] Tønsberg<\/title>/,
      "/kontakt": /<title>Kontakt Caroline/,
      "/personvern": /<title>Personvern/,
    };
    assert.match(html, titles[new URL(path, origin).pathname]);
    assert.match(html, /<footer[\s\S]*href="\/personvern">Personvern<\/a>/);
    if (path.startsWith("/kontakt")) {
      assert.match(html, /<form[\s\S]*href="\/personvern"[^>]*>Les om personvern<\/a>/);
    }
    assert.match(html, /name="description" content="[^"]+"/);
  }
});

test("canonical URLs, sitemap and legacy Caroline link", async () => {
  const site = "https://www.carolinenygren.no";
  const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
  const robots = await (await fetch(origin + "/robots.txt")).text();
  assert.ok(robots.includes("Sitemap: " + site + "/sitemap.xml"));
  for (const path of ["/", "/kontakt", "/personvern"]) {
    const html = await (await fetch(origin + path)).text();
    assert.ok(html.includes('rel="canonical" href="' + site + path + '"'));
    assert.ok(sitemap.includes("<loc>" + site + path + "</loc>"));
  }
  const old = await fetch(origin + "/massasje/caroline", { redirect: "manual" });
  assert.equal(old.status, 308);
  assert.equal(old.headers.get("location"), "/#om");
});
