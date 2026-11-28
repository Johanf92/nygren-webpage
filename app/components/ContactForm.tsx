"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { caroline } from "../data/caroline";

const fieldClassName =
  "mt-2 w-full rounded-xl border border-ink/35 bg-white px-4 py-3.5 text-ink " +
  "placeholder:text-muted-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mur";

type FormStatus = { type: "success" | "error"; message: string } | null;

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<FormStatus>(null);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          website: data.get("website"),
        }),
      });
      const result: { message?: string } = await response.json();

      if (!response.ok) throw new Error(result.message || "Kunne ikke sende meldingen.");

      form.reset();
      setStatus({ type: "success", message: "Takk! Meldingen er sendt til Caroline." });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Noe gikk galt. Prøv igjen senere.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={sendMessage} className="mt-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold">Navn</label>
          <input id="name" name="name" autoComplete="name" required minLength={2} maxLength={100} className={fieldClassName} placeholder="Ditt navn" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold">E-postadresse</label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className={fieldClassName} placeholder="din@epost.no" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold">Hva kan jeg hjelpe deg med?</label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          rows={6}
          maxLength={2000}
          aria-describedby="message-help"
          className={fieldClassName + " resize-y"}
          placeholder="Skriv meldingen din her …"
        />
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label htmlFor="website">Nettside</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <p id="message-help" className="text-sm leading-6 text-muted-ink">
        Ikke skriv sensitive helseopplysninger her. Ønsker du å bestille time, bruker du Timma.
      </p>

      <button
        type="submit"
        disabled={sending}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-mur px-6 py-3 font-semibold text-paper transition-colors hover:bg-mur-dark disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mur sm:w-auto"
      >
        <Send aria-hidden="true" className="size-4" />
        {sending ? "Sender melding …" : "Send melding"}
      </button>

      {status && (
        <div
          role="status"
          aria-live="polite"
          className={"flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 " + (status.type === "success" ? "border-mur/30 bg-sand" : "border-ink/30 bg-paper")}
        >
          {status.type === "success" && <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-mur" />}
          <div>
            <p>{status.message}</p>
            {status.type === "error" && (
              <p className="mt-2">
                Du kan også skrive til{" "}
                <a className="font-semibold underline" href={"mailto:" + caroline.email}>{caroline.email}</a>.
              </p>
            )}
          </div>
        </div>
      )}
    </form>
  );
}
