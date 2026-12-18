import { siteUrl } from "../lib/site";
import { business } from "../data/business";
import { content } from "../data/content";
import ContactForm from "../components/ContactForm";
const title = "Kontakt Caroline | Nygren Massasje på Tolvsrød Torg";
const description =
  "Har du spørsmål om behandlinger, gavekort eller veien til Tolvsrød Torg 11? Send Caroline Nygren en melding. Du får svar på e-post.";
export const metadata = {
  alternates: { canonical: `${siteUrl}/kontakt` },
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "Nygren Massasje",
    locale: "nb_NO",
    type: "website",
  },
};
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ emne?: string }>;
}) {
  const gift = (await searchParams).emne === "gavekort";
  return (
    <main>
      <section id="kontakt">
        <a id="home" href="/">
          ← Til forsiden
        </a>
        <div className="letter">
          <div className="intro">
            <img src="/images/caroline-kontakt.webp" alt="Caroline Nygren" />
            <h1 tabIndex={-1}>
              Kontakt <em>Caroline</em>
            </h1>
            <p>{content.contact}</p>
            <div className="direct">
              <a
                href="#contact-name"
                title="Skriv til Caroline i kontaktskjemaet"
              >
                <svg viewBox="0 0 24 24">
                  <rect x="2" y="5" width="20" height="14" rx="3" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                {business.email}
              </a>
              <a href="/#visit">
                <svg viewBox="0 0 24 24">
                  <path d="M12 22S4 14 4 9a8 8 0 0 1 16 0q0 5-8 13Z" />
                  <circle cx="12" cy="9" r="3" />
                </svg>
                {business.street} →
              </a>
            </div>
            <svg className="sprig" viewBox="0 0 320 350" aria-hidden="true">
              <defs>
                <g id="petal">
                  <path d="M0 0 Q-40 -75 10 -145 Q43 -54 0 0Z M0 0Q-4 -67 10 -145" />
                </g>
              </defs>
              <path d="M332 367Q155 261 136 69 M239 290 Q146 215 35 214 M211 260Q191 172 232 78" />
              <use
                href="#petal"
                transform="translate(153 146) rotate(-15) scale(.94)"
              />
              <use
                href="#petal"
                transform="translate(171 193) rotate(-52) scale(.96)"
              />
              <use
                href="#petal"
                transform="translate(207 218) rotate(13) scale(1.32)"
              />
              <use
                href="#petal"
                transform="translate(209 239) rotate(46) scale(1.08)"
              />
              <use
                href="#petal"
                transform="translate(138 236) rotate(-80) scale(.92)"
              />
              <use
                href="#petal"
                transform="translate(188 259) rotate(-109) scale(1.1)"
              />
              <use
                href="#petal"
                transform="translate(271 320) rotate(-92) scale(.94)"
              />
            </svg>
          </div>
          <ContactForm
            giftRequest={gift}
            unavailable={
              process.env.VERCEL_ENV === "production" &&
              !process.env.RESEND_API_KEY?.trim()
            }
          />
        </div>
      </section>
    </main>
  );
}
