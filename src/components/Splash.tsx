import { AnimatePresence, animate, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";

const KEY = "splash-seen";
const steps = ["Loading models", "Wiring up agents", "Compiling interface", "Ready"];

/**
 * Intro screen shown once per browser session. It is in the server HTML so the
 * page never flashes un-themed content; the inline script in _document.tsx
 * hides it instantly for returning visitors and a CSS failsafe removes it if
 * JavaScript never runs.
 */
const Splash = () => {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);

  const finish = () => {
    try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ }
    setShow(false);
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || document.documentElement.classList.contains("splash-seen")) {
      finish();
      return;
    }
    document.body.style.overflow = "hidden";
    const controls = animate(0, 100, {
      duration: 2.2,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setPct(Math.round(v)),
      onComplete: () => setTimeout(finish, 350),
    });
    const onKey = (e: KeyboardEvent) => (e.key === "Escape" || e.key === "Enter") && finish();
    window.addEventListener("keydown", onKey);
    return () => {
      controls.stop();
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!show) document.body.style.overflow = "";
  }, [show]);

  const step = steps[Math.min(steps.length - 1, Math.floor(pct / 26))];

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="splash" role="status" aria-label="Loading portfolio" exit={{ transition: { duration: 0.9 } }}>
          <motion.div className="splash__panel splash__panel--top" exit={{ y: "-100%" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} />
          <motion.div className="splash__panel splash__panel--bottom" exit={{ y: "100%" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} />

          <motion.div className="splash__center" exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35 }}>
            <div className="splash__mark">
              <svg viewBox="0 0 120 120" aria-hidden>
                <defs>
                  <linearGradient id="splash-g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="54" className="splash__track" />
                <motion.circle
                  cx="60" cy="60" r="54"
                  className="splash__ring"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: pct / 100 }}
                  transition={{ duration: 0.1 }}
                />
              </svg>
              <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
                {profile.initials}
              </motion.span>
            </div>

            <motion.p className="splash__name" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
              {profile.name}
            </motion.p>
            <motion.p className="splash__role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }}>
              AI Engineer · Full Stack · Forward Deployed
            </motion.p>

            <div className="splash__meta" aria-hidden>
              <span>{step}…</span>
              <span className="splash__pct">{String(pct).padStart(3, "0")}</span>
            </div>
            <div className="splash__bar" aria-hidden><i style={{ transform: `scaleX(${pct / 100})` }} /></div>
          </motion.div>

          <button type="button" className="splash__skip" onClick={finish}>Skip</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Splash;
