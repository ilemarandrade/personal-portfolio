import { buttonClass } from "@/components/Button";
import DeviceFrame, { DeviceFrameVariant } from "@/components/DeviceFrame";
import LabCard from "@/components/LabCard";
import Panel from "@/components/Panel";
import TechCarousel from "@/components/TechCarousel";
import { TagList } from "@/components/TechTag";
import { lastProject } from "@/constants/myProjects";
import useTranslation from "@/hooks/useTranslation";
import MainLayout from "@/layout/MainLayout";
import Link from "next/link";

export default function Home() {
  const { t } = useTranslation();
  const variant = (["tablet", "mobile"] as DeviceFrameVariant[]).find(
    (v) => lastProject.previews?.[v],
  );
  const image = variant ? lastProject.previews?.[variant] : undefined;
  const tags = lastProject.dependencies
    .flatMap(({ tools }) => tools)
    .slice(0, 5);

  return (
    <MainLayout title="Home">
      <section
        aria-labelledby="hero-title"
        className="grid items-center gap-12 pt-12 pb-16 lg:grid-cols-[1.35fr_1fr] lg:pt-[72px]"
      >
        <div className="grid min-w-0 gap-6">
          <p className="font-mono text-label font-semibold uppercase text-primary-text">
            {t("home.eyebrow")}
          </p>
          <h1
            id="hero-title"
            className="font-display text-display font-extrabold [font-variation-settings:'wdth'_85]"
          >
            {t("main_titles.software_developer")}
          </h1>
          <p className="max-w-[60ch] text-body-lg text-fg-muted">
            {t("home.lead")}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/works" className={buttonClass("primary")}>
              {t("home.cta_works")}
            </Link>
            <Link href="/contact" className={buttonClass("secondary")}>
              {t("contact_me")}
            </Link>
          </div>
        </div>
        <div className="grid min-w-0 gap-3">
          <p className="font-mono text-label font-semibold uppercase text-primary-text">
            {t("home.new_labs")}
          </p>
          <LabCard
            number={t("chef.number")}
            badges={[{ label: t("labs.status_new"), highlight: true }]}
            title={t("chef.name")}
            text={t("chef.short")}
            specs={[
              { label: t("labs.input"), value: t("chef.input") },
              { label: t("labs.output"), value: t("chef.output") },
            ]}
            cta={t("labs.try")}
            href="/labs/chef"
          />
          <Link href="/labs" className={buttonClass("ghost", "justify-self-start")}>
            {t("home.all_labs")}
          </Link>
        </div>
      </section>

      <section aria-labelledby="last-title" className="grid gap-8 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="grid gap-2">
            <p className="font-mono text-label font-semibold uppercase text-primary-text">
              {t("the_last_personal_project")}
            </p>
            <h2 id="last-title" className="font-display text-h2 font-extrabold">
              {lastProject.name}
            </h2>
          </div>
          <Link href="/works" className={buttonClass("ghost")}>
            {t("home.all_works")}
          </Link>
        </div>
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          {variant && image && (
            <div className="grid place-items-center border-3 border-line bg-surface-alt p-8 shadow-hard-md">
              <DeviceFrame variant={variant}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt={lastProject.name} />
              </DeviceFrame>
            </div>
          )}
          <Panel className="grid content-start gap-4">
            <p className="font-mono text-label font-semibold uppercase text-ink-muted">
              {t(`categories.${lastProject.category}`)} ·{" "}
              {lastProject.environment}
            </p>
            <TagList tags={tags} highlightFirst />
            <Link
              href={lastProject.link}
              className={buttonClass("primary", "justify-self-start")}
            >
              {t("home.see_project")}
            </Link>
          </Panel>
        </div>
      </section>

      <div className="py-12">
        <TechCarousel titleId="tech-title" />
      </div>

      <section aria-labelledby="cta-title" className="py-12 pb-8">
        <div className="grid items-center gap-8 border-3 border-line bg-primary p-6 text-on-primary shadow-hard-md sm:p-12 sm:shadow-hard-lg lg:grid-cols-[1.4fr_1fr]">
          <div className="grid gap-4">
            <p className="font-mono text-label font-semibold uppercase">
              {t("home.cta_eyebrow")}
            </p>
            <h2 id="cta-title" className="font-display text-h2 font-extrabold">
              {t("home.cta_title")}
            </h2>
            <p className="text-body-lg">{t("home.cta_text")}</p>
          </div>
          <div className="grid gap-4">
            <a
              href="https://wa.me/573229052681"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("secondary", "w-full")}
            >
              {t("home.cta_whatsapp")}
              <span className="sr-only"> {t("detail.new_tab")}</span>
            </a>
            <a
              href="mailto:ilemarandrade@gmail.com"
              className={buttonClass("secondary", "w-full")}
            >
              {t("home.cta_email")}
            </a>
            <p className="font-mono font-semibold [overflow-wrap:anywhere]">
              ilemarandrade@gmail.com
            </p>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
