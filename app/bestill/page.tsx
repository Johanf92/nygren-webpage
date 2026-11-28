import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays } from "lucide-react";
import BrandWordmark from "../components/BrandWordmark";

export const metadata: Metadata = {
  title: "Bestill time | Nygren Massasje",
  description: "Bestill massasje og velværebehandling hos Caroline Nygren på Tolvsrød Torg i Tønsberg. Velg behandling og finn ledig time i Timma.",
  alternates: { canonical: "/bestill" },
  openGraph: { title: "Bestill time | Nygren Massasje", url: "/bestill" },
};

const timmaUrl =
  process.env.NEXT_PUBLIC_TIMMA_URL || "https://bestill.timma.no/reservation/bedrehverdag";

// Use the URL from Timma Pro's official "Embed" snippet, not the normal booking URL.
const embedUrl = process.env.NEXT_PUBLIC_TIMMA_EMBED_URL?.trim();

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="border-b border-ink/10 bg-paper">
        <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-12">
          <Link href="/" aria-label="Nygren Massasje – forsiden" className="text-mur">
            <BrandWordmark />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4 hover:text-mur focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Til forsiden
          </Link>
        </div>
      </header>

      <div className="bg-sand px-5 pb-14 pt-14 sm:px-8 lg:px-12 lg:pb-16 lg:pt-20">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-mur">
            Nygren Massasje · Tolvsrød Torg
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.05] tracking-[-0.035em] sm:text-6xl">
            Finn en time som passer.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-ink">
            Velg en behandling og se ledige tider hos Caroline.
          </p>
        </div>
      </div>

      <section aria-label="Timebestilling" className="px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-5xl">
          {embedUrl ? (
            <div className="overflow-hidden rounded-[1.75rem] border border-ink/15 bg-white shadow-[0_16px_50px_rgba(48,40,35,0.05)]">
              <iframe
                title="Bestill behandling hos Nygren Massasje via Timma"
                src={embedUrl}
                loading="eager"
                referrerPolicy="strict-origin-when-cross-origin"
                className="block h-[760px] min-h-[65dvh] w-full border-0 sm:h-[850px]"
              />
            </div>
          ) : (
            <div className="mx-auto flex max-w-2xl flex-col items-center rounded-[1.75rem] border border-ink/15 bg-sand/35 px-6 py-12 text-center sm:px-12">
              <CalendarDays aria-hidden="true" className="size-9 text-mur" />
              <h2 className="mt-5 font-serif text-3xl">Bestill din behandling</h2>
              <p className="mt-4 max-w-md text-base leading-7 text-muted-ink">
                Nettbookingen håndteres av Timma. Her kan du velge behandling og finne en ledig time.
              </p>
              <a
                href={timmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-mur px-7 py-3 font-semibold text-paper transition hover:bg-mur-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mur"
              >
                Åpne timebestilling
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          )}

          {embedUrl && (
            <p className="mt-6 text-center text-sm leading-6 text-muted-ink">
              Får du ikke opp bestillingen?{" "}
              <a className="font-semibold underline underline-offset-4 hover:text-mur" href={timmaUrl} target="_blank" rel="noopener noreferrer">
                Åpne Timma i et nytt vindu
              </a>.
            </p>
          )}

          <div className="mt-10 text-center">
            <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-mur underline underline-offset-4">
              <ArrowLeft aria-hidden="true" className="size-4" />
              Tilbake til Nygren Massasje
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
