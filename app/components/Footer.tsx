import Image from "next/image";
import {
  BUSINESS_SECTORS,
  COMPANY_INFO,
  NAV_LINKS,
  type BusinessSector,
} from "@/app/data/nirma";

interface FooterProps {
  onSelectSector: (sector: BusinessSector) => void;
}

export function Footer({ onSelectSector }: FooterProps) {
  return (
    <footer className="bg-navy-deep text-ivory">
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
        <div className="grid grid-cols-1 gap-12 border-b border-ivory/15 pb-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-ivory ring-1 ring-gold/40">
                <Image
                  src="/images/nirma-seal.png"
                  alt="Nirma Group of Company Pvt. Ltd. Official Seal"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-normal tracking-wide text-white">
                  {COMPANY_INFO.legalName}
                </p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                  Established {COMPANY_INFO.established} · {COMPANY_INFO.acronym}
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/70">
              {COMPANY_INFO.footerSummary}
            </p>
            <p className="mt-4 font-serif text-base italic text-ivory/85">
              &ldquo;{COMPANY_INFO.slogan}&rdquo;
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ivory/75 transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Sector Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
              Business Sectors
            </h3>
            <ul className="mt-5 space-y-3">
              {BUSINESS_SECTORS.map((sector) => (
                <li key={sector.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSector(sector)}
                    className="text-left text-sm text-ivory/75 transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    {sector.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
              Registered Office
            </h3>
            <address className="mt-5 space-y-3 not-italic text-sm leading-relaxed text-ivory/75">
              <p>{COMPANY_INFO.headquarters}</p>
              <p>
                <a
                  href={COMPANY_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-block pb-1 text-ivory/90 transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-[0.35] after:bg-current after:transition-transform after:duration-500 after:ease-out hover:text-gold hover:after:scale-x-100 focus-visible:after:scale-x-100"
                >
                  {COMPANY_INFO.websiteLabel}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-ivory/55 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.18em]">
            Hospitality · Real Estate · Investment · Construction
          </p>
        </div>
      </div>
    </footer>
  );
}
