import useTranslation from "@/hooks/useTranslation";
import Link from "next/link";
import { ReactNode } from "react";
import { buttonClass } from "../Button";
import Panel from "../Panel";
import StepList from "../StepList";
import { TagList } from "../TechTag";

interface Props {
  eyebrow: string;
  badges: string[];
  title: string;
  description: string;
  tags: string[];
  inputTitle: string;
  resultTitle: string;
  input: ReactNode;
  result: ReactNode;
  howSteps: string[];
  note?: string;
}

const ZoneLabel = ({ n, children }: { n: number; children: ReactNode }) => (
  <h2 className="mb-4 flex items-center gap-2.5 font-display text-h4 font-bold">
    <b
      aria-hidden
      className="grid size-8 place-items-center border-3 border-line bg-primary font-display text-body font-extrabold text-on-primary"
    >
      {n}
    </b>
    {children}
  </h2>
);

export default function LabTemplate({
  eyebrow,
  badges,
  title,
  description,
  tags,
  inputTitle,
  resultTitle,
  input,
  result,
  howSteps,
  note,
}: Props) {
  const { t } = useTranslation();
  return (
    <>
      <header className="grid justify-items-start gap-4 pt-10 pb-8">
        <Link href="/labs" className={buttonClass("ghost")}>
          {t("detail.back_labs")}
        </Link>
        <p className="flex flex-wrap items-center gap-3 font-mono text-label font-semibold uppercase text-primary-text">
          {eyebrow}
          {badges.map((badge) => (
            <span
              key={badge}
              className="border-2 border-line bg-highlight px-2 py-1.5 text-tag text-ink shadow-hard-xs"
            >
              {badge}
            </span>
          ))}
        </p>
        <h1 className="font-display text-h1 font-extrabold">{title}</h1>
        <p className="max-w-[60ch] text-body-lg text-fg-muted">{description}</p>
        <TagList tags={tags} highlightFirst />
        {note && (
          <p className="max-w-[60ch] border-3 border-dashed border-line px-3 py-2 text-small font-medium">
            {note}
          </p>
        )}
      </header>
      <div className="grid items-start gap-6 pb-16 lg:grid-cols-2">
        <div className="grid min-w-0 gap-6">
          <section aria-labelledby="lab-input">
            <div id="lab-input">
              <ZoneLabel n={1}>{inputTitle}</ZoneLabel>
            </div>
            {input}
          </section>
          <Panel variant="note" aria-labelledby="lab-how">
            <h2 id="lab-how" className="mb-4 font-display text-h4 font-bold">
              {t("lab_template.how_title")}
            </h2>
            <StepList quiet steps={howSteps.map((text) => ({ text }))} />
          </Panel>
        </div>
        <section aria-labelledby="lab-result" className="min-w-0">
          <div id="lab-result">
            <ZoneLabel n={2}>{resultTitle}</ZoneLabel>
          </div>
          <div aria-live="polite" className="grid gap-6">
            {result}
          </div>
        </section>
      </div>
    </>
  );
}
