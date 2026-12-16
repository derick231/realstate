"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { COMPANY_INFO, NAV_LINKS } from "@/app/data/nirma";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        data-nav="site-header"
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-navy/12 bg-ivory/95 text-navy shadow-[0_1px_0_rgba(20,43,59,0.06)] backdrop-blur-md"
            : "border-b border-white/12 bg-gradient-to-b from-navy-deep/70 to-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#home"
            className="group flex items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            aria-label={COMPANY_INFO.legalName}
          >
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-ivory ring-1 ring-gold/40 transition-transform duration-500 group-hover:scale-[1.03]">
              <Image
                src="/images/nirma-seal.png"
                alt="Nirma Group of Company Pvt. Ltd. Official Seal"
                fill
                sizes="44px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg font-medium tracking-[0.04em] sm:text-xl">
                {COMPANY_INFO.shortName}
              </span>
              <span
                className={`mt-1 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                  scrolled ? "text-navy/65" : "text-ivory/75"
                }`}
              >
                Nepal · Est. {COMPANY_INFO.established}
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-9 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[12px] font-medium uppercase tracking-[0.18em] transition-opacity after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 after:ease-out hover:opacity-80 hover:after:origin-left hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold focus-visible:after:origin-left focus-visible:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className={`hidden border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 sm:inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                scrolled
                  ? "border-navy text-navy hover:bg-navy hover:text-ivory"
                  : "border-ivory/60 text-ivory hover:border-gold hover:bg-gold hover:text-navy-deep"
              }`}
            >
              Get in Touch
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex items-center gap-3 py-2 text-[11px] font-medium uppercase tracking-[0.2em] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <span>{mobileOpen ? "Close" : "Menu"}</span>
              <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
                <span
                  className={`block h-px w-full bg-current transition-transform duration-300 ${
                    mobileOpen ? "translate-y-[3.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-px w-full bg-current transition-transform duration-300 ${
                    mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        id="mobile-navigation-menu"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-30 flex flex-col justify-between bg-navy-deep px-6 pb-10 pt-28 text-ivory transition-all duration-500 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col border-t border-ivory/15">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-baseline justify-between border-b border-ivory/15 py-5 font-serif text-3xl font-normal tracking-wide text-ivory transition-colors hover:text-gold"
            >
              <span>{link.label}</span>
              <span className="font-sans text-xs tracking-[0.2em] text-gold/80">
                0{idx + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-5 border-t border-ivory/15 pt-6">
          <p className="text-xs uppercase tracking-[0.2em] text-ivory/65">
            {COMPANY_INFO.headquarters}
          </p>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            tabIndex={mobileOpen ? 0 : -1}
            className="block w-full border border-gold bg-gold py-4 text-center text-xs font-medium uppercase tracking-[0.22em] text-navy-deep transition-colors hover:bg-ivory"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </>
  );
}
