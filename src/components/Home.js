import useScrollReveal from "../useScrollReveal";

const techStack = ["React JS", "Next.js", "React Native", "Node.js", "Redux"];

const Home = () => {
  const revealRef = useScrollReveal();
  return (
    <div className="orido_tm_hero orido_tm_section" id="home" ref={revealRef}>
      <div className="container">
        <div className="hero_inner">
          <div className="hero_content">
            <div className="hero_available" data-reveal="down">
              <span className="available_dot"></span>
              <span>Available for opportunities</span>
            </div>
            <span className="hero_tagline" data-reveal="down" data-reveal-delay="1">
              Senior Software Engineer
            </span>
            <h1 className="hero_title" data-reveal="up" data-reveal-delay="2">
              Hi, I&apos;m <span className="name_highlight">Samsudeen SM</span>
              <img className="svg wave_icon" src="img/svg/hi.svg" alt="" />
            </h1>
            <p className="hero_description" data-reveal="up" data-reveal-delay="3">
              A Senior Software Engineer based in UAE, specialising in crafting
              cutting-edge web and mobile solutions. I transform ideas into robust,
              user-centric software with a passion for technology and a drive for excellence.
            </p>
            <div className="hero_buttons" data-reveal="up" data-reveal-delay="4">
              <div className="orido_tm_boxed_button">
                <a className="anchor" href="#contact">
                  Say Hello{" "}
                  <img className="svg" src="img/svg/send.svg" alt="" />
                </a>
              </div>
              <div className="orido_tm_simple_button">
                <a className="line_effect anchor" href="#portfolio">
                  My Works{" "}
                  <img className="svg" src="img/svg/top-arrow.svg" alt="" />
                </a>
              </div>
            </div>
            <div className="hero_tech_stack" data-reveal="up" data-reveal-delay="5">
              {techStack.map((tech, i) => (
                <span key={i} className="tech_pill">{tech}</span>
              ))}
            </div>
            <div className="orido_tm_follow hero_social" data-reveal="up" data-reveal-delay="5">
              <span>Follow me:</span>
              <ul>
                <li>
                  <a href="https://www.linkedin.com/in/samsudeen-sm-9b73a7183/" target="_blank" rel="noopener noreferrer">
                    <img className="svg" src="img/svg/social/linkedin.svg" alt="" />
                  </a>
                </li>
                <li>
                  <a href="https://github.com/shamsudeen123" target="_blank" rel="noopener noreferrer">
                    <img className="svg" src="img/svg/social/github.svg" alt="" />
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/c.h.a.n.c.h.u/" target="_blank" rel="noopener noreferrer">
                    <img className="svg" src="img/svg/social/instagarm.svg" alt="" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Home;
