import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/portfolio";
import { Download } from "./Icons";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled || open ? "nav--solid" : ""}`}>
      <div className="container nav__inner">
        <a href="#home" className="brand" onClick={close}>
          <span className="brand__mark" aria-hidden>{profile.initials}</span>
          <span className="brand__name">{profile.name}</span>
        </a>

        <nav id="primary-nav" className={`nav__links ${open ? "is-open" : ""}`} aria-label="Primary">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? "is-active" : undefined}
              aria-current={active === l.id ? "true" : undefined}
              onClick={close}
            >
              {l.label}
            </a>
          ))}
          <a className="btn btn--primary nav__menu-cta" href={profile.resume} download onClick={close}>
            <Download /> Download Resume
          </a>
        </nav>

        <div className="nav__actions">
          <ThemeToggle />
          <a className="btn btn--primary btn--sm nav__resume" href={profile.resume} download>
            <Download width={16} height={16} /> Download Resume
          </a>
          <button
            type="button"
            className={`iconbtn nav__burger ${open ? "is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
