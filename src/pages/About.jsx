import { motion } from "framer-motion";
import { Compass, Lightbulb, Target } from "lucide-react";
import Button from "../components/Button.jsx";
import CTASection from "../components/CTASection.jsx";
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import Section, { Eyebrow } from "../components/Section.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";
import TeamSection from "../components/TeamSection.jsx";
import { whyUs } from "../data/content.js";

const pillars = [
  {
    icon: Target,
    title: "Our Vision",
    desc: "To help businesses embrace useful technology and build a smarter, more connected digital future.",
  },
  {
    icon: Compass,
    title: "Our Mission",
    desc: "To transform business challenges into practical digital solutions through thoughtful engineering, innovation, and collaboration.",
  },
  {
    icon: Lightbulb,
    title: "Our Philosophy",
    desc: "Understand the problem. Build the right solution. Keep improving.",
  },
];

export default function About() {
  return (
    <>
      <Section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div
          className="pointer-events-none absolute top-0 left-[-10%] h-[420px] w-[420px] rounded-full bg-primary/[0.06] blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <Reveal direction="left">
            <Eyebrow>About IyaGrow</Eyebrow>
            <h1 className="text-4xl font-display font-bold tracking-tight text-text sm:text-5xl">
              Building Technology With Purpose.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-text-secondary sm:text-lg">
              IyaGrow Technologies is a software and technology company
              serving businesses across the UAE, India, and global markets.
              We specialize in custom website development, web applications,
              mobile apps, SaaS product development, business software, AI
              integration, and workflow automation.
            </p>
            <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              We believe technology should do more than look impressive. It
              should solve meaningful problems, simplify processes, and
              create better digital experiences. Our approach combines
              practical problem-solving, thoughtful design, and software
              engineering to turn business requirements into useful digital
              solutions.
            </p>
            <Button to="/contact" variant="primary" className="mt-8">
              Get to Know Us
            </Button>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[2rem] border border-border bg-surface p-6 text-text shadow-[0_30px_60px_-20px_rgba(0,0,0,0.65)] sm:p-10">
            <div
              className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-[0.06]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1.5px 1.5px, white 1.5px, transparent 0)",
                backgroundSize: "26px 26px",
              }}
              aria-hidden="true"
            />
            <p className="relative text-xl leading-relaxed font-semibold sm:text-2xl">
              &ldquo;Technology for growing businesses, startups, SMEs, and
              retailers — helping them transform ideas into practical digital
              solutions.&rdquo;
            </p>
            <p className="relative mt-8 text-sm font-bold tracking-[0.2em] text-primary uppercase">
              Build. Automate. Grow.
            </p>
            <div className="relative mt-10 grid grid-cols-3 gap-3 border-t border-border pt-8 sm:gap-4">
              {[
                ["UAE", "India", "Global"],
              ][0].map((label) => (
                <div key={label}>
                  <p className="text-sm font-bold text-text">{label}</p>
                  <p className="text-xs text-text-secondary">Markets served</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* PILLARS */}
      <Section bg="surface" className="border-y border-border py-20 lg:py-28">
        <RevealGroup as="div" stagger={0.1} className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {pillars.map((item) => (
            <RevealItem key={item.title}>
              <SpotlightCard className="overflow-hidden rounded-3xl border border-border bg-bg p-8 transition-transform duration-300 hover:-translate-y-1">
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-subtle text-primary">
                  <item.icon size={22} />
                </div>
                <h3 className="relative mt-5 text-lg font-bold text-text">
                  {item.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.desc}
                </p>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* WHY US (reused) */}
      <Section className="py-20 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Why IyaGrow</Eyebrow>
          <h2 className="text-3xl font-display font-bold tracking-tight text-text sm:text-4xl">
            Practical Thinking. Purposeful Engineering.
          </h2>
        </Reveal>
        <RevealGroup
          as="div"
          stagger={0.08}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyUs.map((item) => (
            <RevealItem
              key={item.title}
              className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/40 hover:bg-surface-hover"
            >
              <h3 className="text-base font-bold text-text">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {item.desc}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <TeamSection bg="surface" />

      <CTASection />
    </>
  );
}
