"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, Menu, X, MessageCircle } from "lucide-react";
import { business as b, inquiryUrl } from "@/config/business";
import Wordmark from "./Wordmark";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeUrl, setActiveUrl] = useState(b.nav[0].url);
  const [showTop, setShowTop] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = b.nav.map(({ url }) =>
      document.getElementById(url.slice(1)),
    );
    let frame = 0;
    function update() {
      frame = 0;
      const boundary = (header.current?.offsetHeight ?? 0) + 24;
      let current = b.nav[0].url;
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= boundary)
          current = "#" + section.id;
      }
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2
      ) {
        current = b.nav[b.nav.length - 1].url;
      }
      setActiveUrl(current);
      setShowTop(window.scrollY > 320);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 860px)");
    const reset = () => setOpen(false);
    desktop.addEventListener("change", reset);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", reset);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header ref={header}>
      <div className="wrap bar">
        <Wordmark />
        <button
          ref={toggle}
          className="toggle"
          aria-label={b.labels.menu}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="primary-nav" className={open ? "opened" : ""}>
          {b.nav.map((n) => (
            <a
              key={n.url}
              href={n.url}
              aria-current={activeUrl === n.url ? "location" : undefined}
              onClick={() => {
                if (open) {
                  setOpen(false);
                  document
                    .getElementById(n.url.slice(1))
                    ?.focus({ preventScroll: true });
                }
              }}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn green header-cta" href={inquiryUrl}>
          <MessageCircle />
          {b.labels.inquire}
        </a>
      </div>
      {showTop && !open && (
        <a
          href="#home"
          className="back-to-top"
          aria-label={b.labels.backToTop}
          title={b.labels.backToTop}
        >
          <ArrowUp size={20} aria-hidden="true" />
        </a>
      )}
    </header>
  );
}
