import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Fades/slides a block in once it scrolls into view.
 * direction: "up" | "down" | "left" | "right" | "none"
 */
export default function Reveal({
  children,
  as = "div",
  delay = 0,
  duration = 0.6,
  direction = "up",
  distance = 24,
  className = "",
  once = true,
  amount = 0.25,
  ...props
}) {
  const Comp = motion[as] ?? motion.div;

  const offsets = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {},
  };

  return (
    <Comp
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
      {...props}
    >
      {children}
    </Comp>
  );
}

/** Wraps a group of children and staggers their entrance as a unit comes into view. */
export function RevealGroup({
  children,
  as = "div",
  stagger = 0.08,
  delay = 0,
  className = "",
  once = true,
  amount = 0.2,
  ...props
}) {
  const Comp = motion[as] ?? motion.div;

  return (
    <Comp
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </Comp>
  );
}

const revealItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

export function RevealItem({ as = "div", className = "", children, ...props }) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp variants={revealItem} className={className} {...props}>
      {children}
    </Comp>
  );
}
