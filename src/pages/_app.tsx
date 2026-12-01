import "@/styles/globals.css";
import { MotionConfig } from "framer-motion";
import type { AppProps } from "next/app";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import { useRouter } from "next/router";
import { useEffect } from "react";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  display: "swap",
});
const body = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  const { pathname } = useRouter();

  useEffect(() => {
    window.scrollTo({ left: 0, top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <>
      <style jsx global>{`
        :root {
          --font-display-face: ${display.style.fontFamily};
          --font-body-face: ${body.style.fontFamily};
          --font-mono-face: ${mono.style.fontFamily};
        }
      `}</style>
      <MotionConfig reducedMotion="user">
        <Component {...pageProps} />
      </MotionConfig>
    </>
  );
}
