import Image from "next/image";
import { WHY_NIRMA_PILLARS } from "@/app/data/nirma";

export function WhyNirmaSection() {
  return (
    <section
      aria-labelledby="why-nirma-heading"
      className="bg-ivory py-24 text-charcoal sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Header + Architectural Photograph */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p
                data-reveal="fade-up"
                className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold"
              >
                04 / Why Nirma Group
              </p>
              <h2
                id="why-nirma-heading"
                data-reveal="heading"
                className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-navy sm:text-5xl lg:text-[3.5rem]"
              >
                Creating Value That Lasts.
              </h2>
              <p
                data-reveal="fade-up"
                className="mt-6 max-w-md text-[15px] leading-relaxed text-charcoal/75 sm:text-base"
              >
                Enduring developments and resilient investments require local
                grounding, disciplined execution, and accountability across
                every stage of delivery.
              </p>

              <figure data-reveal="image" className="group mt-10">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy/5">
                  <Image
                    src="/images/why-nirma-interior.webp"
                    alt="Double-height travertine and warm timber architectural interior reception space"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 text-[11px] uppercase tracking-[0.18em] text-navy/60">
                  Craftsmanship · Transparency · Stewardship
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Right Numbered Strengths Index */}
          <div className="lg:col-span-7 lg:pt-6">
            <ol className="divide-y divide-navy/15 border-y border-navy/15">
              {WHY_NIRMA_PILLARS.map((item) => (
                <li
                  key={item.index}
                  data-reveal="stagger-item"
                  className="grid grid-cols-1 gap-4 py-9 sm:grid-cols-12 sm:gap-8 sm:py-11"
                >
                  <div className="sm:col-span-2">
                    <span className="font-serif text-3xl font-normal text-gold">
                      {item.index}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-2xl font-normal leading-snug text-navy sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-[1.8] text-charcoal/80">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
