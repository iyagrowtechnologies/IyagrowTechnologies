export function Eyebrow({ children, center = false }) {
  return (
    <p
      className={`mb-3 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.22em] text-primary uppercase ${
        center ? "justify-center" : ""
      }`}
    >
      <span className="inline-block h-px w-5 bg-current opacity-60" />
      {children}
    </p>
  );
}

export default function Section({
  id,
  className = "",
  bg = "bg",
  children,
}) {
  const bgClass =
    bg === "platinum" || bg === "surface" || bg === "forest" || bg === "graphite"
      ? "bg-surface text-text"
      : "bg-bg text-text";

  return (
    <section id={id} className={`${bgClass} ${className}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">{children}</div>
    </section>
  );
}
