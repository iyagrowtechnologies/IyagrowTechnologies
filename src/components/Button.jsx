import { motion, useMotionValue, useSpring } from "framer-motion";
import { Link } from "react-router-dom";

const MotionLink = motion.create(Link);
const MotionAnchor = motion.create("a");
const MotionButton = motion.create("button");

const base =
  "relative inline-flex max-w-full items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-center text-sm font-semibold transition-colors duration-200 sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const variants = {
  primary:
    "bg-primary text-on-primary shadow-[0_8px_24px_-8px_rgba(0,0,0,0.55)] hover:bg-primary-hover active:bg-primary-active hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.65)]",
  secondary:
    "border border-border text-text bg-surface hover:bg-surface-hover hover:border-primary/50 hover:text-primary",
  ghostLight:
    "border border-border text-text hover:bg-surface-hover hover:border-primary/40",
  mint: "bg-primary text-on-primary shadow-[0_8px_24px_-8px_rgba(0,0,0,0.55)] hover:bg-primary-hover active:bg-primary-active hover:shadow-[0_12px_30px_-6px_rgba(0,0,0,0.65)]",
};

const magneticVariants = new Set(["primary", "mint"]);

function useMagnetic(strength = 10) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.6 });

  const onMouseMove = (e) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * strength);
    y.set(((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * strength);
  };
  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { style: { x: springX, y: springY }, onMouseMove, onMouseLeave };
}

export default function Button({
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  children,
  icon: Icon,
}) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const magnetic = useMagnetic();
  const isMagnetic = magneticVariants.has(variant);

  const interactionProps = isMagnetic
    ? {
      style: magnetic.style,
      onMouseMove: magnetic.onMouseMove,
      onMouseLeave: magnetic.onMouseLeave,
      whileHover: { scale: 1.035 },
      whileTap: { scale: 0.94 },
      transition: { type: "spring", stiffness: 420, damping: 24 },
    }
    : {
      whileHover: { y: -2 },
      whileTap: { scale: 0.96, y: 0 },
      transition: { type: "spring", stiffness: 500, damping: 30 },
    };

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {Icon && <Icon size={16} strokeWidth={2.5} />}
      </span>
      {isMagnetic && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-white/15 transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
      )}
    </>
  );

  if (to) {
    return (
      <MotionLink to={to} onClick={onClick} className={`group ${classes}`} {...interactionProps}>
        {content}
      </MotionLink>
    );
  }

  if (href) {
    return (
      <MotionAnchor
        href={href}
        className={`group ${classes}`}
        target="_blank"
        rel="noreferrer"
        {...interactionProps}
      >
        {content}
      </MotionAnchor>
    );
  }

  return (
    <MotionButton type={type} onClick={onClick} className={`group ${classes}`} {...interactionProps}>
      {content}
    </MotionButton>
  );
}
