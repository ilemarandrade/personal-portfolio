import { IProject } from "@/constants/myProjects";
import useTranslation from "@/hooks/useTranslation";
import Link from "next/link";
import DeviceFrame from "../DeviceFrame";
import { TagList } from "../TechTag";

const MAX_TAGS = 3;

export default function ProjectCard({ project }: { project: IProject }) {
  const { t } = useTranslation();
  const { name, environment, link, category, previews, dependencies } = project;

  const variant = previews?.tablet ? "tablet" : previews?.mobile ? "mobile" : null;
  const image = variant ? previews?.[variant] : undefined;
  const tags = dependencies.flatMap(({ tools }) => tools).slice(0, MAX_TAGS);

  return (
    <article className="group relative flex min-w-0 flex-col border-3 border-line bg-surface text-ink shadow-hard-md press-card">
      {variant && image && (
        <div className="grid aspect-[16/10] place-items-center overflow-hidden border-b-3 border-line bg-surface-alt">
          <DeviceFrame variant={variant} compact>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" />
          </DeviceFrame>
        </div>
      )}
      <div className="grid flex-1 content-start gap-3 px-6 pt-5 pb-6">
        <p className="font-mono text-label font-semibold uppercase text-ink-muted">
          {t(`categories.${category}`)} · {environment}
        </p>
        <h3 className="font-display text-h3 font-bold">
          <Link href={link} className="stretched-link no-underline">
            {name}
          </Link>
        </h3>
        <TagList tags={tags} />
        <span
          aria-hidden
          className="mt-1 justify-self-start border-3 border-line bg-surface px-3 py-2 font-bold transition-colors duration-150 group-hover:bg-primary group-hover:text-on-primary"
        >
          {t("works_page.card_cta")}
        </span>
      </div>
    </article>
  );
}
