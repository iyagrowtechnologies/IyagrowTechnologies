import { Link } from "react-router-dom";
import { brand, nav } from "../data/content.js";
import Logo from "./Logo.jsx";
import Reveal, { RevealGroup, RevealItem } from "./Reveal.jsx";

const currentYear = new Date().getFullYear();

const serviceLinks = [
  { label: "Website Development", to: "/services#website-development" },
  { label: "Web Applications", to: "/services#web-application-development" },
  { label: "Mobile Apps", to: "/services#mobile-app-development" },
  { label: "SaaS Development", to: "/services#saas-development" },
  { label: "Business Automation", to: "/services#business-automation" },
  { label: "AI & Integration", to: "/services#ai-integration" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-graphite text-white">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-mint/[0.06] blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <RevealGroup
          as="div"
          stagger={0.08}
          className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4"
        >
          <RevealItem>
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm text-white/60">
              {brand.tagline}
            </p>
            <p className="mt-4 font-mono text-xs font-medium tracking-[0.22em] text-mint-light uppercase">
              Build. Automate. Grow.
            </p>
          </RevealItem>

          <RevealItem>
            <h4 className="font-mono text-xs font-medium tracking-[0.15em] text-white/70 uppercase">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/60 transition-colors hover:text-mint-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </RevealItem>

          <RevealItem>
            <h4 className="font-mono text-xs font-medium tracking-[0.15em] text-white/70 uppercase">
              Services
            </h4>
            <ul className="mt-4 space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/60 transition-colors hover:text-mint-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </RevealItem>

          <RevealItem>
            <h4 className="font-mono text-xs font-medium tracking-[0.15em] text-white/70 uppercase">
              Get in Touch
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="transition-colors hover:text-mint-light"
                >
                  {brand.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${brand.phoneUAEHref}`}
                  className="transition-colors hover:text-mint-light"
                >
                  {brand.phoneUAE} (UAE)
                </a>
              </li>
              <li>
                <a
                  href={`tel:${brand.phoneIndiaHref}`}
                  className="transition-colors hover:text-mint-light"
                >
                  {brand.phoneIndia} (India)
                </a>
              </li>
            </ul>
          </RevealItem>
        </RevealGroup>

        <Reveal
          delay={0.1}
          className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center"
        >
          <p>© {currentYear} IyaGrow Technologies. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="cursor-default">Privacy Policy</span>
            <span className="cursor-default">Terms &amp; Conditions</span>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
