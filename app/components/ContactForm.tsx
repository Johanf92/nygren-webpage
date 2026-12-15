"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { caroline } from "../data/caroline";

const topics = ["Behandling", "Gavekort", "Annet"];
const gift = "Hei Caroline! Jeg ønsker å kjøpe et gavekort. ";
const treatment = "Hei Caroline! Jeg har et spørsmål om behandling. ";

export default function ContactForm({ preview = false }: { preview?: boolean }) {
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState(false);
  const sending = useRef(false);

  function select(value: string) {
    if (sending.current) return;
    setTopic(value);
    setNotice("");
    setMessage(old => old && old !== gift && old !== treatment ? old :
      value === "Gavekort" ? gift : value === "Behandling" ? treatment : "");
  }
  useEffect(() => {
    const link = document.getElementById("ask");
    const ask = () => select("Gavekort");
    link?.addEventListener("click", ask);
    return () => link?.removeEventListener("click", ask);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    sending.current = true;
    setBusy(true);
    setNotice("");
    setError(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data), signal: AbortSignal.timeout(15000),
      });
      if (response.ok && (await response.json()).ok === true) {
        form.reset();
        setMessage("");
        setTopic(topics[0]);
        setNotice("Takk! Meldingen er sendt til Caroline.");
      } else {
        setError(true);
        setNotice(response.status === 429 ? "For mange forsøk. Vent litt eller skriv til " + caroline.email :
          response.status === 400 ? "Sjekk navn, e-postadresse og melding." :
          "Kunne ikke bekrefte sendingen. Prøv igjen eller skriv til " + caroline.email);
      }
    } catch {
      setError(true);
      setNotice("Kunne ikke bekrefte sendingen. Prøv igjen eller skriv til " + caroline.email);
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }

  const field = preview ? "" : "mt-2 w-full rounded-xl border border-ink/25 bg-white px-4 py-3";
  return <form method="post" onSubmit={submit} onInput={() => setNotice("")}
      className={preview ? "" : "mt-8 grid gap-5"} aria-busy={busy}>
    <fieldset disabled={busy}>
      <legend>Hva gjelder det?</legend>
      <div className={preview ? "topics" : "mt-2 flex flex-wrap gap-4"}>
        {topics.map(value => <label key={value}>
          <input type="radio" name="topic" value={value} checked={topic === value} onChange={() => select(value)} />
          <span>{value}</span>
        </label>)}
      </div>
    </fieldset>
    <label hidden aria-hidden="true">Nettside<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <div className={preview ? "fields" : "grid gap-5"}>
      <label>Navn<input className={field} id="contact-name" name="person" autoComplete="name" placeholder="Ditt navn" required maxLength={80} readOnly={busy} /></label>
      <label>E-post<input className={field} name="email" type="email" autoComplete="email" placeholder="din@epost.no" required maxLength={160} readOnly={busy} /></label>
    </div>
    <label>Melding<textarea className={field} name="message" required maxLength={650} rows={4} placeholder="Hva lurer du på?" value={message} onChange={e => setMessage(e.target.value)} readOnly={busy} /></label>
    <small>Caroline svarer på e-post. Unngå å skrive helseopplysninger i meldingen.</small>
    <button type="submit" disabled={busy} className={preview ? "book" : "rounded-full bg-mur px-6 py-3 text-white"}>
      {busy ? "Sender …" : "Send melding"}
    </button>
    <small role="status" aria-live="polite" className={error ? "notice error" : "notice"}>{notice}</small>
  </form>;
}
