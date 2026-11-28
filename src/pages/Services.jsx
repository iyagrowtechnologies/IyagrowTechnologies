import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Cloud,
  Globe,
  LayoutDashboard,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Button from "../components/Button.jsx";
import CTASection from "../components/CTASection.jsx";
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import Section, { Eyebrow } from "../components/Section.jsx";
import { services } from "../data/content.js";

const serviceIcons = {
  Globe,
  LayoutDashboard,
  Smartphone,
  Cloud,
  Workflow,
  Sparkles,
};

export default function Services() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    }
  }, [hash]);

  return (
    <>
      <Section className="relative overflow-hidden pt-16 pb-16 lg:pt-20 lg:pb-20">
        <div
          className="pointer-events-none absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-mint/10 blur-3xl"
          aria-hidden="true"
        />
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <Eyebrow center>Our Services</Eyebrow>
          <h1 className="text-4xl font-display font-bold tracking-tight text-graphite sm:text-5xl">
            Digital Solutions. Built for Real Business Needs.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-graphite/60 sm:text-lg">
            Whether you&rsquo;re launching a new idea, improving an existing
            system, or automating everyday operations, we help you identify
            and build the right solution.
          </p>
        </Reveal>

        <RevealGroup
          as="div"
          stagger={0.05}
          delay={0.2}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {services.map((service) => (
            <RevealItem key={service.id}>
              <a
                href={`#${service.id}`}
                className="rounded-full border border-graphite/10 px-4 py-2 text-xs font-semibold text-graphite/60 transition-colors hover:border-forest/30 hover:text-forest"
              >
                {service.title}
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {services.map((service, index) => {
        const Icon = serviceIcons[service.icon];
        const alt = index % 2 === 1;
        return (
          <Section
            key={service.id}
            id={service.id}
            bg={alt ? "platinum" : "white"}
            className="scroll-mt-24 py-16 lg:py-20"
          >
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <Reveal
                direction={alt ? "right" : "left"}
                className={alt ? "lg:order-2" : ""}
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    initial={{ rotate: -8, scale: 0.85 }}
                    whileInView={{ rotate: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest text-white"
                  >
                    <Icon size={26} />
                  </motion.div>
                  <span className="font-mono text-sm font-medium text-graphite/30">
                    {service.number} / {String(services.length).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="mt-6 text-2xl font-display font-bold tracking-tight text-graphite sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-graphite/60">
                  {service.summary}
                </p>
                <Button to="/contact" variant="primary" className="mt-7" icon={ArrowRight}>
                  {service.cta}
                </Button>
              </Reveal>

              <RevealGroup
                as="div"
                stagger={0.08}
                className={alt ? "lg:order-1" : ""}
              >
                <p className="mb-4 text-xs font-bold tracking-[0.2em] text-graphite/40 uppercase">
                  What we can build
                </p>
                <ul className="space-y-3">
                  {service.items.map((item) => (
                    <RevealItem
                      key={item}
                      as="li"
                      className="flex items-start gap-3 rounded-2xl border border-graphite/10 bg-white p-4"
                    >
                      <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-mint/10 text-mint">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <span className="text-sm font-medium text-graphite/75">
                        {item}
                      </span>
                    </RevealItem>
                  ))}
                </ul>
              </RevealGroup>
            </div>
          </Section>
        );
      })}

      <Section className="pb-20 text-center lg:pb-28">
        <Reveal>
          <h2 className="text-2xl font-bold text-graphite sm:text-3xl">
            Not Sure What You Need?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base text-graphite/55">
            Let&rsquo;s find the right solution together.
          </p>
          <Button to="/contact" variant="primary" className="mt-6">
            Let&rsquo;s Find the Right Solution
          </Button>
        </Reveal>
      </Section>

      <CTASection />
    </>
  );
}
