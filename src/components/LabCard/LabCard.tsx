import Link from "next/link";
import { buttonClass } from "../Button";
import { TagList } from "../TechTag";

interface Props {
  number: string;
  badges?: { label: string; highlight?: boolean }[];
  title: string;
  text: string;
  specs?: { label: string; value: string }[];
  tags?: string[];
  cta: string;
  href?: string;
}

export default function LabCard({
  number,
  badges = [],
  title,
  text,
  specs = [],
  tags,
  cta,
  href,
}: Props) {
  const disabled = !href;
  return (
    <article
      className={`relative flex min-w-0 flex-col border-3 text-ink ${
        disabled
          ? "disabled-control"
          : "border-line bg-surface shadow-hard-lg press-card"
      }`}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-2 border-b-3 px-6 py-3 font-mono text-label font-semibold uppercase ${
          disabled
            ? "border-dashed border-disabled-ink"
            : "border-line bg-accent text-on-accent"
        }`}
      >
        <span>{number}</span>
        {badges.length > 0 && (
          <span className="flex flex-wrap gap-2">
            {badges.map(({ label, highlight }) => (
              <span
                key={label}
                className={`border-2 border-line px-2 py-1.5 text-tag text-ink shadow-hard-xs ${
                  highlight ? "bg-highlight" : "bg-warning"
                }`}
              >
                {label}
              </span>
            ))}
          </span>
        )}
      </div>
      <div className="grid flex-1 content-start gap-4 p-6">
        <h2 className="font-display text-h3 font-bold">
          {href ? (
            <Link href={href} className="stretched-link no-underline">
              {title}
            </Link>
          ) : (
            title
          )}
        </h2>
        <p>{text}</p>
        {specs.length > 0 && (
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
            {specs.map(({ label, value }) => (
              <div key={label} className="contents">
                <dt className="font-mono text-tag font-semibold uppercase text-ink-muted">
                  {label}
                </dt>
                <dd className="min-w-0 [overflow-wrap:anywhere]">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {tags && <TagList tags={tags} highlightFirst />}
        {href ? (
          <Link
            href={href}
            className={`${buttonClass("primary")} relative z-10 justify-self-start`}
          >
            {cta}
          </Link>
        ) : (
          <button type="button" disabled className={buttonClass("primary", "justify-self-start")}>
            {cta}
          </button>
        )}
      </div>
    </article>
  );
}
