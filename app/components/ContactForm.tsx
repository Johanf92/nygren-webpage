"use client";

import { useRef, useState, type FormEvent } from "react";
import { business } from "../data/business";

const topics = ["Behandling", "Gavekort", "Annet"];
const gift = "Hei Caroline! Jeg ønsker å kjøpe et gavekort. ";
const treatment = "Hei Caroline! Jeg har et spørsmål om behandling. ";

export default function ContactForm({
  giftRequest = false,
  unavailable = false,
}: {
  giftRequest?: boolean;
  unavailable?: boolean;
}) {
  const [topic, setTopic] = useState(giftRequest ? "Gavekort" : topics[0]);
  const [message, setMessage] = useState(giftRequest ? gift : "");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState(false);
  const sending = useRef(false);

  function select(value: string) {
    if (sending.current || unavailable) return;
    setTopic(value);
    setNotice("");
    setMessage((old) =>
      old && old !== gift && old !== treatment
        ? old
        : value === "Gavekort"
          ? gift
          : value === "Behandling"
            ? treatment
            : "",
    );
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || unavailable) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    sending.current = true;
    setBusy(true);
    setNotice("");
    setError(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      if (response.ok && (await response.json()).ok === true) {
        form.reset();
        setMessage("");
        setTopic(topics[0]);
        setNotice("Takk! Meldingen er sendt til Caroline.");
      } else {
        setError(true);
        setNotice(
          response.status === 429
            ? "For mange forsøk. Vent litt eller skriv til " + business.email
            : response.status === 400
              ? "Sjekk navn, e-postadresse og melding."
              : "Kunne ikke bekrefte sendingen. Prøv igjen eller skriv til " +
                business.email,
        );
      }
    } catch {
      setError(true);
      setNotice(
        "Kunne ikke bekrefte sendingen. Prøv igjen eller skriv til " +
          business.email,
      );
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }

  return (
    <form
      method="post"
      onSubmit={submit}
      onInput={() => setNotice("")}
      aria-busy={busy}
    >
      <fieldset disabled={busy}>
        <legend>Hva gjelder det?</legend>
        <div className="topics">
          {topics.map((value) => (
            <label key={value}>
              <input
                type="radio"
                name="topic"
                value={value}
                checked={topic === value}
                onChange={() => select(value)}
              />
              <span>{value}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label hidden aria-hidden="true">
        Nettside
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="fields">
        <label>
          Navn
          <input
            id="contact-name"
            name="person"
            autoComplete="name"
            placeholder="Ditt navn"
            required
            maxLength={80}
            readOnly={busy}
          />
        </label>
        <label>
          E-post
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="din@epost.no"
            required
            maxLength={160}
            readOnly={busy}
          />
        </label>
      </div>
      <label>
        Melding
        <textarea
          name="message"
          required
          maxLength={650}
          rows={4}
          placeholder="Hva lurer du på?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          readOnly={busy}
        />
      </label>
      <small>
        Caroline svarer på e-post. Unngå å sende helseopplysninger.{" "}
        <a className="underline" href="/personvern">Les om personvern</a>.
      </small>
      <button type="submit" disabled={busy || unavailable} className="book">
        {busy ? "Sender …" : "Send melding"}
      </button>
      <small
        role="status"
        aria-live="polite"
        className={error ? "notice error" : "notice"}
      >
        {unavailable
          ? "Skjemaet er midlertidig stengt. Skriv til " + business.email
          : notice}
      </small>
    </form>
  );
}
