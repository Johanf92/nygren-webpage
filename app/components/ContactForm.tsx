"use client";

import { useRef, useState, type FormEvent } from "react";
import { caroline } from "../data/caroline";
import { sendContactRequest } from "../kontakt/actions";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const sending = useRef(false);

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    sending.current = true;
    setStatus("sending");

    try {
      const result = await sendContactRequest(data);
      if (result.ok) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  const field = "mt-2 w-full rounded-xl border border-ink/25 bg-white px-4 py-3 text-ink focus:outline-2 focus:outline-offset-2 focus:outline-mur";

  return (
    <form onSubmit={submitRequest} className="mt-8 space-y-6">
      <fieldset disabled={status === "sending"} className="min-w-0 space-y-6">
        <label className="block font-medium" htmlFor="name">
          Navn
          <input id="name" name="name" autoComplete="name" required maxLength={100} className={field} />
        </label>
        <label className="block font-medium" htmlFor="email">
          E-post
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className={field} />
        </label>
        <label className="block font-medium" htmlFor="message">
          Hva lurer du på?
          <textarea id="message" name="message" required rows={6} maxLength={2000} aria-describedby="message-help" className={field} />
        </label>
        <div hidden>
          <label htmlFor="website">Nettsted</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <p id="message-help" className="text-sm leading-6 text-muted-ink">Unngå å skrive sensitive helseopplysninger her.</p>
        <button type="submit" className="min-h-12 rounded-full bg-mur px-6 py-3 font-semibold text-paper hover:bg-mur-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mur disabled:opacity-70">
          {status === "sending" ? "Sender …" : "Send forespørsel"}
        </button>
      </fieldset>
      <div role="status">
        {status === "sent" && <p className="rounded-xl bg-sand p-4 leading-7">Takk! Forespørselen din er sendt.</p>}
        {status === "error" && (
          <p className="rounded-xl bg-sand p-4 leading-7">
            Vi kunne ikke bekrefte at forespørselen ble sendt. Teksten din er beholdt. Prøv igjen, eller send e-post til{" "}
            <a className="break-all underline" href={`mailto:${caroline.email}`}>{caroline.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
