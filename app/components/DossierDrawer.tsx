"use client";

import { useEffect } from "react";
import Image from "next/image";
import type { BusinessSector, FeaturedProject } from "@/app/data/nirma";

export type DossierItem =
  | { type: "sector"; item: BusinessSector }
  | { type: "project"; item: FeaturedProject }
  | null;

interface DossierDrawerProps {
  dossier: DossierItem;
  onClose: () => void;
  onInquire: (topic: string) => void;
}

export function DossierDrawer({
  dossier,
  onClose,
  onInquire,
}: DossierDrawerProps) {
  useEffect(() => {
    if (!dossier) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [dossier, onClose]);

  if (!dossier) return null;

  const isProject = dossier.type === "project";
  const title = dossier.item.title;
  const subtitle = isProject
    ? `${dossier.item.sector} — ${dossier.item.locationContext}`
    : `Business Sector ${dossier.item.index}`;
  const lead = dossier.item.summary;
  const body = isProject ? dossier.item.narrative : dossier.item.detail;
  const points = isProject ? dossier.item.highlights : dossier.item.focusAreas;
  const inquiryTopic = isProject ? dossier.item.sector : dossier.item.title;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-navy-deep/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      onClick={onClose}
    >
      <div
        className="relative h-full w-full max-w-2xl overflow-y-auto bg-ivory text-charcoal shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-navy/12 bg-ivory/95 px-6 py-5 backdrop-blur-md sm:px-10">
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-navy/70">
            {isProject ? "Selected Portfolio Dossier" : "Sector Overview"}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium uppercase tracking-[0.2em] text-navy transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            Close [Esc]
          </button>
        </div>

        <div className="px-6 py-8 sm:px-10 sm:py-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            {subtitle}
          </p>
          <h3
            id="dossier-title"
            className="mt-3 font-serif text-3xl font-normal leading-tight text-navy sm:text-4xl"
          >
            {title}
          </h3>

          <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden bg-navy/5">
            <Image
              src={dossier.item.image}
              alt={dossier.item.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 640px"
              className="object-cover"
            />
          </div>

          <p className="mt-8 font-serif text-xl leading-relaxed text-navy sm:text-2xl">
            {lead}
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-charcoal/80">
            {body}
          </p>

          <div className="mt-8 border-t border-navy/12 pt-7">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-navy/60">
              {isProject ? "Portfolio Details" : "Core Capabilities"}
            </h4>
            <ul className="mt-4 divide-y divide-navy/10 border-b border-navy/10">
              {points.map((point) => (
                <li
                  key={point}
                  className="py-3.5 text-sm leading-relaxed text-charcoal/85"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-navy/12 pt-8">
            <p className="text-xs uppercase tracking-[0.16em] text-charcoal/60">
              Nirma Group of Company Pvt. Ltd.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(inquiryTopic);
              }}
              className="border border-navy bg-navy px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
            >
              Inquire With Our Team
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
