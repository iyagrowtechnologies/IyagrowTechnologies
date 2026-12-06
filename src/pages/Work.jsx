import { ArrowRight } from "lucide-react";
import Button from "../components/Button.jsx";
import CTASection from "../components/CTASection.jsx";
import Reveal from "../components/Reveal.jsx";
import Section, { Eyebrow } from "../components/Section.jsx";
import SlidingRow from "../components/SlidingRow.jsx";
import TiltCard from "../components/TiltCard.jsx";
import { projects, workCategories } from "../data/content.js";

export default function Work() {
  return (
    <>
      <Section className="relative overflow-hidden pt-16 pb-12 lg:pt-24 lg:pb-16">
        <div
          className="pointer-events-none absolute -top-32 left-[-10%] h-[480px] w-[480px] rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <Eyebrow center>Our Work</Eyebrow>
          <h1 className="text-4xl font-display font-bold tracking-tight text-text sm:text-5xl">
            Ideas Into Digital Experiences.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
            A selection of apps, SaaS platforms, and websites we&rsquo;ve
            built for clients across different industries.
          </p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-8 flex flex-wrap justify-center gap-2.5 sm:gap-3"
        >
          {workCategories.map((cat) => (
            <span
              key={cat}
              className="inline-flex items-center rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-text-secondary"
            >
              {cat}
            </span>
          ))}
        </Reveal>
      </Section>

      {/* SLIDING PROJECT SHOWCASE */}
      <div className="border-y border-border bg-surface py-14">
        <SlidingRow speed={45} gap="gap-7" className="px-4">
          {projects.map((project, index) => (
            <TiltCard
              key={project.title}
              className="group relative z-0 w-[260px] flex-none hover:z-10 sm:w-[300px]"
            >
              <div className="relative overflow-hidden rounded-[1.75rem] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)] transition-shadow duration-300 group-hover:shadow-[0_28px_56px_-16px_rgba(0,0,0,0.85)]">
                <div
                  className="pointer-events-none absolute inset-0 z-20 rounded-[1.75rem] ring-1 ring-border transition-all duration-300 group-hover:ring-2 group-hover:ring-primary"
                  aria-hidden="true"
                />

                <div className="aspect-[4/5] w-full overflow-hidden bg-bg">
                  <img
                    src={project.image}
                    alt={`${project.title} — built for ${project.client}`}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                  />
                </div>

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-bg/95 via-bg/40 to-transparent"
                  aria-hidden="true"
                />

                <span className="absolute top-4 left-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-surface/80 font-mono text-[11px] font-medium text-text backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                  <span className="font-mono text-[10px] font-medium tracking-[0.15em] text-primary uppercase">
                    {project.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg leading-tight font-bold text-text">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-text-secondary">
                    Built for {project.client}
                  </p>
                </div>
              </div>
            </TiltCard>
          ))}
        </SlidingRow>
      </div>

      <Section className="pt-10 pb-20 lg:pb-28">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-3xl border border-border bg-surface px-8 py-10 text-center text-text sm:px-14">
          <div>
            <h2 className="text-xl font-display font-bold sm:text-2xl">
              Have a project in mind?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
              Tell us what you want to build and let&rsquo;s start the
              conversation.
            </p>
          </div>
          <Button to="/contact" variant="primary" icon={ArrowRight}>
            Discuss Your Project
          </Button>
        </Reveal>

        <p className="mt-10 text-center text-sm text-text-secondary">
          Each project here reflects real client work — the problem, the
          solution, and the technology involved.
        </p>
      </Section>

      <CTASection />
    </>
  );
}
