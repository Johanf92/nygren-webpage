import BookButton from "./BookButton";
import { content } from "../data/content";
export default function Hero() {
  return (
    <div className="hero">
      <div className="copy">
        <b>Massasje på Tolvsrød Torg</b>
        <h1>
          En liten pause
          <br />
          <em>fra hverdagen</em>
        </h1>
        <p>{content.hero}</p>
        <div className="actions">
          <BookButton />
          <a className="line" href="#behandlinger">
            Se priser ↓
          </a>
        </div>
      </div>
      <div className="photo">
        <img src="/images/caroline.webp" alt="Caroline Nygren" />
      </div>
    </div>
  );
}
