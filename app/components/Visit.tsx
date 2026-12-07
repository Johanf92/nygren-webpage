import { MapPin, SquareParking } from "lucide-react";
import { caroline } from "../data/caroline";

export default function Visit() {
  return (
    <section id="finn-frem" aria-labelledby="visit-heading" className="relative bg-sand px-5 py-20 text-ink sm:px-8 lg:px-12">
      <div aria-hidden="true" className="absolute inset-x-5 top-0 mx-auto h-px max-w-6xl bg-ink/15 sm:inset-x-8 lg:inset-x-12" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] lg:gap-14">
        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mur">Velkommen til</p>
          <h2 id="visit-heading" className="mt-4 font-serif text-4xl tracking-[-0.025em] sm:text-5xl">{caroline.location}</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted-ink">{caroline.locationText}</p>
          {caroline.directions && <p className="mt-4 whitespace-pre-line text-base leading-7 text-muted-ink">{caroline.directions}</p>}

          <div className="mt-8 border-t border-ink/15 pt-6">
            <h3 className="flex items-center gap-3 font-serif text-2xl">
              <SquareParking aria-hidden="true" className="size-5 shrink-0 text-muted-ink" />
              Parkering
            </h3>
            <dl className="mt-4 space-y-4 text-base leading-7">
              <div>
                <dt className="font-semibold">På torget</dt>
                <dd className="mt-1 text-muted-ink">{caroline.parking}</dd>
              </div>
              <div>
                <dt className="font-semibold">Gratis alternativer i nærområdet</dt>
                <dd className="mt-1 text-muted-ink">{caroline.parkingNearby}</dd>
              </div>
            </dl>
            <a href={caroline.parkingUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-muted-ink underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
              Parkeringsinformasjon hos Onepark
            </a>
          </div>
          <a href="/kontakt" className="mt-4 inline-flex min-h-11 items-center text-base font-medium text-ink underline underline-offset-4 hover:text-mur focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
            Trenger du hjelp til å finne frem? Kontakt Caroline
          </a>
        </div>

        <figure className="min-w-0 overflow-hidden rounded-3xl border border-mur/20 bg-paper shadow-[0_10px_22px_-6px_rgba(77,46,30,0.15)]">
          <iframe
            src={caroline.mapEmbedUrl}
            title="Google Maps: Nygren Massasje på Tolvsrød Torg"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="block h-72 w-full border-0 sm:h-80 lg:h-[23rem]"
          />
          <figcaption className="border-t border-ink/10 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted-ink" />
              <address className="text-base not-italic leading-7">
                <span className="font-semibold">{caroline.location}</span>
                {caroline.streetAddress && <span className="block text-muted-ink">{caroline.streetAddress}</span>}
                {caroline.postalAddress && <span className="block text-muted-ink">{caroline.postalAddress}</span>}
              </address>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href={caroline.directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full border border-ink/20 px-5 py-2 text-base font-semibold transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                Få veibeskrivelse
              </a>
              <a href={caroline.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-medium text-muted-ink underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                Åpne i Google Maps
              </a>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
