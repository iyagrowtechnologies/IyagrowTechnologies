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
    <footer className="relative overflow-hidden border-t border-border bg-bg text-text">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-primary/[0.08] blur-3xl"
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
            <p className="mt-4 max-w-xs text-sm text-text-secondary">
              {brand.tagline}
            </p>
            <p className="mt-4 font-mono text-xs font-medium tracking-[0.22em] text-primary uppercase">
              Build. Automate. Grow.
            </p>
          </RevealItem>

          <RevealItem>
            <h4 className="font-mono text-xs font-medium tracking-[0.15em] text-text uppercase">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-text-secondary transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </RevealItem>

          <RevealItem>
            <h4 className="font-mono text-xs font-medium tracking-[0.15em] text-text uppercase">
              Services
            </h4>
            <ul className="mt-4 space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-text-secondary transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </RevealItem>

          <RevealItem>
            <h4 className="font-mono text-xs font-medium tracking-[0.15em] text-text uppercase">
              Get in Touch
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-text-secondary">
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="transition-colors hover:text-primary"
                >
                  {brand.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${brand.phoneUAEHref}`}
                  className="transition-colors hover:text-primary"
                >
                  {brand.phoneUAE} (UAE)
                </a>
              </li>
              <li>
                <a
                  href={`tel:${brand.phoneIndiaHref}`}
                  className="transition-colors hover:text-primary"
                >
                  {brand.phoneIndia} (India)
                </a>
              </li>
              <li>
                <a
                  href={brand.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Follow IyaGrow Technologies on Instagram"
                  className="inline-flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>@iyagrowtech</span>
                </a>
              </li>
            </ul>
          </RevealItem>
        </RevealGroup>

        <Reveal
          delay={0.1}
          className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-text-secondary sm:flex-row sm:items-center"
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
