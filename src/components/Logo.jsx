export default function Logo({ variant = "dark", className = "" }) {
  const src = variant === "light" ? "/logo-white.png" : "/logo.png";

  return (
    <img
      src={src}
      alt="IyaGrow Technologies"
      className={`h-7 w-auto sm:h-8 ${className}`}
    />
  );
}
