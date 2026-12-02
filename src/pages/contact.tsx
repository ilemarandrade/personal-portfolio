import { buttonClass } from "@/components/Button";
import PageHero from "@/components/PageHero";
import Panel from "@/components/Panel";
import useTranslation from "@/hooks/useTranslation";
import MainLayout from "@/layout/MainLayout";

export default function Contact() {
  const { t } = useTranslation();
  return (
    <MainLayout title="Contact">
      <PageHero
        size="h1"
        eyebrow={t("home.cta_eyebrow")}
        title={t("contact_me")}
        lead={t("contact.first_paragraph")}
      />
      <Panel className="mb-12 grid max-w-[65ch] gap-6">
        <p className="text-body-lg">{t("contact.second_paragraph")}</p>
        <div className="flex flex-wrap gap-4">
          <a
            href="https://wa.me/573229052681"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("primary")}
          >
            {t("contact.can_do_it_by_ws")} ↗
            <span className="sr-only"> {t("detail.new_tab")}</span>
          </a>
          <a href="mailto:ilemarandrade@gmail.com" className={buttonClass("secondary")}>
            {t("home.cta_email")}
          </a>
        </div>
        <p className="font-mono font-semibold [overflow-wrap:anywhere]">
          ilemarandrade@gmail.com
        </p>
      </Panel>
    </MainLayout>
  );
}
