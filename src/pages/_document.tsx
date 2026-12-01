import { Html, Head, Main, NextScript } from "next/document";

const applySavedTheme = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function Document() {
  return (
    <Html translate="no">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: applySavedTheme }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
