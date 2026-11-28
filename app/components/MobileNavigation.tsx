"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#behandlinger", label: "Behandlinger" },
  { href: "#priser", label: "Priser" },
  { href: "#om", label: "Om Caroline" },
  { href: "#finn-frem", label: "Finn frem" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Lukk meny" : "Åpne meny"}
        onClick={() => setOpen((current) => !current)}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mur"
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobilmeny"
          className="absolute inset-x-0 top-full border-b border-ink/15 bg-paper px-5 pb-6 pt-3 shadow-[0_20px_35px_rgba(48,40,35,0.10)] sm:px-8"
        >
          <div className="mx-auto flex max-w-[88rem] flex-col">
            {links.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="border-b border-ink/10 px-2 py-4 text-base font-semibold text-ink transition hover:text-mur focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mur"
              >
                {label}
              </a>
            ))}
            <a
              href="/bestill"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-mur px-6 py-3 text-base font-semibold text-paper hover:bg-mur-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mur"
            >
              Bestill time
            </a>
          </div>
        </nav>
      )}
    </div>
  );
}
