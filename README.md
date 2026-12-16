# Nygren Massasje

Nettsiden er bygget med Next.js, TypeScript og Tailwind CSS. Forsiden ligger på `/` og kontaktskjemaet på `/kontakt`.

## Start lokalt

Bruk Node.js 24. Med nvm kan du kjøre `nvm install` i prosjektmappen for å bruke versjonen i `.nvmrc`.

```sh
npm ci
npm run dev
```

Åpne [localhost:5173](http://localhost:5173). Du kan redigere og se designet uten API-nøkler. Instagram viser da en profillenke, og skjemaet kan ikke sende e-post.

## Hvor endrer jeg innholdet?

| Endring | Fil |
| --- | --- |
| Behandlinger, priser, «Les mer» og Timma-kategorier | [treatments.ts](app/data/treatments.ts) |
| Tekster om Caroline, gavekort, parkering og kontakt | [content.ts](app/data/content.ts) |
| Adresse, e-post, Timma, Instagram og kartlenker | [business.ts](app/data/business.ts) |
| Rekkefølge på forsiden | [page.tsx](app/page.tsx) |
| Overskrifter, knapper og illustrasjoner | [Komponenter](app/components) |
| Kontaktside og skjema | [Kontaktside](app/kontakt/page.tsx) og [ContactForm.tsx](app/components/ContactForm.tsx) |
| Farger, typografi, mobilvisning og animasjoner | [globals.css](app/globals.css) |
| Logo og fotografier | [public/images](public/images) |

For å endre en pris finner du behandlingen i `treatments.ts` og skriver beløpet som et helt tall i `price`. Siden legger til tusenskille og «kr». Sjekk at prisen stemmer med Timma. Behold verdien i `timma` med mindre kategorilenken også er endret.

## Integrasjoner

Kopier `.env.example` til `.env.local` og fyll bare inn verdiene du trenger. Legg hemmelige verdier i Vercels miljøvariabler for riktig miljø. Hold dem utenfor Git og nettleserkoden.

- [Instagram-oppsett](INSTAGRAM-OPPSETT.md). Hvis `NEXT_PUBLIC_INSTAGRAM_URL` allerede er satt, overstyrer den profillenken i karusellen. Videokort har en lenke til originalinnlegget ved avspillingsfeil.
- [Kontaktskjema](app/api/contact/route.ts). Resend bruker `RESEND_API_KEY` og sender til e-postadressen i `business.ts`. I testoppsettet må denne samsvare med Resend-kontoen. Kundens adresse settes som svaradresse.

## Test og publisering

Jobb i `develop` og kontroller Vercel-forhåndsvisningen før du slår sammen med `main`. Den opprinnelige nettsiden ligger på `archive/old-website`.

```sh
npm test
npm run build
npm run typecheck
npm start
```

Kjør `node --test tests/headers.test.mjs` i et annet terminalvindu mens serveren kjører. Kontroller mobilmenyen, prisene, «Les mer», Timma, gavekort, kart, Instagram og kontakt på mobil og PC.

**Før første lansering** må dere verifisere avsenderdomenet i Resend, bruke en verifisert avsender, sette nøkkelen i produksjonsmiljøet og erstatte produksjonssperren i kontakt-API-et. Test at Caroline mottar meldingen og kan svare kunden. Oppdater også `robots` i [layout.tsx](app/layout.tsx) slik at produksjon kan indekseres. Frem til da gir kontakt-API-et status 503 i produksjon og sidene har `noindex`.
