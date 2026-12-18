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

Opprett `.env.local` i prosjektroten hvis du vil teste integrasjonene lokalt. I Netlify eller Vercel legger du verdiene under **Environment Variables** for hvert aktuelt miljø. Hold nøklene utenfor Git.

| Integrasjon | Påkrevd | Valgfritt |
| --- | --- | --- |
| Instagram | `INSTAGRAM_API_HOST`, `INSTAGRAM_USER_ID`, `INSTAGRAM_ACCESS_TOKEN` | `INSTAGRAM_API_VERSION` (standard `v27.0`), `NEXT_PUBLIC_INSTAGRAM_URL` (offentlig profillenke) |
| Resend | `RESEND_API_KEY` | `RESEND_FROM_EMAIL` (verifisert avsenderadresse) |

- [Instagram-oppsett](INSTAGRAM-OPPSETT.md). Hvis `NEXT_PUBLIC_INSTAGRAM_URL` allerede er satt, overstyrer den profillenken i karusellen. Videokort har en lenke til originalinnlegget ved avspillingsfeil.
- [Kontaktskjema](app/api/contact/route.ts). Resend bruker `RESEND_API_KEY` og sender til e-postadressen i `business.ts`. I testoppsettet må denne samsvare med Resend-kontoen. Kundens adresse settes som svaradresse.

## Test og publisering

Jobb i `develop` og kontroller forhåndsvisningen før du slår sammen med `main`. Den opprinnelige nettsiden ligger på `archive/old-website`.

```sh
npm test
npm run build
npm run typecheck
npm start
```

Kjør `node --test tests/headers.test.mjs` i et annet terminalvindu mens serveren kjører. Kontroller mobilmenyen, prisene, «Les mer», Timma, gavekort, kart, Instagram og kontakt på mobil og PC.

## Før dere flytter domenet

På Netlify og Vercel må `RESEND_API_KEY` være satt for Production. Uten nøkkel viser kontaktsiden en melding om at skjemaet er stengt. En endring i miljøvariabler krever ny utrulling. Uten `RESEND_FROM_EMAIL` bruker skjemaet Resends testavsender, som bare kan sende til kontoeieren. Test fra prosjektets nettadresse og sjekk at Caroline mottar meldingen og kan svare kunden.

1. Verifiser avsenderdomenet i Resend. Sett `RESEND_FROM_EMAIL` til en adresse på det verifiserte domenet, uten visningsnavn. Mottakeren kan fortsatt være Gmail.
2. Koble domenet til valgt leverandør når dere er klare. Kontroller begge domenevariantene, kontaktskjemaet, Instagram og Timma.
3. Kontroller at `carolinenygren.no` videresendes til `www.carolinenygren.no` hos leverandøren. Sjekk `/sitemap.xml` og den gamle lenken `/massasje/caroline/`. Bare produksjon på eget domene åpnes for indeksering. Netlify-adresser, Vercel-adresser og localhost beholder `noindex`.
