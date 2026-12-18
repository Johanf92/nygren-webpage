import { readFile } from "node:fs/promises";
import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/contact/route.ts";

const origin = "https://example.test";
const fields = {
  topic: "Gavekort",
  person: "Ola",
  email: "ola@example.test",
  message: "Hei <Caroline>",
  website: "",
};
function send(data = fields, source = origin, headers = {}) {
  return POST(
    new Request(origin + "/api/contact", {
      method: "POST",
      headers: {
        ...headers,
        host: "example.test",
        origin: source,
        "content-type": "application/json",
      },
      body: JSON.stringify(data),
    }),
  );
}
test("contact delivery in preview and production", async (t) => {
  delete process.env.RESEND_FROM_EMAIL;
  delete process.env.RESEND_API_KEY;
  process.env.VERCEL_ENV = "preview";
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, opts) => {
    calls.push({ url, opts });
    return calls.length === 1
      ? Response.json({ error: "internal details" }, { status: 403 })
      : Response.json({ id: "test" });
  });
  assert.equal((await send()).status, 503);
  process.env.RESEND_API_KEY = "test-only";
  assert.equal((await send(fields, "https://other.test")).status, 403);
  for (const change of [
    { website: "spam" },
    { email: "not-an-address" },
    { topic: "other" },
    { message: " " },
    { message: "x".repeat(651) },
  ]) {
    assert.equal((await send({ ...fields, ...change })).status, 400);
  }
  assert.equal(calls.length, 0);
  const failure = await send();
  assert.equal(failure.status, 502);
  assert.deepEqual(await failure.json(), { ok: false });
  assert.equal(
    (await send({ ...fields, to: "other@example.test" })).status,
    200,
  );
  const { url, opts } = calls[1];
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(
    opts.headers["Idempotency-Key"],
    calls[0].opts.headers["Idempotency-Key"],
  );
  const mail = JSON.parse(opts.body);
  assert.deepEqual(mail.to, ["bedrehverdagnygren@gmail.com"]);
  assert.equal(mail.reply_to, fields.email);
  assert.ok(mail.html.includes("&lt;Caroline&gt;"));
  process.env.VERCEL_ENV = "production";
  assert.equal((await send()).status, 200);
  const productionMail = JSON.parse(calls.at(-1).opts.body);
  assert.equal(productionMail.from, "Nygren Massasje <onboarding@resend.dev>");
  assert.deepEqual(productionMail.to, mail.to);
  assert.equal(productionMail.reply_to, fields.email);
  process.env.RESEND_FROM_EMAIL = "kontakt@example.test";
  assert.equal((await send()).status, 200);
  assert.equal(
    JSON.parse(calls.at(-1).opts.body).from,
    "Nygren Massasje <kontakt@example.test>",
  );
  assert.equal((await send()).status, 200);
  assert.equal((await send()).status, 429);
  delete process.env.RESEND_API_KEY;
  assert.equal((await send()).status, 503);
});

test("Netlify limits each visitor separately using its own IP header", async (t) => {
  const previous = process.env.NETLIFY_CONTEXT;
  t.after(() => {
    if (previous === undefined) delete process.env.NETLIFY_CONTEXT;
    else process.env.NETLIFY_CONTEXT = previous;
    delete process.env.RESEND_API_KEY;
  });
  process.env.NETLIFY_CONTEXT = "production";
  process.env.RESEND_API_KEY = "test-only";
  t.mock.method(globalThis, "fetch", async () => Response.json({ id: "test" }));
  const visitor = { "x-nf-client-connection-ip": "192.0.2.1" };
  for (let i = 0; i < 5; i++) {
    assert.equal((await send(fields, origin, visitor)).status, 200);
  }
  const limited = await send(fields, origin, {
    ...visitor,
    "x-vercel-forwarded-for": "192.0.2.7",
  });
  assert.equal(limited.status, 429);
  const other = await send(fields, origin, {
    "x-nf-client-connection-ip": "192.0.2.2",
  });
  assert.equal(other.status, 200);
});

test("Contact links and form submissions stay in the browser", async () => {
  for (const path of [
    "app/components/Footer.tsx",
    "app/kontakt/page.tsx",
    "app/components/ContactForm.tsx",
  ]) {
    const source = await readFile(
      new URL("../" + path, import.meta.url),
      "utf8",
    );
    assert.doesNotMatch(source, /mailto:/i, path);
  }
});
