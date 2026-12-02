import Footer from "@/components/Footer";
import Header from "@/components/Header";
import animation from "@/constants/animation";
import { motion } from "framer-motion";
import Head from "next/head";
import { ReactNode } from "react";

interface Props {
  title: string;
  description?: string;
  children: ReactNode;
}
export default function MainLayout({ title, description, children }: Props) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta
          name="description"
          content={
            description ||
            `I am a dreamer who does not believe in the impossible, persistent
              and committed to my goals and projects. `
          }
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />
      <motion.main
        {...animation.pageEnter}
        className="mx-auto w-full max-w-page px-4 sm:px-8 lg:px-12"
      >
        {children}
      </motion.main>
      <Footer />
    </>
  );
}
