"use client";
import { useRef, useState } from "react";
import TreatmentModal from "./TreatmentModal";
import { bookingUrl, treatments, numberLabel } from "../data/treatments";
import Arrow from "./Arrow";

export default function Treatments() {
  const [selected, setSelected] = useState(0);
  const reader = useRef<HTMLDialogElement>(null);
  return (
    <>
      <section id="behandlinger">
        <div className="catalog">
          <div>
            <b>Hos Caroline</b>
            <h2>
              Behandlinger
              <br /> og <em>priser</em>
            </h2>
            <a className="line" href="#gave">
              Se gavekort <Arrow size={14} inline />
            </a>
          </div>
          <div>
            {treatments.map((item, index) => (
              <details key={item.timma} id={"r" + (index + 1)}>
                <summary>
                  <b>{numberLabel(index)}</b>
                  {item.title}
                </summary>
                <p>{item.summary}</p>
                <button
                  className="readmore"
                  aria-haspopup="dialog"
                  aria-controls="reader"
                  onClick={() => {
                    setSelected(index);
                    reader.current?.showModal();
                    reader.current?.querySelector(".prose")?.scrollTo(0, 0);
                  }}
                >
                  Les mer om {item.title.toLowerCase()}
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M2 10h15m-6-6 6 6-6 6" />
                  </svg>
                </button>
                {item.prices.map((row) => (
                  <div className="price" key={row.name}>
                    <span>
                      {row.name}
                      <small>{row.note}</small>
                    </span>
                    <strong>{row.price.toLocaleString("nb-NO") + " kr"}</strong>
                  </div>
                ))}
                <a
                  className="book"
                  href={bookingUrl(item)}
                  target="_blank"
                  rel="noopener"
                >
                  Bestill time <Arrow size={14} inline />
                </a>
              </details>
            ))}
          </div>
        </div>
      </section>
      <TreatmentModal ref={reader} index={selected} />
    </>
  );
}
