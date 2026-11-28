import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/** A card that tilts in 3D toward the cursor and lifts slightly on hover. */
export default function TiltCard({
  children,
  className = "",
  maxTilt = 10,
  liftScale = 1.04,
  ...props
}) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const scale = useMotionValue(1);

  const springConfig = { stiffness: 260, damping: 20, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-maxTilt, maxTilt]), springConfig);
  const springScale = useSpring(scale, springConfig);

  const handleMove = (e) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleEnter = () => scale.set(liftScale);
  const handleLeave = () => {
    px.set(0);
    py.set(0);
    scale.set(1);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        scale: springScale,
        transformPerspective: 900,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
