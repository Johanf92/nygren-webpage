# Nygren Massasje

Nettsiden til Nygren Massasje. Bygget med Next.js, React, TypeScript og Tailwind CSS.

## Kom i gang

Krever Node.js 22.13 eller nyere. Fram til `package-lock.json` er lagt inn i GitHub, brukes `npm install` ved første oppsett.

```bash
npm install
npm run dev
```

Åpne http://localhost:5173. Stopp serveren med Ctrl+C.

### Hent nye endringer

```bash
git status
git pull --ff-only
```

Hvis du har egne endringer i sporede filer, lagre eller commit dem før du henter nye.
`.env.local` ligger utenfor Git og blir ikke endret av en vanlig `git pull`.

## Hvor endrer jeg hva?

| Oppgave | Fil |
| --- | --- |
| Behandlingstekster, priser og varighet | `app/data/treatments.ts` |
| Om Caroline, kontaktopplysninger, parkering og kart | `app/data/caroline.ts` |
| Forsidens overskrifter, seksjoner, knapper og bunntekst | `app/page.tsx` |
| Behandlingskort og prisliste | `app/components/Treatments.tsx` |
| Instagram-karusell | `app/components/InstagramCarousel.tsx` |
| Instagram-henting på serveren | `app/lib/instagram.ts` og `app/api/instagram/route.ts` |
| Kontaktformular | `app/components/ContactForm.tsx` |
| Kontaktsidens layout og tekst | `app/kontakt/page.tsx` |
| Bestillingsside med valgfri Timma-iframe | `app/bestill/page.tsx` |
| Besøksseksjonen og kart | `app/components/Visit.tsx` |
| Farger, fonter og globale stiler | `app/globals.css` |
| Sidetittel og metabeskrivelse | `app/layout.tsx` |
| Bilder og logo | `public/images/` |

### Endre en pris eller tekst

Åpne `app/data/treatments.ts`. Endre bare relevant `name`, `description`, `longDescription`, `price` eller `duration`. Ikke endre `id` uten å oppdatere lenkene som bruker det.

### Endre farger

De navngitte fargene ligger øverst i `app/globals.css` under `@theme`.
Eksempel: `--color-mur` brukes som hovedfarge på knapper og flere lenker.
Prøv endringer lokalt og kontroller kontrast i tekst, felt og knapper.

### Bilder

Bildene ligger i `public/images/`. Når et bilde erstattes, behold filnavnet dersom den gamle stien skal brukes videre. Se `app/page.tsx` og `app/data/caroline.ts` for hvilke filer som brukes.

## Lokale innstillinger og sikkerhet

Kopier `.env.example` til `.env.local` første gang. Ikke overskriv en eksisterende `.env.local`.

```bash
cp .env.example .env.local
```

Legg inn faktiske Instagram-verdier i `.env.local`, **aldri** i koden, en commit, skjermbilder eller GitHub Actions-logger. `.gitignore` ekskluderer `.env.local`.

```bash
git check-ignore .env.local
git ls-files .env.local
```

Første kommando skal vise `.env.local`; andre skal ikke vise noe.

`NEXT_PUBLIC_`-variabler er synlige for besøkende og brukes **kun** til offentlige lenker. Instagram-tokenet skal alltid ha navnet `INSTAGRAM_ACCESS_TOKEN` uten dette prefikset.

For detaljer om Instagram, se [INSTAGRAM-OPPSETT.md](INSTAGRAM-OPPSETT.md).

## Sjekk før du pusher

```bash
npm run typecheck
npm run test:instagram
npm run test:contact
npm run build
```

Deretter: sjekk forsiden og kontaktsiden på både mobil og desktop, prøv Timma-lenkene, bla i Instagram-karusellen, og se at ingen horisontal scrollbar vises for hele siden.

Bruk `git status` før du committer. Midlertidige testfiler, spesielt `test-instagram.mjs`, skal ikke legges til Git.

## Timma-bestilling

Alle bestillingsknappene går til `/bestill`, som har Nygren-header og en lenke tilbake til forsiden. Fram til Timmas offisielle iframe-URL er konfigurert, viser siden en knapp som åpner Timma i en ny fane.

For å aktivere innebygging: Logg inn i Timma Pro og finn **Bedrift → Bedriftsinformasjon → Embed** under nettbookingen. Kopier URL-en fra `src`-attributtet i koden Timma gir dere, og legg den inn som `NEXT_PUBLIC_TIMMA_EMBED_URL` i `.env.local` og hostingens miljøvariabler. Ikke bruk vanlig bestillingslenke som iframe-URL uten å kontrollere at det er adressen Timma oppgir.

Timma opplyser at den integrerte versjonen kan sende kunden videre til Timma for å fullføre booking. Selve Timma-grensesnittet kan ikke styles gjennom CSS i vårt prosjekt. Endre fargetema i **Timma Pro → Bedrift → Innstillinger for nettbooking**. Timma anbefaler vanlig lenke for best opplevelse på mobil.

## Kontaktskjema

Kontaktsiden sender meldingen gjennom `app/api/contact/route.ts` via Resend. Ingen API-nøkkel sendes til nettleseren. Mottakeren er e-postadressen i `app/data/caroline.ts`; besøkendes e-post brukes som `reply_to`, slik at Caroline kan svare direkte.

1. Opprett en Resend-konto på https://resend.com og verifiser et domene du kontrollerer under Domains.
2. Opprett en API-nøkkel for e-postsending.
3. Legg `RESEND_API_KEY` og `CONTACT_FROM_EMAIL` (for eksempel `Nygren Massasje <kontakt@dittdomene.no>`) i `.env.local` og i hostingens servermiljø. Bruk en avsender på det verifiserte domenet.
4. Start utviklingsserveren på nytt og send en reell test fra `/kontakt`. Kontroller at meldingen kommer til Carolines innboks, at du kan svare direkte, og at feil vises tydelig.
5. Før offentlig drift: vurder en CAPTCHA/Turnstile-løsning med varig rate-limiter. Den innebygde enkle begrensningen er ikke tilstrekkelig mot målrettet spam på serverless hosting.

## Publisering

Prosjektet bruker en Next.js API-rute (`/api/instagram`) og kan derfor **ikke** kjøres uendret som en statisk side på GitHub Pages.

Et vanlig oppsett er GitHub for kildekoden og en Next.js-kompatibel hostingplattform, for eksempel Vercel:

1. Koble GitHub-repositoriet til hostingleverandøren.
2. Legg `INSTAGRAM_API_HOST`, `INSTAGRAM_API_VERSION`, `INSTAGRAM_USER_ID` og `INSTAGRAM_ACCESS_TOKEN` inn som hemmelige miljøvariabler i hostingens innstillinger.
3. Legg eventuelle `NEXT_PUBLIC_`-lenker inn som offentlige miljøvariabler.
4. Publiser, test `/api/instagram`, kontaktskjemaets faktiske e-postlevering, bilder, lenker og mobilvisning på det faktiske domenet.
5. Koble til eget domene og kontroller HTTPS, metainformasjon og tilgjengelighet.

Ingen hemmeligheter skal lastes opp fra `.env.local` til GitHub.

### Ting som må avklares før lansering

- Caroline må godkjenne behandlingsbeskrivelser, priser, faglige påstander og informasjon om klinikken.
- Fyll inn bekreftet gateadresse og postadresse i `app/data/caroline.ts`.
- Gavekortknappen bruker foreløpig Timma-bookingadressen som reserve. Sett riktig `NEXT_PUBLIC_GIFTCARD_URL` når den er bekreftet.
- Kontaktskjemaet har serverbasert innsending, men sender først når Resend er konfigurert. Det vil ellers vise en tydelig feilmelding og e-postlenke. Før publisering må et avsenderdomene verifiseres i Resend og `RESEND_API_KEY` samt `CONTACT_FROM_EMAIL` legges inn som hemmelige miljøvariabler. Test faktisk mottak og svaradresse. En honeypot og enkel minnebasert begrensning finnes, men for offentlig drift bør det også settes opp robust spam-/botbeskyttelse (f.eks. Turnstile og delt rate-limiter).
- Kontroller hvilken type Instagram-token som er opprettet, og hvordan den fornyes. Automatisk fornyelse er ikke implementert.
- Avspilling av Instagram-videoer skjer bare direkte dersom API-et returnerer en videoadresse. Andre videoer lenker tydelig til Instagram.

Ikke publiser før disse punktene er vurdert.
