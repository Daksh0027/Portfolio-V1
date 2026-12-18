"use client";

import { useEffect, useRef } from "react";
import { email, socials } from "@/lib/projects";

const sections = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Connect", href: "#connect" },
];

function Wordmark() {
  return (
    <a className="site-wordmark" href="#top" aria-label="Daksh Shastri, home">
      D<span>aksh</span> S<span>hastri</span>
    </a>
  );
}

function SocialLinks() {
  return (
    <div className="social-links micro" aria-label="Social profiles">
      {socials.map((social) => (
        <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
          {social.label}
        </a>
      ))}
    </div>
  );
}

export default function SiteNav() {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 761px)");
    const closeMenu = () => menu.current?.close();
    let lastY = window.scrollY;
    function onScroll() {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - lastY) < 4 && y > 80) return;
      header.current?.classList.toggle("is-hidden", y > 80 && y > lastY);
      lastY = y;
    }
    desktop.addEventListener("change", closeMenu);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      desktop.removeEventListener("change", closeMenu);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header className="site-nav micro" ref={header} data-nav>
        <Wordmark />
        <nav className="nav-links" aria-label="Main navigation">
          {sections.map(({ label, href }) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <button
          type="button"
          className="menu-button"
          data-testid="menu-toggle-button"
          aria-label="Open navigation menu"
          aria-haspopup="dialog"
          aria-controls="site-menu"
          onClick={() => menu.current?.showModal()}
        >
          <span />
          <span />
        </button>
      </header>
      <dialog
        id="site-menu"
        ref={menu}
        aria-label="Site menu"
        data-lenis-prevent
        data-testid="site-menu-panel"
        onClick={(event) => {
          if (event.target === event.currentTarget || (event.target as Element).closest("a")) {
            menu.current?.close();
          }
        }}
      >
        <div className="menu-inner">
          <div className="menu-top micro">
            <Wordmark />
            <button
              type="button"
              className="menu-button"
              aria-label="Close navigation menu"
              onClick={() => menu.current?.close()}
            >
              <span />
              <span />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            <a href="#top">Home</a>
            {sections.map(({ label, href }) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
          <div className="menu-contact micro">
            <a href={`mailto:${email}`}>{email}</a>
            <a href="/resume.pdf" download="Daksh-Shastri-Resume.pdf">Résumé ↓</a>
          </div>
          <SocialLinks />
        </div>
      </dialog>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer micro">
      <a className="footer-name" href="#top" aria-label="Daksh Shastri, back to top">
        Daksh<br />Shastri
      </a>
      <nav className="footer-nav" aria-label="Footer navigation">
        {sections.map(({ label, href }) => (
          <a key={href} href={href}>{label}</a>
        ))}
        <a href="/resume.pdf" data-testid="footer-resume-link" download="Daksh-Shastri-Resume.pdf">Résumé ↓</a>
        <a href="/portfolio-source.zip" data-testid="contact-download-cta" download="daksh-shastri-portfolio-source.zip">
          Portfolio source ↓
        </a>
      </nav>
      <a className="footer-email" href={`mailto:${email}`}>{email}</a>
      <span className="copyright">©DS 2026</span>
      <SocialLinks />
    </footer>
  );
}
