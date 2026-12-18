import { business } from "../data/business";

const title = "Personvern | Nygren Massasje";
const description =
  "Slik behandler Nygren Massasje opplysningene dine når du besøker nettsiden eller tar kontakt.";

export const metadata = {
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
        Jeg heter Caroline Nygren og er ansvarlig for hvordan Nygren Massasje
        behandler personopplysningene dine på denne nettsiden.
      </p>

      <h2>Når du tar kontakt</h2>
      <p>
        Jeg bruker navnet ditt, e-postadressen din, emnet og meldingen for å
        svare deg og følge opp det du spør om. Grunnlaget er min berettigede
        interesse i å besvare henvendelser. Jeg bruker ikke opplysningene til
        markedsføring. Unngå å sende helseopplysninger i skjemaet.
      </p>

      <h2>Hvor lenge lagres meldingen?</h2>
      <p>
        Jeg går jevnlig gjennom e-posten og sletter meldinger når dialogen er
        avsluttet. Gjelder det en fremtidig time, beholder jeg nødvendig
        korrespondanse til timen og eventuell oppfølging er gjennomført.
      </p>

      <h2>Tjenester på nettsiden</h2>
      <p>
        Vercel drifter nettsiden. Resend sender meldingen fra skjemaet til
        innboksen min i Gmail. For å begrense misbruk av skjemaet bruker
        nettsiden en kode basert på IP-adressen din til å telle forsøk i perioder på ti minutter.
      </p>
      <p>
        Når kartet eller innhold fra Instagram lastes inn, kan Google eller
        Meta motta IP-adressen din og informasjon om nettleseren din.
        Bestilling av timer og kjøp av gavekort skjer hos Timma.
      </p>

      <h2>Dine rettigheter</h2>
      <p>
        Du kan be om innsyn, retting, sletting eller begrensning av bruken av
        opplysningene dine. Du kan også protestere på behandlingen og klage
        til <a href="https://www.datatilsynet.no/">Datatilsynet</a>.
      </p>
      <p>
        Ta gjerne kontakt på {business.email} eller
        skriv til Nygren Massasje, {business.street}, {business.postal}.
      </p>
    </main>
  );
}
