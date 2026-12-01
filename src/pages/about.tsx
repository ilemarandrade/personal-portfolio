import PageHero from "@/components/PageHero";
import Panel from "@/components/Panel";
import galery from "@/constants/galery";
import useTranslation from "@/hooks/useTranslation";
import MainLayout from "@/layout/MainLayout";

export default function About() {
  const { t } = useTranslation();
  return (
    <MainLayout title="About">
      <PageHero eyebrow="Ilemar Andrade" title={t("main_titles.about_me")} />
      <Panel className="grid max-w-[65ch] gap-4 text-body-lg">
        <p>{t("about_me.first_paragraph")}</p>
        <p>{t("about_me.second_paragraph")}</p>
        <p>{t("about_me.third_paragraph")}</p>
      </Panel>
      <ul className="grid gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {galery.map((url) => (
          <li key={url}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={url}
              alt=""
              loading="lazy"
              className="aspect-[4/3] w-full border-3 border-line object-cover shadow-hard-md"
            />
          </li>
        ))}
      </ul>
    </MainLayout>
  );
}
