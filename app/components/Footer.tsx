import BookButton from "./BookButton";
import { business } from "../data/business";
import Arrow from "./Arrow";

export default function Footer() {
  return (
    <footer>
      <div className="endbrand">
        <a href="/">
          <img alt="Nygren Massasje" src="/images/logo.webp" />
        </a>
        <span>{business.street + " · " + business.postal}</span>
      </div>
      <div className="reach">
        <a
          href="/kontakt#contact-name"
          title="Skriv til Caroline i kontaktskjemaet"
        >
          {business.email}
        </a>
        <a href={business.instagram} target="_blank" rel="noopener">
          Instagram <Arrow size={12} inline />
        </a>
      </div>
      <BookButton />
      <div className="legal">
        <span>© Nygren Massasje</span>
        <a href="/kontakt">Kontakt</a>
        <a href="/personvern">Personvern</a>
        <a href="#" id="toplink">
          Til toppen ↑
        </a>
      </div>
    </footer>
  );
}
