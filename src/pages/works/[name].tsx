import { buttonClass } from "@/components/Button";
import DeviceFrame, { DeviceFrameVariant } from "@/components/DeviceFrame";
import Lightbox from "@/components/Lightbox";
import Panel from "@/components/Panel";
import { TagList } from "@/components/TechTag";
import myProjects, { IProject, IProjectFullPage } from "@/constants/myProjects";
import useTranslation from "@/hooks/useTranslation";
import MainLayout from "@/layout/MainLayout";
import Link from "next/link";
import { useRouter } from "next/router";
import ReactMarkdown from "react-markdown";

interface Props {
  project: IProject;
}

const NewTab = () => {
  const { t } = useTranslation();
  return <span className="sr-only"> {t("detail.new_tab")}</span>;
};

export default function ProjectDetail({ project }: Props) {
  const router = useRouter();
  const { t } = useTranslation();

  if (router.isFallback || !project) {
    return (
      <MainLayout title="Works">
        <p className="py-16">{t("detail.loading")}</p>
      </MainLayout>
    );
  }

  const {
    environment,
    category,
    name,
    codesandboxLink,
    description,
    link_external,
    link_github,
    dependencies,
    isMarkdown,
    previews,
    fullPage,
  } = project;

  const deviceVariants = (["mobile", "tablet"] as DeviceFrameVariant[]).filter(
    (v) => previews?.[v],
  );
  const fullPageVariants = (
    ["desktop", "mobile"] as (keyof IProjectFullPage)[]
  ).filter((k) => fullPage?.[k]);
  const externalLinks = [
    link_external && { href: link_external, label: t("detail.visit") },
    link_github && { href: link_github, label: t("detail.code") },
    codesandboxLink && { href: codesandboxLink, label: t("detail.preview") },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <MainLayout title={`${name} · Works`}>
      <header className="grid justify-items-start gap-5 pt-10 pb-8">
        <Link href="/works" className={buttonClass("ghost")}>
          {t("detail.back_works")}
        </Link>
        <p className="font-mono text-label font-semibold uppercase text-primary-text">
          {t(`categories.${category}`)} · {environment}
        </p>
        <h1 className="font-display text-h1 font-extrabold">{name}</h1>
        {externalLinks.length > 0 && (
          <div className="flex flex-wrap gap-4">
            {externalLinks.map(({ href, label }, i) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass(i === 0 ? "primary" : "secondary")}
              >
                {label}
                <NewTab />
              </a>
            ))}
          </div>
        )}
      </header>

      {deviceVariants.length > 0 && (
        <section
          aria-label={t("detail.previews")}
          className="flex flex-wrap items-end justify-center gap-12 border-3 border-line bg-surface-alt px-4 py-10 sm:px-6"
        >
          {deviceVariants.map((variant) => (
            <DeviceFrame key={variant} variant={variant}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previews![variant]!}
                alt={`${name} · ${t(`detail.${variant}`)}`}
              />
            </DeviceFrame>
          ))}
        </section>
      )}

      {fullPageVariants.length > 0 && (
        <section
          aria-label={t("detail.full_pages")}
          className="mt-6 grid gap-6 sm:grid-cols-[2fr_1fr]"
        >
          {fullPageVariants.map((k) => (
            <Lightbox
              key={k}
              src={fullPage![k]!}
              alt={`${name} · ${t(`detail.${k === "desktop" ? "tablet" : k}`)}`}
              title={name}
            />
          ))}
        </section>
      )}

      <div className="mt-12 grid items-start gap-12 border-t-3 border-line pt-12 pb-8 lg:grid-cols-[1.6fr_1fr]">
        <article aria-labelledby="about-title" className="min-w-0">
          <h2 id="about-title" className="mb-4 font-display text-h2 font-extrabold">
            {t("detail.about")}
          </h2>
          <div className="prose-nb">
            {isMarkdown ? (
              <ReactMarkdown>{t(description[0])}</ReactMarkdown>
            ) : (
              description.map((text) => <p key={text}>{t(text)}</p>)
            )}
          </div>
        </article>
        <aside className="grid content-start gap-6">
          <Panel aria-labelledby="sheet-title">
            <h2 id="sheet-title" className="mb-4 font-display text-h4 font-bold">
              {t("detail.sheet")}
            </h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2.5">
              <dt className="font-mono text-tag font-semibold uppercase text-ink-muted">
                {t("detail.category")}
              </dt>
              <dd>{t(`categories.${category}`)}</dd>
              <dt className="font-mono text-tag font-semibold uppercase text-ink-muted">
                {t("detail.environment")}
              </dt>
              <dd>{environment}</dd>
              {link_external && (
                <>
                  <dt className="font-mono text-tag font-semibold uppercase text-ink-muted">
                    {t("detail.site")}
                  </dt>
                  <dd className="min-w-0 [overflow-wrap:anywhere]">
                    <a
                      href={link_external}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:bg-highlight focus-ring"
                    >
                      {link_external.replace(/^https?:\/\//, "")} ↗
                      <NewTab />
                    </a>
                  </dd>
                </>
              )}
            </dl>
          </Panel>
          {dependencies.map(({ environment: depEnv, tools }) => (
            <Panel key={depEnv}>
              <h2 className="mb-4 font-display text-h4 font-bold">
                {t("dependencies")} · {depEnv}
              </h2>
              <TagList tags={tools} />
            </Panel>
          ))}
        </aside>
      </div>
    </MainLayout>
  );
}

export async function getStaticPaths() {
  const paths = myProjects.map(({ slug }) => ({ params: { name: slug } }));
  return { paths, fallback: true };
}

export async function getStaticProps({
  params,
}: {
  params: { name: string };
}) {
  const project = myProjects.find(({ slug }) => slug === params.name);
  return project ? { props: { project } } : { notFound: true };
}
