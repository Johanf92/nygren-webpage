import Link from "next/link";
import type { Metadata } from "next";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import BrandWordmark from "../components/BrandWordmark";
import ContactForm from "../components/ContactForm";
import { caroline } from "../data/caroline";

export const metadata: Metadata = {
  title: "Kontakt | Nygren Massasje",
  description: "Kontakt Caroline hos Nygren Massasje på Tolvsrød Torg i Tønsberg. Still spørsmål om massasje og behandlinger, eller bestill time.",
  alternates: { canonical: "/kontakt" },
  openGraph: { title: "Kontakt Caroline | Nygren Massasje", url: "/kontakt" },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-paper px-5 pb-20 text-ink sm:px-8">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-5 py-7">
        <Link href="/" aria-label="Nygren Massasje – forsiden" className="text-mur">
          <BrandWordmark />
        </Link>
        <Link href="/" className="py-3 text-sm underline underline-offset-4">
          ← Til forsiden
        </Link>
      </header>

      <div className="mx-auto mt-10 grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-mur">Nygren Massasje</p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.05] tracking-[-0.035em] sm:text-6xl">Kontakt Caroline</h1>
          <p className="mt-6 text-lg leading-8 text-muted-ink">
            Har du spørsmål om behandlingene eller besøket ditt? Send meg en henvendelse.
          </p>
          <a
            href={`mailto:${caroline.email}`}
            className="mt-6 inline-flex items-center gap-3 break-all py-2 font-semibold text-mur underline underline-offset-4"
          >
            <Mail aria-hidden="true" className="size-5 shrink-0" />
            {caroline.email}
          </a>
          <p className="mt-5 flex items-center gap-2 leading-7"><MapPin aria-hidden="true" className="size-5 shrink-0 text-mur" /> Du finner meg på {caroline.location}.</p>
          <Link href="/#finn-frem" className="inline-block py-3 text-mur underline underline-offset-4">
            Se lokasjon og parkering
          </Link>

          <div className="mt-8 rounded-2xl bg-sand p-6">
            <h2 className="font-serif text-2xl">Ønsker du en time?</h2>
            <p className="mt-3 leading-7 text-muted-ink">
              Se ledige timer og bestill direkte i Timma.
            </p>
            <Link
              href="/bestill"
              className="mt-5 inline-block rounded-full bg-mur px-6 py-3 font-semibold text-paper hover:bg-mur-dark"
            >
              Bestill time <ArrowUpRight aria-hidden="true" className="ml-1 inline size-4" />
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-ink/20 bg-sand/25 p-6 shadow-[0_16px_50px_rgba(48,40,35,0.04)] sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-mur">Send en melding</p>
          <h2 className="mt-3 font-serif text-4xl tracking-[-0.025em]">Din henvendelse</h2>
          <p className="mt-3 text-sm leading-6 text-muted-ink">Fyll ut skjemaet, så får Caroline meldingen direkte på e-post.</p>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
