import type { AppProps } from "next/app";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Head from "next/head";
import "../styles/globals.css";

// Self-hosted at build time: no render-blocking request to Google Fonts.
const inter = Inter({ subsets: ["latin"], display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], display: "swap", weight: ["500", "600", "700"] });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", weight: ["400", "500"] });

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <style jsx global>{`
        :root {
          --font-inter: ${inter.style.fontFamily};
          --font-display: ${display.style.fontFamily};
          --font-mono: ${mono.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
