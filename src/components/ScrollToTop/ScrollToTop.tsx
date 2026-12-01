import animation from "@/constants/animation";
import useTranslation from "@/hooks/useTranslation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpIcon } from "../Icons";

const SCROLL_THRESHOLD = 400;

const ScrollToTop = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SCROLL_THRESHOLD);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={t("nav.scroll_top")}
          {...animation.fade}
          className="fixed right-4 bottom-4 z-20 grid size-12 place-items-center border-3 border-line bg-surface text-ink shadow-hard-sm press focus-ring sm:right-8 sm:bottom-8"
        >
          <ArrowUpIcon />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
