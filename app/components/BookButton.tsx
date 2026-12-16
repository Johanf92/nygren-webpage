"use client";
import { business } from "../data/business";
import Arrow from "./Arrow";

export default function BookButton() {
  return (
    <a
      className="book"
      href={business.booking}
      target="_blank"
      rel="noopener"
      aria-haspopup="dialog"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        const dialog = document.querySelector<HTMLDialogElement>("#choose");
        if (dialog) {
          event.preventDefault();
          dialog.showModal();
        }
      }}
    >
      Bestill time <Arrow size={14} inline />
    </a>
  );
}
