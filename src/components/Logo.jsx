export default function Logo({ variant = "light", className = "" }) {
  const src = variant === "light" ? "./logo-white.svg" : "./logo.png";

  return (
    <img
      src={src}
      alt="IyaGrow Technologies"
      className={`h-7 w-auto sm:h-8 ${className}`}
    />
  );
}
