import techs from "@/constants/techs";
import useTranslation from "@/hooks/useTranslation";
import { useCallback, useEffect, useRef, useState } from "react";
import Button from "../Button";

const MONOGRAM_BG = ["bg-primary", "bg-highlight", "bg-surface-alt"];

export default function TechCarousel({ titleId }: { titleId: string }) {
  const { t } = useTranslation();
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 0,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollByItem = (direction: 1 | -1) => {
    const el = track.current;
    const item = el?.firstElementChild as HTMLElement | undefined;
    if (!el || !item) return;
    el.scrollBy({ left: direction * (item.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <section aria-labelledby={titleId} className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-2">
          <p className="font-mono text-label font-semibold uppercase text-primary-text">
            {t("home.tech_eyebrow")}
          </p>
          <h2 id={titleId} className="font-display text-h2 font-extrabold">
            {t("home.tech_title")}
          </h2>
        </div>
        <div className="flex gap-3">
          <Button
            variant="secondary"
            aria-label={t("nav.prev")}
            disabled={edge.start}
            onClick={() => scrollByItem(-1)}
          >
            ←
          </Button>
          <Button
            variant="secondary"
            aria-label={t("nav.next")}
            disabled={edge.end}
            onClick={() => scrollByItem(1)}
          >
            →
          </Button>
        </div>
      </div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={t("home.tech_list")}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pt-1 pb-3 focus-ring"
      >
        {techs.map(({ mono, name }, i) => (
          <li
            key={name}
            className="flex min-w-52 flex-none snap-start items-center gap-3 border-3 border-line bg-surface p-3 text-ink shadow-hard-sm"
          >
            <span
              aria-hidden
              className={`grid size-12 flex-none place-items-center border-3 border-line font-mono text-body font-semibold ${MONOGRAM_BG[i % 3]}`}
            >
              {mono}
            </span>
            <span className="font-mono text-small font-semibold">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
