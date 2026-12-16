import { business } from "../data/business";
import { content } from "../data/content";
import Arrow from "./Arrow";

export default function GiftCard() {
  return (
    <section className="split" id="gave">
      <div>
        <b>Gavekort</b>
        <h2>
          Gi bort litt
          <br />
          <em>tid til seg selv.</em>
        </h2>
        <p>{content.giftCard}</p>
        <a className="book" href={business.giftCard}>
          Kjøp gavekort <Arrow size={16} />
        </a>{" "}
        <a href="/kontakt?emne=gavekort" id="ask" className="line">
          Spør om gavekort
        </a>
      </div>
      <div className="gift">
        <svg
          viewBox="0 0 680 400"
          fill="none"
          stroke="#b88d61"
          opacity=".56"
          aria-hidden="true"
        >
          <defs>
            <g id="leaf">
              <path d="M0 0 Q-48 -134 30 -207 Q47 -104 0 0 M0 0 Q1 -95 30 -207 M0 0 Q83 -139 161 -127 Q116 -46 0 0 M0 0 Q63 -69 161 -127 M0 0 Q108 -56 178 -13 Q88 19 0 0" />
            </g>
          </defs>
          <use href="#leaf" transform="translate(33 373) rotate(-8)" />
          <use href="#leaf" transform="translate(647 27) rotate(172)" />
        </svg>
        <img src="/images/logo.webp" alt="Nygren Massasje" />
        <i>Gavekort</i>
      </div>
    </section>
  );
}
