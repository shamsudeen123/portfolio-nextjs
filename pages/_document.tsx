import { Head, Html, Main, NextScript } from "next/document";

// Runs before first paint: applies the saved theme (or the system preference)
// so there is no flash, and marks the page as JS-enabled for scroll reveals.
const themeInit = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){}d.classList.add('js')})()`;

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
