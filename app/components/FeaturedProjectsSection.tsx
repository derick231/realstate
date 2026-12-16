import Image from "next/image";
import { FEATURED_PROJECTS, type FeaturedProject } from "@/app/data/nirma";

interface FeaturedProjectsSectionProps {
  onSelectProject: (project: FeaturedProject) => void;
}

export function FeaturedProjectsSection({
  onSelectProject,
}: FeaturedProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="featured-projects-heading"
      className="bg-navy py-24 text-ivory sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-ivory/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              data-reveal="fade-up"
              className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold"
            >
              03 / Featured Projects
            </p>
            <h2
              id="featured-projects-heading"
              data-reveal="heading"
              className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-white sm:text-5xl lg:text-[3.5rem]"
            >
              Projects That Shape the Future.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p
              data-reveal="fade-up"
              className="text-[15px] leading-relaxed text-ivory/75 sm:text-base"
            >
              From landmark hospitality destinations to precision-engineered
              commercial infrastructure — a curated portfolio defining Nirma
              Group&apos;s commitment to architectural quality and lasting
              value.
            </p>
          </div>
        </div>

        {/* Portfolio Monograph Rows */}
        <div className="divide-y divide-ivory/15">
          {FEATURED_PROJECTS.map((project, idx) => {
            const imageFirstOnDesktop = idx % 2 === 0;
            return (
              <article
                key={project.id}
                data-reveal="project"
                className="group py-16 first:pt-16 last:pb-6 sm:py-20"
              >
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Project Photography */}
                  <div
                    className={`lg:col-span-7 ${
                      imageFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="block w-full overflow-hidden bg-navy-deep text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    </button>
                  </div>

                  {/* Project Monograph Copy */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-5 ${
                      imageFirstOnDesktop ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                          {project.sector}
                        </span>
                        <span className="font-serif text-lg text-ivory/45">
                          {project.index}
                        </span>
                      </div>

                      <h3 className="mt-4 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl lg:text-[2.65rem]">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs uppercase tracking-[0.18em] text-ivory/55">
                        {project.locationContext}
                      </p>

                      <p className="mt-6 text-[15px] leading-[1.8] text-ivory/80 sm:text-base">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-ivory/12 pt-6">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="relative inline-block pb-1 text-xs font-medium uppercase tracking-[0.22em] text-gold transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-[0.35] after:bg-current after:transition-transform after:duration-500 after:ease-out hover:text-ivory hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold focus-visible:after:scale-x-100"
                      >
                        View Project Dossier
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
