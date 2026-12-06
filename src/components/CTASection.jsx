import { ArrowRight } from "lucide-react";
import Button from "./Button.jsx";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

export default function CTASection() {
  return (
    <Section bg="surface" className="relative overflow-hidden border-t border-border py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1.5px 1.5px, white 1.5px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
        aria-hidden="true"
      />
      <Reveal className="relative mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-display font-bold tracking-tight text-text sm:text-4xl lg:text-5xl">
          Have a Business Challenge?
          <br />
          Let&rsquo;s Build the Solution.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-text-secondary sm:text-lg">
          Tell us what you want to build, improve, or automate. We&rsquo;ll
          explore a practical approach aligned with your requirements.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button to="/contact" variant="primary" icon={ArrowRight}>
            Discuss Your Project
          </Button>
          <Button to="/contact" variant="ghostLight">
            Contact Our Team
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
