"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

export default function MobileMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="lg:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        type="button"
        aria-label={open ? "Lukk meny" : "Åpne meny"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-ink/20 px-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink min-[420px]:px-3"
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        <span className="hidden min-[420px]:inline">Meny</span>
      </button>
      <nav
        id="mobile-navigation"
        aria-label="Hovedmeny"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-ink/10 bg-paper px-3 py-2 shadow-lg sm:px-8"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
        }}
      >
        {children}
      </nav>
    </div>
  );
}
