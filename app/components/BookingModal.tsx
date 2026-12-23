"use client";
import { X } from "lucide-react";
import { business } from "../data/business";
import { content } from "../data/content";
import { bookingUrl, treatments, numberLabel } from "../data/treatments";
import { closeOnBackdrop } from "./dialog";
import Arrow from "./Arrow";

export default function BookingModal() {
  return (
    <dialog id="choose" aria-labelledby="pickTitle" onClick={closeOnBackdrop}>
      <button
        aria-label="Lukk"
        id="dismiss"
        className="grid place-items-center p-0"
        onClick={(e) => e.currentTarget.closest("dialog")?.close()}
      >
        <X size={18} aria-hidden="true" />
      </button>
      <div className="pickHead">
        <b>Nygren Massasje · Tolvsrød Torg</b>
        <h2 id="pickTitle">
          Bestill <em>time</em>
        </h2>
        <p>{content.booking}</p>
      </div>
      <div className="pickList">
        {treatments.map((item, index) => (
          <a key={item.timma} href={bookingUrl(item)}>
            <b>{numberLabel(index)}</b>
            <span>
              {item.title}
              <small>{item.bookingLabel}</small>
            </span>
            <Arrow size={16} />
          </a>
        ))}
      </div>
      <a className="line" href={business.booking}>
        Se alle behandlinger i Timma <Arrow size={16} />
      </a>
    </dialog>
  );
}
