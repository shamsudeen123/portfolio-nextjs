import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion";
import type { ElementType, ReactNode } from "react";

/** A card with a soft accent glow that follows the cursor and a gentle lift on hover. */
const Spotlight = ({
  children,
  className = "",
  as = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  [key: string]: unknown;
}) => {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const reduce = useReducedMotion();
  const glow = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, var(--spot), transparent 70%)`;
  const Tag = motion(as as "div");

  return (
    <Tag
      {...rest}
      className={`spot ${className}`}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      onMouseMove={(e: React.MouseEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
    >
      <motion.span className="spot__glow" aria-hidden style={{ background: glow }} />
      {children}
    </Tag>
  );
};

export default Spotlight;
