import { content } from "../data/content";
export default function About() {
  return (
    <section className="split paper" id="om">
      <div className="scene">
        <img src="/images/lys.webp" alt="" />
        <img
          className="portrait"
          src="/images/caroline-om.webp"
          alt="Caroline Nygren"
        />
      </div>
      <div>
        <b>Om Caroline</b>
        <h2>
          Her blir du møtt
          <br />
          <em>som du er.</em>
        </h2>
        <p>{content.aboutCaroline}</p>
        <p>{content.firstVisit}</p>
        <div className="special">
          <div>
            Gravidmassasje
            <small>Etter uke 14, med puter og justerbar benk.</small>
          </div>
          <div>
            Massasje for barn
            <small>En rolig behandling tilpasset barnets alder og behov.</small>
          </div>
        </div>
        <a className="line" href="/kontakt">
          Ta kontakt →
        </a>
      </div>
    </section>
  );
}
