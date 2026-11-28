# Instagram på Nygren Massasje

## Hva som er klart

Nettsiden har en serverrute, `/api/instagram`, som henter inntil seks innlegg
fra den tilkoblede kontoen. Tilgangsnøkkelen blir på serveren. Karusellen viser
bilder, korte bildetekster når de finnes, publiseringsdato og lenker til
originalinnleggene. Videoer bruker et forhåndsvisningsbilde. Dersom API-et leverer en videofil, kan den
spilles i kortet; ellers åpnes videoen på Instagram. Album vises som ett kort. Det finnes ingen innloggingsknapp for nettsidens besøkende.

Oppdiktede eksempelinnlegg er fjernet. Når kontoen ikke er koblet til, eller
feeden ikke kan hentes, viser seksjonen en lenke til Instagram-profilen.
Ingen Meta-konto er koblet til gjennom kildekoden, og ingen hemmeligheter
skal legges i GitHub.

## 1. Finn riktig Meta-oppsett

Åpne [Meta App Dashboard](https://developers.facebook.com/apps/). En registrert
utviklerkonto og en konfigurert Meta-app er to forskjellige ting. Sjekk først
om det allerede finnes en app for klinikken, og hvilken Instagram-fane den har.

Instagram-kontoen må være profesjonell: Business eller Creator. Meta anbefaler
Unified Login for nye integrasjoner; en eksisterende Instagram Login-app kan
fortsatt brukes. Tabellen gjelder tokenet til det valgte API-oppsettet, ikke
nødvendigvis enhver testtoken som kan genereres i samme dashboard.

| Oppsett i Meta | `INSTAGRAM_API_HOST` | Tillatelse for å lese medier |
| --- | --- | --- |
| Instagram API with Unified Login | `graph.facebook.com` | `instagram_basic` |
| Instagram API with Instagram Login | `graph.instagram.com` | `instagram_business_basic` |
| Instagram API with Facebook Login | `graph.facebook.com` | `instagram_basic` og nødvendige sidetillatelser |

Unified Login krever at appen tilhører en business portfolio. Unified Login
og Instagram Login trenger ikke en tilknyttet Facebook-side. Den eldre
Facebook Login-varianten trenger det.

For en app som bare betjener egen eller forvaltet konto oppgir Meta at
Standard Access er tilstrekkelig. Kontoen må være lagt til med riktig rolle.
Avklar kravene i appdashboardet før en eventuell overgang til Live-modus.
Nettsiden kobler ikke til andre kunders Instagram-kontoer.

Kilde: [Metas plattformoversikt](https://developers.facebook.com/documentation/instagram-platform/overview).

### Hvis appen allerede bruker Instagram Login

Gå til **Instagram → API setup with Instagram business login**. Legg til
klinikkens konto og aksepter eventuell testerinvitasjon. Velg deretter
**Generate token** ved riktig konto og fullfør innloggingen som Caroline.

Med tokenet kan kontoens ID og brukernavn bekreftes gjennom et autentisert
serverkall til `/v27.0/me?fields=user_id,username` på `graph.instagram.com`.
Bruk `user_id`, som er den profesjonelle Instagram-kontoens ID, i nettsidens
`INSTAGRAM_USER_ID`. Ikke bruk app-ID eller Instagram-brukernavn der.

Kilde: [Instagram Login – Get Started](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/get-started).

### Hvis appen bruker Unified Login

Gå til **Use cases → Manage messaging & content on Instagram → Customize →
API setup with Unified login**. Under **Generate access tokens** kan egen
profesjonell konto legges til som Instagram Tester. En invitasjon aksepteres
i Instagram på web under **Settings → Website permissions → Apps and websites
→ Tester Invites**. Deretter kan **Generate token** brukes til testing.

Kontroller testtokenets type og tillatelser før API-vert og konto-ID velges.
For varig Unified Login-tilkobling må appen ha en valgt konfigurasjon for
tillatelser, delte kontoer og tokenets utløp. Fremgangsmåten under gjelder
et Business Integration System User-token fra fullført Unified Login.

Med et Business Integration System User-token viser `/me` systembrukeren.
Instagram-kontoene finnes gjennom et autentisert serverkall til
`/v27.0/me/assigned_instagram_accounts?fields=id,username` på
`graph.facebook.com`. Bruk ID-en for klinikkens konto.

Denne nettsiden implementerer bare mediehenting. En eventuell full OAuth-flyt,
kodeutveksling og Meta-appens øvrige produksjonskrav er ikke implementert her.

Kilder: [Unified Login – Get Started](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-unified-login/get-started)
og [autentisering og token](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-unified-login/authentication).

## 2. Legg verdiene inn lokalt

Opprett eller åpne `.env.local` i prosjektroten i VS Code. Behold eventuelle
eksisterende innstillinger. Legg inn verdiene fra den valgte Meta-appen:

```dotenv
# Velg enten graph.instagram.com eller graph.facebook.com fra tabellen over.
INSTAGRAM_API_HOST=
INSTAGRAM_API_VERSION=v27.0
INSTAGRAM_USER_ID=
INSTAGRAM_ACCESS_TOKEN=
```

De tomme feltene må fylles ut lokalt før feeden kan hente innlegg. Ikke send
tilgangsnøkler eller App Secret i chat, skjermbilder, terminalhistorikk eller
GitHub. `.env.local` er ignorert av Git. Ikke bruk prefikset `NEXT_PUBLIC_`
på disse verdiene. App Secret trengs ikke av selve mediehentingen.

Profilknappen bruker den eksisterende offentlige innstillingen:

```dotenv
NEXT_PUBLIC_INSTAGRAM_URL=https://www.instagram.com/massasjenygren/
```

Stopp utviklingsserveren med Ctrl+C og start den igjen etter env-endringer:

```sh
npm run dev
```

Åpne `http://localhost:5173` og se Instagram-seksjonen. For kontroll kan
`http://localhost:5173/api/instagram` åpnes: responsen skal bare inneholde
offentlige postdata. Ved feil returneres status 503 og en generell feilkode.
Sjekk da API-vert, konto-ID, tillatelser og at tokenet fortsatt er gyldig.
Et vellykket svar med tom liste kan også bety at kontoen ikke har støttede
innlegg med tilgjengelige forhåndsvisningsbilder.

## 3. Oppdatering og varig drift

Meta-forespørselen har Next.js-cache på fem minutter. Feeden kan derfor
oppdateres ved besøk etter at cachen er utløpt, ikke gjennom en separat bakgrunnsjobb. Signed
bildeadresser fra Instagram kan utløpe; et bilde som ikke kan lastes vises
som en lenke til originalinnlegget. Ingen tilfeldige erstatningsbilder brukes.

For Instagram Login er dashboardtoken normalt gyldig i 60 dager. Det må
fornyes mens det fortsatt er gyldig; lagre både returnert token og ny
utløpstid. For Unified Login avhenger utløpet av konfigureringen i Meta.
Tilgang kan også tilbakekalles før utløpsdatoen.

Automatisk tokenfornyelse er ikke satt opp. Før offentlig drift bør vi velge
hosting, kontrollere det faktiske tokenoppsettet og avtale fornyelse. En
automatisk løsning trenger en planlagt serverjobb og varig lagring av nye
hemmeligheter. For Unified Login lagres også client business ID og `config_id`
sammen med tokenet og Instagram-ID-en. Det holder ikke å skrive en ny tokenverdi til en midlertidig
fil i en serverless-instans.

Når nettsiden senere skal publiseres, må hostingen støtte Next.js-serverruter.
Legg de samme hemmelige verdiene inn i hostingens servermiljø. GitHub-koden
alene inneholder ingen kontotilgang og publiserer ikke nettsiden.

Kilder: [Instagram Login – tokenfornyelse](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/business-login#refresh-a-long-lived-token),
[Unified Login – token](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-unified-login/authentication)
og [Next.js fetch-cache](https://nextjs.org/docs/app/api-reference/functions/fetch).

## Kontroller før tilkoblingen regnes som ferdig

```sh
npm run test:instagram
npm run build
```

Testene bruker oppdiktede API-svar og trenger ingen token. Bygget skal også
fungere uten Instagram-konfigurasjon. Etter at ekte tilgang er lagt inn,
kontroller riktig kontonavn, faktiske bilder/video-forhåndsvisninger, lenker
til riktige innlegg og mobilvisningen. Et vellykket bygg alene bekrefter
ikke at Meta-kontoen er tilkoblet.
