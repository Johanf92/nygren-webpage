export type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

export function validateContactMessage(value: unknown): ContactMessage | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const fields = value as Record<string, unknown>;
  if (typeof fields.name !== "string" || typeof fields.email !== "string" || typeof fields.message !== "string") return null;

  const name = fields.name.trim();
  const email = fields.email.trim();
  const message = fields.message.trim();

  if (name.length < 2 || name.length > 100 || /[\r\n<>]/.test(name)) return null;
  if (email.length > 200 || !EMAIL_PATTERN.test(email)) return null;
  if (message.length < 10 || message.length > 2000) return null;

  return { name, email, message };
}

export function formatContactEmail(contact: ContactMessage): string {
  return [
    "Ny henvendelse fra kontaktskjemaet på Nygren Massasje",
    "",
    `Navn: ${contact.name}`,
    `E-post: ${contact.email}`,
    "",
    "Melding:",
    contact.message,
  ].join("\n");
}

export function safeSender(value: string | undefined): string | null {
  const sender = value?.trim() ?? "";
  // Sender is set by the site owner, never by the visitor.
  if (!sender || /[\r\n]/.test(sender)) return null;
  if (!/^(?:[^<>\r\n]+ <)?[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+>?$/.test(sender)) return null;
  return sender;
}
