import Image from "next/image";
import { BUSINESS_SECTORS, type BusinessSector } from "@/app/data/nirma";

interface BusinessSectorsSectionProps {
  onSelectSector: (sector: BusinessSector) => void;
}

export function BusinessSectorsSection({
  onSelectSector,
}: BusinessSectorsSectionProps) {
  const [realEstate, construction, hospitality, investment] = BUSINESS_SECTORS;

  return (
    <section
      id="businesses"
      aria-labelledby="business-sectors-heading"
      className="border-t border-navy/10 bg-white py-24 text-charcoal sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-navy/12 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              data-reveal="fade-up"
              className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold"
            >
              02 / Our Business Sectors
            </p>
            <h2
              id="business-sectors-heading"
              data-reveal="heading"
              className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-navy sm:text-5xl lg:text-[3.5rem]"
            >
              Expertise Across Industries.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p
              data-reveal="fade-up"
              className="text-[15px] leading-relaxed text-charcoal/75 sm:text-base"
            >
              Our diversified presence across four core sectors enables us to
              align architectural execution, operational hospitality, and
              disciplined capital for enduring value in Nepal and beyond.
            </p>
          </div>
        </div>

        {/* Row 1: Asymmetric 7 / 5 photographic plates */}
        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <article
            data-reveal="sector"
            className="group lg:col-span-7"
          >
            <button
              type="button"
              onClick={() => onSelectSector(realEstate)}
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy/5">
                <Image
                  src={realEstate.image}
                  alt={realEstate.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-navy/12 pb-4">
                <h3 className="font-serif text-3xl font-normal text-navy transition-colors duration-300 group-hover:text-gold sm:text-[2.25rem]">
                  {realEstate.title}
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                  {realEstate.index}
                </span>
              </div>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-charcoal/80">
                {realEstate.summary}
              </p>
              <span className="relative mt-5 inline-block pb-1 text-xs font-medium uppercase tracking-[0.2em] text-navy after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-[0.35] after:bg-current after:transition-transform after:duration-500 after:ease-out group-hover:after:scale-x-100">
                Explore Sector
              </span>
            </button>
          </article>

          <article
            data-reveal="sector"
            className="group lg:col-span-5 lg:mt-20"
          >
            <button
              type="button"
              onClick={() => onSelectSector(construction)}
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-navy/5">
                <Image
                  src={construction.image}
                  alt={construction.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-navy/12 pb-4">
                <h3 className="font-serif text-3xl font-normal text-navy transition-colors duration-300 group-hover:text-gold sm:text-[2.25rem]">
                  {construction.title}
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                  {construction.index}
                </span>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-charcoal/80">
                {construction.summary}
              </p>
              <span className="relative mt-5 inline-block pb-1 text-xs font-medium uppercase tracking-[0.2em] text-navy after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-[0.35] after:bg-current after:transition-transform after:duration-500 after:ease-out group-hover:after:scale-x-100">
                Explore Sector
              </span>
            </button>
          </article>
        </div>

        {/* Row 2: Reversed asymmetric 5 / 7 photographic plates */}
        <div className="mt-20 grid grid-cols-1 items-start gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-14">
          <article
            data-reveal="sector"
            className="group lg:col-span-5"
          >
            <button
              type="button"
              onClick={() => onSelectSector(hospitality)}
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-navy/5">
                <Image
                  src={hospitality.image}
                  alt={hospitality.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-navy/12 pb-4">
                <h3 className="font-serif text-3xl font-normal text-navy transition-colors duration-300 group-hover:text-gold sm:text-[2.25rem]">
                  {hospitality.title}
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                  {hospitality.index}
                </span>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-charcoal/80">
                {hospitality.summary}
              </p>
              <span className="relative mt-5 inline-block pb-1 text-xs font-medium uppercase tracking-[0.2em] text-navy after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-[0.35] after:bg-current after:transition-transform after:duration-500 after:ease-out group-hover:after:scale-x-100">
                Explore Sector
              </span>
            </button>
          </article>

          <article
            data-reveal="sector"
            className="group lg:col-span-7 lg:mt-20"
          >
            <button
              type="button"
              onClick={() => onSelectSector(investment)}
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy/5">
                <Image
                  src={investment.image}
                  alt={investment.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-navy/12 pb-4">
                <h3 className="font-serif text-3xl font-normal text-navy transition-colors duration-300 group-hover:text-gold sm:text-[2.25rem]">
                  {investment.title}
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                  {investment.index}
                </span>
              </div>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-charcoal/80">
                {investment.summary}
              </p>
              <span className="relative mt-5 inline-block pb-1 text-xs font-medium uppercase tracking-[0.2em] text-navy after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-[0.35] after:bg-current after:transition-transform after:duration-500 after:ease-out group-hover:after:scale-x-100">
                Explore Sector
              </span>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
