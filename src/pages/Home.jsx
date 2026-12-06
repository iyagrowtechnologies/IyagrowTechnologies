import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cloud,
  Globe,
  LayoutDashboard,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import CTASection from "../components/CTASection.jsx";
import FAQAccordion from "../components/FAQAccordion.jsx";
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import Section, { Eyebrow } from "../components/Section.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";
import {
  faqs,
  industries,
  process,
  services,
  trustStrip,
  whyUs,
} from "../data/content.js";

const serviceIcons = {
  Globe,
  LayoutDashboard,
  Smartphone,
  Cloud,
  Workflow,
  Sparkles,
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Home() {
  const { scrollY } = useScroll();
  const blob1Y = useTransform(scrollY, [0, 700], [0, -90]);
  const blob2Y = useTransform(scrollY, [0, 700], [0, 60]);

  return (
    <>
      {/* HERO */}
      <Section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28">
        <motion.div
          style={{ y: blob1Y }}
          className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <motion.div
          style={{ y: blob2Y }}
          className="pointer-events-none absolute top-20 left-[-15%] h-[420px] w-[420px] rounded-full bg-primary/[0.06] blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
            }}
          >
            <motion.div variants={heroItem}>
              <Eyebrow>Custom Software &amp; Digital Products</Eyebrow>
            </motion.div>
            <motion.h1
              variants={heroItem}
              className="text-4xl leading-[1.08] font-display font-bold tracking-tight text-text sm:text-5xl lg:text-6xl"
            >
              Technology That Moves Your{" "}
              <span className="text-gradient-brand">Business Forward.</span>
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              We design and develop custom websites, web applications, mobile
              apps, SaaS products, and business software that solve real
              problems and help businesses work smarter.
            </motion.p>
            <motion.p
              variants={heroItem}
              className="mt-3 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              From an early-stage idea to a business-ready digital product,
              we turn your requirements into practical, scalable technology
              solutions.
            </motion.p>

            <motion.div variants={heroItem} className="mt-9 flex flex-wrap items-center gap-4">
              <Button to="/contact" variant="primary" icon={ArrowRight}>
                Discuss Your Project
              </Button>
              <Button to="/services" variant="secondary">
                Explore Our Services
              </Button>
            </motion.div>

            <motion.p
              variants={heroItem}
              className="mt-8 text-sm font-semibold tracking-wide text-text-secondary italic"
            >
              Custom Technology. Smarter Operations. Sustainable Growth.
            </motion.p>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative mx-auto min-h-[320px] w-full max-w-md overflow-hidden rounded-[2rem] border border-border bg-surface p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] sm:aspect-square sm:p-10 lg:mr-0 lg:ml-auto"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1.5px 1.5px, white 1.5px, transparent 0)",
                  backgroundSize: "26px 26px",
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-10 -bottom-10 h-56 w-56 rounded-full bg-primary/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-primary-subtle px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-primary uppercase">
                    IyaGrow
                  </span>
                  <ArrowUpRight className="text-primary" size={20} />
                </div>
                <motion.div
                  className="space-y-3"
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.12, delayChildren: 0.6 } },
                  }}
                >
                  {["Build", "Automate", "Grow"].map((word, i) => (
                    <motion.div
                      key={word}
                      variants={{
                        hidden: { opacity: 0, x: -16 },
                        show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                      }}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 rounded-2xl border border-border/60 bg-bg/70 px-4 py-3 backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-surface-hover"
                      style={{ marginLeft: `${i * 12}px` }}
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary font-mono text-xs font-semibold text-on-primary">
                        {i + 1}
                      </span>
                      <span className="text-sm font-semibold text-text">
                        {word}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
                <p className="font-mono text-xs font-medium tracking-wide text-text-secondary">
                  UAE · India · Global Markets
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Section>

      {/* TRUST STRIP */}
      <Section bg="surface" className="border-t border-border py-8">
        <RevealGroup
          as="div"
          stagger={0.1}
          className="flex flex-col items-center justify-center gap-4 text-center sm:flex-row sm:gap-10"
        >
          {trustStrip.map((item) => (
            <RevealItem key={item} className="flex items-center gap-2">
              <Check size={16} className="text-primary" strokeWidth={3} />
              <span className="text-sm font-semibold text-text-secondary">
                {item}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-border bg-bg py-5">
        <div className="marquee-track">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex shrink-0 items-center" aria-hidden={loop === 1}>
              {services.map((service) => (
                <span
                  key={service.id}
                  className="flex items-center gap-8 px-8 font-mono text-sm font-medium tracking-wide text-text-secondary uppercase"
                >
                  {service.title}
                  <span className="h-1 w-1 rounded-full bg-primary/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* INTRODUCTION */}
      <Section className="py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="left">
            <Eyebrow>Our Philosophy</Eyebrow>
            <h2 className="text-3xl font-display font-bold tracking-tight text-text sm:text-4xl">
              More Than Code. Technology Built Around Your Business.
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.1} className="flex flex-col justify-center">
            <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
              Every business has different challenges. Your technology should
              reflect that.
            </p>
            <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              At IyaGrow Technologies, we focus on understanding how your
              business works before designing the right digital solution.
              From improving everyday operations to building entirely new
              products, we help transform business requirements into
              purposeful software.
            </p>
            <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              Our goal is simple: make technology useful, practical, and
              ready to grow with your business.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-primary-hover"
            >
              Discover What We Do
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </Section>

      {/* SERVICES */}
      <Section bg="surface" className="border-y border-border py-20 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Our Services</Eyebrow>
          <h2 className="text-3xl font-display font-bold tracking-tight text-text sm:text-4xl">
            Digital Solutions. Built for Real Business Needs.
          </h2>
          <p className="mt-4 text-base text-text-secondary sm:text-lg">
            Whether you&rsquo;re launching a new idea, improving an existing
            system, or automating everyday operations, we help you identify
            and build the right solution.
          </p>
        </Reveal>

        <RevealGroup
          as="div"
          stagger={0.08}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <RevealItem key={service.id}>
                <SpotlightCard
                  as={Link}
                  to={`/services#${service.id}`}
                  className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-bg p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)]"
                >
                  <div className="relative flex items-start justify-between">
                    <motion.div
                      whileHover={{ rotate: -6, scale: 1.08 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-subtle text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-on-primary"
                    >
                      <Icon size={22} />
                    </motion.div>
                    <span className="font-mono text-xs font-medium text-text-muted">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="relative mt-5 text-lg font-bold text-text">
                    {service.title}
                  </h3>
                  <p className="relative mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                    {service.summary}
                  </p>
                  <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                    Learn more
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <div className="mt-14 text-center">
          <Button to="/contact" variant="primary">
            Not Sure What You Need? Let&rsquo;s Find the Right Solution.
          </Button>
        </div>
      </Section>

      {/* APPROACH */}
      <Section className="py-20 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Our Approach</Eyebrow>
          <h2 className="text-3xl font-display font-bold tracking-tight text-text sm:text-4xl">
            From Business Challenge to Working Solution.
          </h2>
          <p className="mt-4 text-base text-text-secondary sm:text-lg">
            Good technology starts with the right questions. Our process
            focuses on understanding your needs, defining the scope, and
            developing a solution with a clear purpose.
          </p>
        </Reveal>

        <RevealGroup
          as="div"
          stagger={0.1}
          className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {process.map((item, index) => (
            <RevealItem key={item.step} className="relative">
              <div className="flex items-center gap-4">
                <motion.span
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 + 0.15 }}
                  className="font-mono text-3xl font-medium text-primary/40"
                >
                  {item.step}
                </motion.span>
                {index < process.length - 1 && (
                  <span className="hidden h-px flex-1 bg-border lg:block" />
                )}
              </div>
              <h3 className="mt-4 text-lg font-bold text-text">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {item.desc}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-14 text-center">
          <Button to="/contact" variant="secondary">
            Start a Conversation
          </Button>
        </div>
      </Section>

      {/* WHY IYAGROW */}
      <Section bg="surface" className="border-y border-border py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <Reveal direction="left">
            <Eyebrow>Why IyaGrow</Eyebrow>
            <h2 className="text-3xl font-display font-bold tracking-tight text-text sm:text-4xl">
              Practical Thinking. Purposeful Engineering.
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-text-secondary">
              We build technology the way a trusted partner would — with
              clarity, transparency, and a focus on what actually moves your
              business forward.
            </p>
          </Reveal>

          <RevealGroup as="div" stagger={0.08} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {whyUs.map((item) => (
              <RevealItem
                key={item.title}
                className="rounded-2xl border border-border bg-bg/70 p-6 transition-colors hover:border-primary/50 hover:bg-surface-hover"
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
        </div>
      </Section>

      {/* INDUSTRIES */}
      <Section className="py-20 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Who We Work With</Eyebrow>
          <h2 className="text-3xl font-display font-bold tracking-tight text-text sm:text-4xl">
            Technology for Businesses Ready to Grow.
          </h2>
          <p className="mt-4 text-base text-text-secondary sm:text-lg">
            We help businesses explore, build, and improve digital solutions
            across different industries.
          </p>
        </Reveal>

        <RevealGroup
          as="div"
          stagger={0.06}
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
        >
          {industries.map((item) => (
            <RevealItem key={item.title} className="bg-surface p-8 transition-colors hover:bg-surface-hover">
              <h3 className="text-base font-bold text-text">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {item.desc}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-10 text-center text-sm text-text-secondary">
          Whether you&rsquo;re starting from scratch or improving an existing
          operation, we can discuss the right approach for your needs.
        </p>
        <div className="mt-6 text-center">
          <Button to="/contact" variant="primary">
            Tell Us About Your Business
          </Button>
        </div>
      </Section>

      {/* FAQ */}
      <Section bg="surface" className="border-t border-border py-20 lg:py-28">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal direction="left">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-3xl font-display font-bold tracking-tight text-text sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              Can&rsquo;t find what you&rsquo;re looking for?
            </p>
            <Button to="/contact" variant="secondary" className="mt-4">
              Ask Us Directly
            </Button>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <FAQAccordion faqs={faqs} />
          </Reveal>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
