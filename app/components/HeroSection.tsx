import Image from "next/image";
import { COMPANY_INFO } from "@/app/data/nirma";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Nirma Group Introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-navy-deep text-white"
    >
      {/* Full-screen architectural photograph */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          data-hero="bg"
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src="/images/hero-architecture.webp"
            alt="Contemporary dark stone and glass mixed-use architectural development at twilight"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        {/* Editorial scrim for contrast without artificial gradients */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/45 to-navy-deep/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-deep/75 via-navy-deep/30 to-transparent"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-14 pt-32 sm:px-10 sm:pb-20 lg:px-14 lg:pb-24">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p
              data-hero="eyebrow"
              className="mb-6 text-[11px] font-medium uppercase tracking-[0.26em] text-gold"
            >
              {COMPANY_INFO.legalName} · Lalitpur, Nepal
            </p>

            <h1 className="font-serif text-[2.85rem] font-normal leading-[1.03] tracking-[-0.015em] text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              <span className="block overflow-hidden pb-1">
                <span data-hero="line" className="block">
                  Building Tomorrow.
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span data-hero="line" className="block text-ivory/95">
                  Creating Lasting Value.
                </span>
              </span>
            </h1>

            <p
              data-hero="sub"
              className="mt-7 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg"
            >
              Shaping opportunities across real estate, construction,
              hospitality, and strategic investment through thoughtful
              development and long-term vision.
            </p>

            <div
              data-hero="actions"
              className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <a
                href="#projects"
                className="border border-gold bg-gold px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-navy-deep transition-colors duration-300 hover:border-ivory hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                Explore Our Projects
              </a>
              <a
                href="#about"
                className="border border-ivory/45 px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                Discover Nirma Group
              </a>
            </div>
          </div>

          <div className="flex items-end justify-between border-t border-ivory/20 pt-6 lg:col-span-4 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
            <div data-hero="meta" className="text-left lg:text-right">
              <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/65">
                Core Disciplines
              </p>
              <p className="mt-2 font-serif text-lg tracking-wide text-ivory/90">
                Real Estate · Construction
                <br className="hidden sm:block" /> Hospitality · Investment
              </p>
            </div>

            <a
              href="#about"
              data-hero="scroll"
              className="group inline-flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.26em] text-ivory/75 transition-colors hover:text-gold lg:mt-12 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <span>Scroll to Explore</span>
              <span
                aria-hidden="true"
                className="block h-px w-10 bg-gold transition-all duration-500 group-hover:w-14"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
