"use client";
import { useEffect, useRef, useState } from "react";
import BookButton from "./BookButton";

const links = [
  ["behandlinger", "Behandlinger"],
  ["om", "Om Caroline"],
  ["gave", "Gavekort"],
  ["instagram", "Instagram"],
  ["visit", "Finn frem"],
  ["kontakt", "Kontakt"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [down, setDown] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function update() {
      setDown(window.scrollY > 10);
      const sections = Array.from(document.querySelectorAll("main section"));
      setActive(
        sections
          .filter(
            (s) => s.getBoundingClientRect().top < window.innerHeight * 0.4,
          )
          .pop()?.id ?? "",
      );
    }
    function close(event: MouseEvent) {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (
        event.key === "Escape" &&
        menu.current?.getAttribute("aria-expanded") === "true"
      ) {
        setOpen(false);
        menu.current.focus();
      }
    }
    function legacyContact() {
      if (location.hash === "#kontakt" && location.pathname === "/")
        location.replace("/kontakt");
    }
    legacyContact();
    update();
    window.addEventListener("hashchange", legacyContact);
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
          observer.unobserve(entry.target);
        }
      }),
    );
    document
      .querySelectorAll(".split>div:not(.gift),form")
      .forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", legacyContact);
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header className={down ? "down" : ""}>
      <a href="/">
        <img alt="Nygren Massasje" src="/images/logo.webp" />
      </a>
      <nav id="nav" className={open ? "show" : ""}>
        {links.map(([id, label]) => (
          <a
            key={id}
            className={active === id ? "active" : ""}
            href={id === "kontakt" ? "/kontakt" : "/#" + id}
          >
            {label}
          </a>
        ))}
        <BookButton />
      </nav>
      <BookButton />
      <button
        className="menu"
        ref={menu}
        aria-label="Meny"
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => setOpen(!open)}
      >
        {open ? "×" : "☰"}　Meny
      </button>
    </header>
  );
}
