import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/** Counts a value like "5K+" or "90%+" up from zero when it scrolls into view. */
const Counter = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);

  useEffect(() => {
    if (!inView || reduce || !match || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, Number(match[1]), {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => (el.textContent = Math.round(v) + match[2]),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return <span ref={ref}>{value}</span>;
};

export default Counter;
