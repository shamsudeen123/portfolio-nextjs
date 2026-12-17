import { Head, Html, Main, NextScript } from "next/document";

// Runs before first paint: applies the saved theme (dark by default)
// so there is no flash, and marks the page as JS-enabled for scroll reveals.
const themeInit = `(function(){var d=document.documentElement;d.dataset.theme='dark';try{var t=localStorage.getItem('theme-v2');if(t!=='light'&&t!=='dark'){t='dark'}d.dataset.theme=t}catch(e){}d.classList.add('js');try{if(sessionStorage.getItem('splash-seen'))d.classList.add('splash-seen')}catch(e){}})()`;

export default function Document() {
  return (
    <Html lang="en" data-theme="dark">
      <Head />
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
