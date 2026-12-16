import { bookingUrl, treatments, numberLabel } from "../data/treatments";
import { Fragment, type RefObject } from "react";
import { closeOnBackdrop } from "./dialog";
import Arrow from "./Arrow";

export default function TreatmentModal({
  ref,
  index,
}: {
  ref: RefObject<HTMLDialogElement | null>;
  index: number;
}) {
  const item = treatments[index];
  function close() {
    ref.current?.close();
  }
  return (
    <dialog
      id="reader"
      ref={ref}
      aria-labelledby="readTitle"
      onClick={closeOnBackdrop}
    >
      <div className="introBar">
        <b>Behandling {numberLabel(index)}</b>
        <h2 id="readTitle">{item.title}</h2>
        <button className="exit" aria-label="Lukk" onClick={close}>
          ×
        </button>
      </div>
      <div
        tabIndex={0}
        className="prose"
        role="region"
        aria-labelledby="readTitle"
      >
        {item.description.map((block) => (
          <Fragment key={block.heading}>
            <h3>{block.heading}</h3>
            <p>{block.text}</p>
          </Fragment>
        ))}
      </div>
      <div className="readActions">
        <button onClick={close}>Til prislisten</button>
        <a
          className="book"
          href={bookingUrl(item)}
          target="_blank"
          rel="noopener"
        >
          Bestill time <Arrow size={14} />
        </a>
      </div>
    </dialog>
  );
}
