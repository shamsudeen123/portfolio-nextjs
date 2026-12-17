import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";
import { Download, Mail } from "./Icons";

/** Appears after the hero so a recruiter can grab the resume or reach out from any section. */
const StickyCta = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const contact = document.getElementById("contact");
      const nearContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.6 : false;
      setShow(window.scrollY > 700 && !nearContact);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="sticky-cta"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3 }}
        >
          <a className="btn btn--primary btn--sm" href={profile.resume} download>
            <Download width={16} height={16} /> Resume
          </a>
          <a className="btn btn--secondary btn--sm" href="#contact">
            <Mail width={16} height={16} /> Hire me
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyCta;
