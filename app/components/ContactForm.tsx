"use client";

import { useState, type FormEvent } from "react";
import { caroline } from "../data/caroline";

const fieldClassName =
  "mt-2 w-full rounded-xl border border-ink/45 bg-white px-4 py-3 text-ink " +
  "placeholder:text-muted-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mur";

export default function ContactForm() {
  const [emailPrepared, setEmailPrepared] = useState(false);

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const message = String(form.get("message") ?? "");
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const body = `${message}\n\nNavn: ${name}\nE-post: ${email}`;

    const subject = encodeURIComponent("Henvendelse til Nygren Massasje");
    window.location.href = `mailto:${caroline.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    setEmailPrepared(true);
  }

  return (
    <form onSubmit={prepareEmail} className="mt-8 space-y-6">
      <div>
        <label htmlFor="name" className="block font-medium">Navn</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          maxLength={100}
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor="email" className="block font-medium">E-post</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor="message" className="block font-medium">Hva lurer du på?</label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={2000}
          aria-describedby="message-help"
          className={fieldClassName}
        />
      </div>

      <p id="message-help" className="text-sm leading-6 text-muted-ink">
        Bestill time i Timma. Unngå å skrive sensitive helseopplysninger her.
      </p>
      <p className="text-sm leading-6 text-muted-ink">
        Knappen åpner e-postprogrammet ditt med meldingen ferdig utfylt. Du sender den derfra.
      </p>

      <button
        type="submit"
        className="min-h-12 rounded-full bg-mur px-6 py-3 font-semibold text-paper hover:bg-mur-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mur"
      >
        Åpne e-post med meldingen
      </button>

      {emailPrepared && (
        <p role="status" className="rounded-xl bg-sand p-4 leading-7">
          Meldingen er ikke sendt fra nettsiden. Send den i e-postprogrammet ditt.
          Hvis ingenting åpnet seg, kan du kopiere teksten og sende til{" "}
          <a className="underline" href={`mailto:${caroline.email}`}>{caroline.email}</a>.
        </p>
      )}
    </form>
  );
}
