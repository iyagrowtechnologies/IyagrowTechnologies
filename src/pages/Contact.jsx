import { motion } from "framer-motion";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import Section, { Eyebrow } from "../components/Section.jsx";
import { brand, services } from "../data/content.js";

const initialForm = {
  name: "",
  business: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `Project Enquiry — ${form.service || "New Project"}`;
    const bodyLines = [
      `Name: ${form.name}`,
      `Business: ${form.business || "-"}`,
      `Email: ${form.email}`,
      `Phone / WhatsApp: ${form.phone || "-"}`,
      `Service Required: ${form.service || "-"}`,
      `Estimated Budget: ${form.budget || "-"}`,
      `Expected Timeline: ${form.timeline || "-"}`,
      "",
      "Project details:",
      form.message,
    ];
    const mailto = `mailto:${brand.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    window.location.href = mailto;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Section className="flex min-h-[70vh] items-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-lg text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 16 }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-subtle text-primary"
          >
            <CheckCircle2 size={32} />
          </motion.div>
          <h1 className="mt-6 text-2xl font-bold text-text sm:text-3xl">
            Thank you for contacting IyaGrow Technologies.
          </h1>
          <p className="mt-3 text-base text-text-secondary">
            Your enquiry has been submitted successfully. Your email client
            should have opened with your details pre-filled &mdash; please
            hit send so our team receives it. We&rsquo;ll get back to you
            shortly.
          </p>
          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              setSubmitted(false);
            }}
            className="mt-8 text-sm font-bold text-primary transition-colors hover:text-primary-hover"
          >
            Send another enquiry
          </button>
        </motion.div>
      </Section>
    );
  }

  return (
    <>
      <Section className="relative overflow-hidden pt-16 pb-20 lg:pt-20 lg:pb-28">
        <div
          className="pointer-events-none absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <Eyebrow center>Contact Us</Eyebrow>
          <h1 className="text-4xl font-display font-bold tracking-tight text-text sm:text-5xl">
            Let&rsquo;s Talk About Your Project.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
            Have an idea or a business challenge to solve? Share a few
            details so we can understand your requirements and discuss the
            next steps.
          </p>
        </Reveal>

        <div className="relative mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* CONTACT INFO */}
          <RevealGroup as="div" stagger={0.08} className="space-y-5">
            <RevealItem>
              <motion.a
                whileHover={{ y: -3 }}
                href={`mailto:${brand.email}`}
                className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/50 hover:bg-surface-hover"
              >
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-primary-subtle text-primary">
                  <Mail size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold tracking-wide text-text-secondary uppercase">
                    Business Email
                  </span>
                  <span className="mt-1 block break-all text-sm font-semibold text-text sm:break-normal">
                    {brand.email}
                  </span>
                </span>
              </motion.a>
            </RevealItem>

            <RevealItem>
              <motion.a
                whileHover={{ y: -3 }}
                href={`tel:${brand.phoneUAEHref}`}
                className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/50 hover:bg-surface-hover"
              >
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-primary-subtle text-primary">
                  <Phone size={19} />
                </span>
                <span>
                  <span className="block text-xs font-bold tracking-wide text-text-secondary uppercase">
                    UAE / WhatsApp
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-text">
                    {brand.phoneUAE}
                  </span>
                </span>
              </motion.a>
            </RevealItem>

            <RevealItem>
              <motion.a
                whileHover={{ y: -3 }}
                href={`tel:${brand.phoneIndiaHref}`}
                className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/50 hover:bg-surface-hover"
              >
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-primary-subtle text-primary">
                  <Phone size={19} />
                </span>
                <span>
                  <span className="block text-xs font-bold tracking-wide text-text-secondary uppercase">
                    India / WhatsApp
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-text">
                    {brand.phoneIndia}
                  </span>
                </span>
              </motion.a>
            </RevealItem>

            <RevealItem>
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-primary-subtle text-primary">
                  <MapPin size={19} />
                </span>
                <span>
                  <span className="block text-xs font-bold tracking-wide text-text-secondary uppercase">
                    Serving
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-text">
                    UAE · India · Global Markets
                  </span>
                </span>
              </div>
            </RevealItem>
          </RevealGroup>

          {/* FORM */}
          <Reveal
            as="form"
            direction="right"
            delay={0.1}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-border bg-surface p-6 sm:p-9"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Full Name" required>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={update("name")}
                  className={inputClass}
                  placeholder="Your name"
                />
              </Field>
              <Field label="Business Name">
                <input
                  type="text"
                  value={form.business}
                  onChange={update("business")}
                  className={inputClass}
                  placeholder="Your company"
                />
              </Field>
              <Field label="Work Email" required>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  className={inputClass}
                  placeholder="you@company.com"
                />
              </Field>
              <Field label="Phone / WhatsApp">
                <input
                  type="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  className={inputClass}
                  placeholder="+971 5xx xxx xxx"
                />
              </Field>
              <Field label="Service Required" required>
                <select
                  required
                  value={form.service}
                  onChange={update("service")}
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </Field>
              <Field label="Estimated Project Budget">
                <input
                  type="text"
                  value={form.budget}
                  onChange={update("budget")}
                  className={inputClass}
                  placeholder="e.g. AED 15,000 – 30,000"
                />
              </Field>
              <Field label="Expected Timeline" className="sm:col-span-2">
                <input
                  type="text"
                  value={form.timeline}
                  onChange={update("timeline")}
                  className={inputClass}
                  placeholder="e.g. 6–8 weeks"
                />
              </Field>
              <Field
                label="Tell Us About Your Project"
                required
                className="sm:col-span-2"
              >
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  className={`${inputClass} resize-none`}
                  placeholder="Describe your business challenge, idea, or what you'd like to build..."
                />
              </Field>
            </div>

            <motion.button
              type="submit"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 w-full rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-on-primary transition-colors duration-200 hover:bg-primary-hover active:bg-primary-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Send Project Enquiry
            </motion.button>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

const inputClass =
  "w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-text-muted outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-50";

function Field({ label, required, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-bold tracking-wide text-text-secondary uppercase">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
    </label>
  );
}
