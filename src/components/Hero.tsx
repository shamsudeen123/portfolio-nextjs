import { motion, useReducedMotion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { profile, stats } from "../data/portfolio";
import Counter from "./Counter";
import { ArrowRight, Download, GitHub, LinkedIn, Mail, MapPin } from "./Icons";

const ease = [0.22, 1, 0.36, 1] as const;

const trace = [
  { k: "plan", v: "route request → KYC check agent", ok: true },
  { k: "retrieve", v: "hybrid search · 6 chunks · re-ranked", ok: true },
  { k: "tool", v: "mcp://payments.lookup()", ok: true },
  { k: "guard", v: "sensitive action → awaiting approval", ok: false },
];

const Hero = () => {
  const reduce = useReducedMotion();
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.08 * i, ease },
  } as const);

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden />
      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <motion.div className="hero__id" {...item(0)}>
              <img className="hero__avatar" src={profile.photo} alt={`Portrait of ${profile.name}`} width={175} height={236} />
              <span className="status">
                <span className="status__dot" aria-hidden /> {profile.status}
              </span>
            </motion.div>

            <motion.h1 className="hero__title" id="hero-title" {...item(1)}>
              {profile.name}
            </motion.h1>

            <motion.p className="hero__role" {...item(2)}>
              <span className="sr-only">{profile.roles.join(", ")}</span>
              <span aria-hidden>
                {reduce ? (
                  profile.title
                ) : (
                  <TypeAnimation
                    sequence={profile.roles.flatMap((r) => [r, 2200])}
                    speed={55}
                    deletionSpeed={70}
                    repeat={Infinity}
                    cursor
                  />
                )}
              </span>
            </motion.p>

            <motion.p className="hero__tagline" {...item(3)}>{profile.tagline}</motion.p>

            <motion.div className="hero__ctas" {...item(4)}>
              <a className="btn btn--primary" href={profile.resume} download>
                <Download /> Download Resume
              </a>
              <a className="btn btn--secondary" href="#projects">
                View AI Projects <ArrowRight />
              </a>
              <a className="btn btn--ghost" href="#contact">Contact Me</a>
            </motion.div>

            <motion.ul className="openTo" aria-label="Open to roles" {...item(5)}>
              {profile.openTo.map((r) => <li key={r}>{r}</li>)}
            </motion.ul>

            <motion.div className="hero__meta" {...item(5)}>
              <span className="hero__loc"><MapPin width={16} height={16} /> {profile.location}</span>
              <ul className="socials" aria-label="Social links">
                <li><a className="iconbtn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedIn /></a></li>
                <li><a className="iconbtn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHub /></a></li>
                <li><a className="iconbtn" href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a></li>
              </ul>
            </motion.div>
          </div>

          {/* Decorative: an illustration of an agent run trace, not real data. */}
          <motion.div
            className="trace"
            aria-hidden
            initial={reduce ? false : { opacity: 0, x: 32, rotate: 1.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease }}
          >
            <div className="trace__bar">
              <i /><i /><i />
              <span>agent.run — illustrative</span>
            </div>
            <ul className="trace__body">
              {trace.map((t, i) => (
                <motion.li
                  key={t.k}
                  initial={reduce ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + i * 0.35, duration: 0.4 }}
                >
                  <span className={t.ok ? "trace__ok" : "trace__wait"}>{t.ok ? "✓" : "◐"}</span>
                  <b>{t.k}</b>
                  <span>{t.v}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.dl className="stats" {...item(7)}>
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <dt>{s.label}</dt>
              <dd><Counter value={s.value} /></dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
