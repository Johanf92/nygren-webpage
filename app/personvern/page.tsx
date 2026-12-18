import { siteUrl } from "../lib/site";
import { business } from "../data/business";

const hosting = process.env.NETLIFY_CONTEXT ? "Netlify" : "Vercel";
const title = "Personvern | Nygren Massasje";
const description =
  "Slik behandler Nygren Massasje opplysningene dine ved kontakt, timebestilling og påmelding til nyhetsbrev.";

export const metadata = {
  alternates: { canonical: `${siteUrl}/personvern` },
  title,
  description,
  openGraph: { title, description, locale: "nb_NO", siteName: "Nygren Massasje" },
};

export default function PrivacyPage() {
  return (
    <main className="privacy">
      <a href="/">← Til forsiden</a>
      <h1>Personvern</h1>
      <p>
        Hos Nygren Massasje ønsker jeg at du skal føle deg trygg. Jeg heter
        Caroline Nygren og er ansvarlig for hvordan virksomheten bruker
        personopplysningene dine.
      </p>

      <h2>Kontakt og timebestilling</h2>
      <p>
        Når du bruker kontaktskjemaet, mottar jeg navn, e-postadresse, emne og
        melding på e-post. Jeg bruker opplysningene til å svare deg og følge opp
        det du spør om. Grunnlaget er min berettigede interesse i å besvare
        henvendelser. Unngå å sende helseopplysninger i skjemaet.
      </p>
      <p>
        Enten du bestiller selv eller jeg setter opp en time for deg, registreres
        bestillingen i Timma. Jeg bruker navn, kontaktinformasjon og
        timehistorikk for å administrere timene og gjennomføre avtalen med deg.
        Du får bekreftelse på SMS.
      </p>

      <h2>Lagring av opplysninger</h2>
      <p>
        Jeg rydder jevnlig i e-posten og sletter avsluttede henvendelser.
        Gjelder meldingen en fremtidig time, beholder jeg nødvendig
        korrespondanse til timen og eventuell oppfølging er gjennomført.
        I Timma lagres kundeopplysninger så lenge det er nødvendig for å følge
        opp kundeforholdet eller oppfylle lovpålagte krav.
      </p>

      <h2>Nyhetsbrev og markedsføring</h2>
      <p>
        Hvis du har takket ja til nyhetsbrev, kan du få e-post om nyheter,
        behandlinger og tilbud. Du kan når som helst trekke tilbake samtykket
        ved å melde deg av via lenken i nyhetsbrevet eller kontakte meg.
        En melding via kontaktskjemaet melder deg ikke på nyhetsbrevet.
      </p>

      <h2>Eksterne tjenester</h2>
      <p>
        Jeg bruker Timma til timebestilling, kunderegister og gavekort.
        {hosting} drifter nettsiden, og Resend sender meldinger fra skjemaet til
        innboksen min i Gmail. For å forebygge misbruk teller nettsiden
        innsendinger i perioder på ti minutter ved hjelp av en kode basert på
        IP-adressen din.
      </p>
      <p>
        Når kartet eller innlegg fra Instagram lastes inn, kan Google eller
        Meta motta IP-adressen din og informasjon om nettleseren din.
      </p>

      <h2>Dine rettigheter</h2>
      <p>
        Du kan be om innsyn i opplysningene jeg har om deg, få feil rettet og
        be om at opplysninger slettes eller at bruken begrenses.
      </p>
      <p>
        Du kan protestere mot hvordan jeg bruker personopplysningene dine.
        Du har også rett til å klage til{" "}
        <a href="https://www.datatilsynet.no/">Datatilsynet</a>.
      </p>
      <p>
        Har du spørsmål om personvern? Ta gjerne kontakt på {business.email},
        så ser vi på det sammen.
      </p>
    </main>
  );
}
