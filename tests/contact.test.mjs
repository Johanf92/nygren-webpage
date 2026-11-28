import assert from "node:assert/strict";
import test from "node:test";
import { validateContactMessage, formatContactEmail, safeSender } from "../app/lib/contact.ts";

const message = {
  name: "Kari Nordmann",
  email: "kari@example.com",
  message: "Jeg har et spørsmål om åpningstidene.",
};

test("accepts valid contact form data and trims whitespace", () => {
  const parsed = validateContactMessage({
    name: "  Kari Nordmann ",
    email: " kari@example.com ",
    message: " Jeg har et spørsmål om åpningstidene. ",
  });
  assert.deepEqual(parsed, message);
  const text = formatContactEmail(parsed);
  assert.ok(text.includes("Kari Nordmann"));
  assert.ok(text.includes("kari@example.com"));
  assert.ok(text.includes(message.message));
});

test("rejects incomplete, excessive or malformed inputs", () => {
  const bad = [
    null,
    [],
    {},
    { ...message, name: "A" },
    { ...message, name: "X\nBcc: someone@example.com" },
    { ...message, email: "invalid" },
    { ...message, email: "x".repeat(201) + "@example.com" },
    { ...message, message: "kort" },
    { ...message, message: "x".repeat(2001) },
  ];
  for (const value of bad) assert.equal(validateContactMessage(value), null);
});

test("only accepts configured sender addresses without header injection", () => {
  assert.equal(safeSender("Nygren Massasje <kontakt@example.com>"), "Nygren Massasje <kontakt@example.com>");
  assert.equal(safeSender("kontakt@example.com"), "kontakt@example.com");
  for (const value of [undefined, "", "bad", "a@example.com\nBcc: x@example.com"]) {
    assert.equal(safeSender(value), null);
  }
});
