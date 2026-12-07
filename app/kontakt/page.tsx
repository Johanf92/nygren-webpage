import { ArrowLeft, ArrowUpRight, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BrandWordmark from "../components/BrandWordmark";
import ContactForm from "../components/ContactForm";
import { caroline } from "../data/caroline";

export const metadata: Metadata = {
  title: "Kontakt | Nygren Massasje",
  description: "Ta kontakt med Caroline hos Nygren Massasje på Tolvsrød Torg.",
};

export default function ContactPage() {
  const bookingUrl = process.env.NEXT_PUBLIC_TIMMA_URL ?? "https://bestill.timma.no/reservation/bedrehverdag";

  return (
    <main className="flex min-h-screen flex-col bg-sand text-ink">
      <header className="border-b border-ink/10 bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <Link href="/" aria-label="Nygren Massasje – forsiden" className="min-w-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mur">
            <BrandWordmark className="max-w-full" />
          </Link>
          <Link href="/" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-ink/15 px-3 text-sm font-medium transition hover:bg-leire focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mur sm:px-4">
            <ArrowLeft aria-hidden="true" className="size-4" /> Til forsiden
          </Link>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl items-start gap-8 px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-7 lg:pb-24 lg:pt-20">
        <section aria-labelledby="contact-title" className="min-w-0">
          <h1 id="contact-title" className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.035em]">Kontakt Caroline</h1>
          <p className="mt-4 max-w-md text-lg leading-8 text-muted-ink">Har du spørsmål om behandlingene eller besøket ditt? Send meg gjerne en melding.</p>

          <div className="mt-7 divide-y divide-ink/10 rounded-2xl border border-mur/15 bg-paper/75 px-4 sm:px-5">
            <a href={`mailto:${caroline.email}`} className="group flex min-h-16 items-center gap-3 py-3 focus-visible:outline-2 focus-visible:outline-mur">
              <Mail aria-hidden="true" className="size-5 shrink-0 text-mur" />
              <span className="min-w-0">
                <span className="block text-sm font-semibold">E-post</span>
                <span className="block break-all text-sm text-muted-ink group-hover:underline">{caroline.email}</span>
              </span>
            </a>
            <Link href="/#finn-frem" className="group flex min-h-16 items-center gap-3 py-3 focus-visible:outline-2 focus-visible:outline-mur">
              <MapPin aria-hidden="true" className="size-5 shrink-0 text-mur" />
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{caroline.location}</span>
                <span className="block text-sm text-muted-ink group-hover:underline">Se veibeskrivelse og parkering</span>
              </span>
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <p className="text-sm text-muted-ink">Se ledige timer i Timma.</p>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-mur px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-mur-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mur"
            >
              Bestill time <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </section>

        <section aria-labelledby="message-title" className="min-w-0 rounded-[2rem] border border-mur/20 bg-paper p-5 shadow-[0_12px_28px_-10px_rgba(77,46,30,0.18)] sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:p-10">
          <h2 id="message-title" className="font-serif text-3xl tracking-[-0.02em] sm:text-4xl">Din henvendelse</h2>
          {process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL ? (
            <ContactForm />
          ) : (
            <div className="mt-6 space-y-4">
              <p className="leading-7 text-muted-ink">Kontaktskjemaet er under klargjøring. Du kan gjerne sende Caroline en e-post.</p>
              <a
                href={`mailto:${caroline.email}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-mur px-5 py-3 font-semibold text-paper transition hover:bg-mur-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mur"
              >
                <Mail aria-hidden="true" className="size-4" /> Send e-post til Caroline
              </a>
            </div>
          )}
        </section>

        {caroline.portrait && (
          <div className="relative aspect-[2/1] overflow-hidden rounded-[2rem] border border-mur/20 bg-leire shadow-[0_12px_28px_-10px_rgba(77,46,30,0.22)] lg:col-start-1 lg:row-start-2">
            <Image
              src={caroline.portrait}
              alt="Caroline Nygren i behandlingsrommet"
              fill
              sizes="(min-width: 1152px) 465px, (min-width: 1024px) 41vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
              className="object-cover object-[center_23%]"
            />
          </div>
        )}
      </div>
      <footer className="mt-auto bg-ink px-5 py-8 text-paper/75 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <Link href="/" aria-label="Nygren Massasje – forsiden" className="self-start rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper">
            <BrandWordmark light />
          </Link>
          <a href={`mailto:${caroline.email}`} className="break-all underline-offset-4 hover:text-paper hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper">{caroline.email}</a>
          <p>© {new Date().getFullYear()} Caroline Nygren</p>
        </div>
      </footer>
    </main>
  );
}
