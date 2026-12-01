import LabCard from "@/components/LabCard";
import PageHero from "@/components/PageHero";
import Panel from "@/components/Panel";
import StepList from "@/components/StepList";
import { CHEF_TAGS } from "@/constants/chefMock";
import useTranslation from "@/hooks/useTranslation";
import MainLayout from "@/layout/MainLayout";

export default function Labs() {
  const { t } = useTranslation();
  return (
    <MainLayout title="Labs">
      <PageHero
        eyebrow={t("labs.eyebrow")}
        title={t("nav.labs")}
        lead={t("labs.lead")}
      />
      <section
        aria-label={t("labs.list")}
        className="grid items-stretch gap-6 pb-16 md:grid-cols-2 lg:grid-cols-3"
      >
        <LabCard
          number={t("chef.number")}
          badges={[
            { label: t("labs.status_new"), highlight: true },
            { label: t("labs.status_beta") },
          ]}
          title={t("chef.name")}
          text={t("chef.short")}
          specs={[
            { label: t("labs.input"), value: t("chef.input") },
            { label: t("labs.output"), value: t("chef.output") },
            { label: t("labs.model"), value: t("chef.model") },
          ]}
          tags={CHEF_TAGS}
          cta={t("labs.try")}
          href="/labs/chef"
        />
        <LabCard
          number="Lab 02"
          badges={[{ label: t("labs.soon") }]}
          title={t("labs.next_lab")}
          text={t("labs.next_lab_text")}
          cta={t("labs.unavailable")}
        />
        <Panel variant="note" aria-labelledby="how-labs" className="self-start">
          <h2 id="how-labs" className="mb-4 font-display text-h4 font-bold">
            {t("labs.how_title")}
          </h2>
          <StepList
            quiet
            steps={[
              { text: t("labs.how_1") },
              { text: t("labs.how_2") },
              { text: t("labs.how_3") },
            ]}
          />
        </Panel>
      </section>
    </MainLayout>
  );
}
