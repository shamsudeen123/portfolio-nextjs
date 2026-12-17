import Head from "next/head";
import About from "../src/components/About";
import Achievements from "../src/components/Achievements";
import Contact from "../src/components/Contact";
import Experience from "../src/components/Experience";
import Focus from "../src/components/Focus";
import Footer from "../src/components/Footer";
import Hero from "../src/components/Hero";
import Navbar from "../src/components/Navbar";
import Projects from "../src/components/Projects";
import Marquee from "../src/components/Marquee";
import Splash from "../src/components/Splash";
import StickyCta from "../src/components/StickyCta";
import Skills from "../src/components/Skills";
import { profile, siteUrl } from "../src/data/portfolio";

const title = `${profile.name} — ${profile.title}`;
const description = profile.tagline;
const ogImage = `${siteUrl}/img/og.png`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
  sameAs: [profile.linkedin, profile.github],
};

const Index = () => (
  <>
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={`${siteUrl}/`} />
      <link rel="icon" href="favicon.svg" type="image/svg+xml" />
      <link rel="alternate icon" href="img/logo/logo.png" />
      <meta name="theme-color" content="#070a09" />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${siteUrl}/`} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </Head>

    <Splash />
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main">
      <Hero />
      <Marquee />
      <About />
      <Focus />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Contact />
    </main>
    <Footer />
    <StickyCta />
  </>
);

export default Index;
