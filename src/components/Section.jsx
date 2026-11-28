export function Eyebrow({ children, light = false, center = false }) {
  return (
    <p
      className={`mb-3 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.22em] uppercase ${
        light ? "text-mint-light" : "text-mint"
      } ${center ? "justify-center" : ""}`}
    >
      <span className="inline-block h-px w-5 bg-current opacity-60" />
      {children}
    </p>
  );
}

export default function Section({
  id,
  className = "",
  bg = "white",
  children,
}) {
  const bgClass =
    bg === "platinum"
      ? "bg-platinum"
      : bg === "forest"
        ? "bg-forest text-white"
        : bg === "graphite"
          ? "bg-graphite text-white"
          : "bg-white";

  return (
    <section id={id} className={`${bgClass} ${className}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">{children}</div>
    </section>
  );
}
