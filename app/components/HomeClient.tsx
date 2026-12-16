"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { BusinessSector, FeaturedProject } from "@/app/data/nirma";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { WhoWeAreSection } from "./WhoWeAreSection";
import { BusinessSectorsSection } from "./BusinessSectorsSection";
import { FeaturedProjectsSection } from "./FeaturedProjectsSection";
import { WhyNirmaSection } from "./WhyNirmaSection";
import { VisionSection } from "./VisionSection";
import { ContactCtaSection } from "./ContactCtaSection";
import { Footer } from "./Footer";
import { DossierDrawer, type DossierItem } from "./DossierDrawer";

gsap.registerPlugin(ScrollTrigger);

export function HomeClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [dossier, setDossier] = useState<DossierItem>(null);
  const [selectedTopic, setSelectedTopic] = useState("Real Estate");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const isMobile = window.matchMedia("(max-width: 767px)").matches;
        const yDistance = isMobile ? 22 : 36;

        // 1. Coordinated Hero Entrance Timeline
        const heroTl = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        heroTl
          .from('[data-hero="bg"]', {
            scale: 1.08,
            duration: 1.6,
            ease: "power2.out",
          })
          .from(
            '[data-nav="site-header"]',
            {
              opacity: 0,
              y: -14,
              duration: 0.75,
            },
            0.15
          )
          .from(
            '[data-hero="eyebrow"]',
            {
              opacity: 0,
              y: 16,
              duration: 0.7,
            },
            0.25
          )
          .from(
            '[data-hero="line"]',
            {
              yPercent: 105,
              duration: 0.95,
              stagger: 0.14,
              ease: "power4.out",
            },
            0.32
          )
          .from(
            '[data-hero="sub"]',
            {
              opacity: 0,
              y: 22,
              duration: 0.8,
            },
            0.58
          )
          .from(
            '[data-hero="actions"]',
            {
              opacity: 0,
              y: 20,
              duration: 0.75,
            },
            0.72
          )
          .from(
            ['[data-hero="meta"]', '[data-hero="scroll"]'],
            {
              opacity: 0,
              y: 16,
              duration: 0.7,
              stagger: 0.12,
            },
            0.82
          );

        // 2. Scroll-triggered Headlines & Editorial Copy
        gsap.utils.toArray<HTMLElement>('[data-reveal="heading"]').forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: yDistance,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="fade-up"]').forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: isMobile ? 16 : 24,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        // 3. Architectural Image Mask Reveals + Subtle Scale Settle
        gsap.utils.toArray<HTMLElement>('[data-reveal="image"]').forEach((el) => {
          const img = el.querySelector("img");
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              once: true,
            },
          });

          tl.fromTo(
            el,
            { clipPath: "inset(8% 0% 0% 0%)", opacity: 0.2 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 1.05,
              ease: "power3.out",
              clearProps: "clipPath",
            }
          );

          if (img) {
            tl.from(
              img,
              {
                scale: 1.06,
                duration: 1.25,
                ease: "power2.out",
              },
              0
            );
          }
        });

        // 4. Sector Plates & Featured Project Monograph Rows
        gsap.utils
          .toArray<HTMLElement>('[data-reveal="sector"], [data-reveal="project"]')
          .forEach((el) => {
            gsap.from(el, {
              opacity: 0,
              y: yDistance,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 84%",
                once: true,
              },
            });
          });

        // 5. Staggered Numbered Lists
        gsap.utils.toArray<HTMLElement>("section").forEach((section) => {
          const items = section.querySelectorAll<HTMLElement>(
            '[data-reveal="stagger-item"]'
          );
          if (items.length === 0) return;

          gsap.from(items, {
            opacity: 0,
            y: isMobile ? 16 : 24,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: items[0],
              start: "top 86%",
              once: true,
            },
          });
        });

        // 6. Vision Section Subtle Parallax
        const parallaxTarget = root.querySelector<HTMLElement>(
          '[data-parallax="vision"]'
        );
        if (parallaxTarget) {
          gsap.fromTo(
            parallaxTarget,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: parallaxTarget.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }, root);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleSelectSector = (sector: BusinessSector) => {
    setDossier({ type: "sector", item: sector });
  };

  const handleSelectProject = (project: FeaturedProject) => {
    setDossier({ type: "project", item: project });
  };

  const handleInquire = (topic: string) => {
    setSelectedTopic(topic);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-ivory text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-navy focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-ivory"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <WhoWeAreSection />
        <BusinessSectorsSection onSelectSector={handleSelectSector} />
        <FeaturedProjectsSection onSelectProject={handleSelectProject} />
        <WhyNirmaSection />
        <VisionSection />
        <ContactCtaSection
          interest={selectedTopic}
          onInterestChange={setSelectedTopic}
        />
      </main>

      <Footer onSelectSector={handleSelectSector} />

      <DossierDrawer
        dossier={dossier}
        onClose={() => setDossier(null)}
        onInquire={handleInquire}
      />
    </div>
  );
}
