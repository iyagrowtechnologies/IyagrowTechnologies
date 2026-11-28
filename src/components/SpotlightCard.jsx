import { forwardRef, useRef } from "react";
import { SpotlightGlow } from "./Spotlight.jsx";

/** A card root that tracks the cursor and renders a soft radial highlight under it. */
const SpotlightCard = forwardRef(function SpotlightCard(
  { as: Comp = "div", className = "", children, color, size, onMouseMove, ...props },
  forwardedRef,
) {
  const localRef = useRef(null);

  const setRefs = (node) => {
    localRef.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  const handleMove = (e) => {
    const el = localRef.current;
    if (el && window.matchMedia("(pointer: fine)").matches) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  return (
    <Comp
      ref={setRefs}
      onMouseMove={handleMove}
      className={`group relative ${className}`}
      {...props}
    >
      <SpotlightGlow color={color} size={size} />
      {children}
    </Comp>
  );
});

export default SpotlightCard;
