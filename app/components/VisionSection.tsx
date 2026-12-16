import Image from "next/image";
import { COMPANY_INFO } from "@/app/data/nirma";

export function VisionSection() {
  return (
    <section
      aria-labelledby="vision-heading"
      className="relative flex min-h-[76vh] w-full items-center overflow-hidden bg-navy-deep py-28 text-white sm:py-36"
    >
      {/* Parallax Architectural Image */}
      <div
        data-parallax="vision"
        className="pointer-events-none absolute -top-[14%] left-0 h-[128%] w-full will-change-transform"
      >
        <Image
          src="/images/vision-commitment.webp"
          alt="Architectural plans laid out before a multi-storey concrete structure rising at sunset"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Deep editorial scrim for readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-deep/75 to-navy-deep/65"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-3xl">
          <p
            data-reveal="fade-up"
            className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold"
          >
            05 / Vision &amp; Commitment
          </p>

          <h2
            id="vision-heading"
            data-reveal="heading"
            className="mt-6 font-serif text-4xl font-normal leading-[1.06] tracking-[-0.015em] text-white sm:text-5xl lg:text-[4rem]"
          >
            Beyond Development.
            <br />
            Towards a Better Tomorrow.
          </h2>

          <p
            data-reveal="fade-up"
            className="mt-8 max-w-2xl text-base leading-[1.85] text-ivory/85 sm:text-lg"
          >
            True progress is measured by what endures. Across Nepal and
            international markets, Nirma Group is committed to sustainable
            development, responsible investment, and built environments that
            contribute meaningfully to local communities—creating spaces and
            partnerships designed to serve generations ahead.
          </p>

          <div
            data-reveal="fade-up"
            className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-ivory/20 pt-8 text-xs uppercase tracking-[0.2em] text-ivory/75"
          >
            <span>Sustainable Urban Growth</span>
            <span>Responsible Investment</span>
            <span>{COMPANY_INFO.slogan}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
