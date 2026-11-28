import { team } from "../data/content.js";
import Reveal from "./Reveal.jsx";
import Section, { Eyebrow } from "./Section.jsx";

export default function TeamSection({ bg = "white" }) {
  return (
    <Section bg={bg} className="py-20 lg:py-28">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow center>Our Team</Eyebrow>
        <h2 className="text-3xl font-display font-bold tracking-tight text-graphite sm:text-4xl">
          The People Behind IyaGrow.
        </h2>
        <p className="mt-4 text-base text-graphite/60 sm:text-lg">
          A small, focused team that takes your project from idea to
          delivery — with clear ownership at every stage.
        </p>
      </Reveal>

      <div className="mt-16 space-y-16 lg:space-y-24">
        {team.map((member, index) => {
          const alt = index % 2 === 1;
          return (
            <div
              key={member.name}
              className="grid grid-cols-1 items-center gap-6 border-b border-graphite/10 pb-12 lg:grid-cols-[0.35fr_1fr] lg:gap-16"
            >
              <Reveal
                direction={alt ? "left" : "right"}
                delay={0.1}
              >
                <Eyebrow>{member.role}</Eyebrow>
                <h3 className="text-2xl font-display font-bold tracking-tight text-graphite">
                  {member.name}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-graphite/60">
                  {member.bio}
                </p>
              </Reveal>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
