import Image from "next/image";
import { COMPANY_INFO, WHO_WE_ARE_PILLARS } from "@/app/data/nirma";

export function WhoWeAreSection() {
  return (
    <section
      id="about"
      aria-labelledby="who-we-are-heading"
      className="bg-ivory py-24 text-charcoal sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p
                data-reveal="fade-up"
                className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold"
              >
                01 / Who We Are
              </p>

              <h2
                id="who-we-are-heading"
                data-reveal="heading"
                className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-navy sm:text-5xl lg:text-[3.5rem]"
              >
                Built on Vision.
                <br />
                Driven by Excellence.
              </h2>

              <div
                data-reveal="fade-up"
                className="mt-8 space-y-5 text-[15px] leading-[1.8] text-charcoal/80 sm:text-base"
              >
                <p>
                  {COMPANY_INFO.legalName} is a diversified enterprise
                  established in {COMPANY_INFO.established} and headquartered in{" "}
                  {COMPANY_INFO.headquarters}. Operating across hospitality and
                  tourism, real estate, strategic investment, and construction,
                  we unite local insight with an international perspective.
                </p>
                <p>
                  Guided by a clear commitment to integrity and enduring
                  standards, we partner with institutions, landowners, and
                  investors to deliver environments and ventures that strengthen
                  communities across Nepal and international markets.
                </p>
              </div>
            </div>

            <div
              data-reveal="fade-up"
              className="mt-12 border-t border-navy/15 pt-8"
            >
              <p className="font-serif text-xl italic text-navy">
                &ldquo;{COMPANY_INFO.slogan}&rdquo;
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-navy/60">
                Corporate Guiding Principle · Est. {COMPANY_INFO.established}
              </p>
            </div>
          </div>

          {/* Right Architectural Photograph */}
          <div className="lg:col-span-7">
            <figure data-reveal="image" className="group">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy/5 sm:aspect-[16/11]">
                <Image
                  src="/images/intro-atrium.webp"
                  alt="Warm natural stone and timber architectural atrium with skylight and sculptural staircase"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-navy/12 pb-4 text-[11px] uppercase tracking-[0.18em] text-navy/65">
                <span>Headquartered in {COMPANY_INFO.headquarters}</span>
                <span>Cross-Sector Enterprise</span>
              </figcaption>
            </figure>

            {/* Editorial Principles Index (No icon cards) */}
            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {WHO_WE_ARE_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  data-reveal="stagger-item"
                  className="border-t border-navy/15 pt-5"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-[11px] font-medium tracking-[0.2em] text-gold">
                      {pillar.index}
                    </span>
                    <h3 className="font-serif text-2xl font-normal text-navy">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
