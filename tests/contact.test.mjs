import { readFile } from "node:fs/promises";
import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/contact/route.ts";

const origin = "https://example.test";
const fields = { topic: "Gavekort", person: "Ola", email: "ola@example.test", message: "Hei <Caroline>", website: "" };
function send(data = fields, source = origin) {
  return POST(new Request(origin + "/api/contact", {
    method: "POST", headers: { host: "example.test", origin: source, "content-type": "application/json" },
    body: JSON.stringify(data)
  }));
}
test("contact preview", async t => {
  delete process.env.RESEND_API_KEY;
  process.env.VERCEL_ENV = "preview";
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, opts) => {
    calls.push({url, opts});
    return calls.length === 1 ? Response.json({ error: "internal details" }, { status: 403 }) : Response.json({id:"test"});
  });
  assert.equal((await send()).status,503);
  process.env.RESEND_API_KEY = "test-only";
  assert.equal((await send(fields, "https://other.test")).status,403);
  for (const change of [{website:"spam"}, {email:"not-an-address"},{topic:"other"},{message:" "},{message:"x".repeat(651)}]) {
    assert.equal((await send({...fields,...change})).status,400);
  }
  assert.equal(calls.length,0);
  const failure = await send();
  assert.equal(failure.status,502);
  assert.deepEqual(await failure.json(), {ok:false});
  assert.equal((await send({...fields,to:"other@example.test"})).status,200);
  const {url,opts} = calls[1];
  assert.equal(url,"https://api.resend.com/emails");
  assert.equal(opts.headers["Idempotency-Key"],calls[0].opts.headers["Idempotency-Key"]);
  const mail = JSON.parse(opts.body);
  assert.deepEqual(mail.to,["bedrehverdagnygren@gmail.com"]);
  assert.equal(mail.reply_to,fields.email);
  assert.ok(mail.html.includes("&lt;Caroline&gt;"));
  for (let i=0;i<3;i++) assert.equal((await send()).status,200);
  assert.equal((await send()).status,429);
  process.env.VERCEL_ENV="production";
  assert.equal((await send()).status,503);
});

test("Contact links and form submissions stay in the browser", async () => {
  for (const path of ["app/design-v27/content.ts", "app/kontakt/page.tsx", "app/components/ContactForm.tsx", "public/design-v27/interactions.js"]) {
    const source = await readFile(new URL("../" + path, import.meta.url), "utf8");
    assert.doesNotMatch(source, /mailto:/i, path);
  }
});
