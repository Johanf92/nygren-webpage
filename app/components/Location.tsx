import { business } from "../data/business";
import { content } from "../data/content";
import Arrow from "./Arrow";

export default function Location() {
  return (
    <section id="visit">
      <div>
        <b>Finn frem</b>
        <h2>Tolvsrød Torg</h2>
        <p>{content.location}</p>
        <h3>Parkering</h3>
        <p>{content.parking}</p>
        <a
          className="line"
          target="_blank"
          rel="noopener"
          href={business.parking}
        >
          Parkering hos Onepark <Arrow size={12} inline />
        </a>
        <br />
        <a className="line" href="/kontakt">
          Trenger du hjelp til å finne frem? Kontakt Caroline →
        </a>
      </div>
      <div className="mapbox">
        <iframe
          src={business.mapEmbed}
          title="Google Maps – Nygren Massasje på Tolvsrød Torg"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        <div>
          <a
            className="book"
            href={business.directions}
            target="_blank"
            rel="noopener"
          >
            Få veibeskrivelse <Arrow size={12} inline />
          </a>
          <a
            className="line"
            target="_blank"
            rel="noopener"
            href={business.maps}
          >
            Åpne i Google Maps <Arrow size={12} inline />
          </a>
        </div>
      </div>
    </section>
  );
}
