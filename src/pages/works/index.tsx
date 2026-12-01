import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/ProjectCard";
import ScrollToTop from "@/components/ScrollToTop";
import { chipClass } from "@/components/TechTag";
import myProjects, { ProjectCategory } from "@/constants/myProjects";
import useTranslation from "@/hooks/useTranslation";
import MainLayout from "@/layout/MainLayout";

const CATEGORY_ORDER: ProjectCategory[] = [
  ProjectCategory.production,
  ProjectCategory.personal,
  ProjectCategory.technical_test,
  ProjectCategory.certification,
];

export default function Works() {
  const { t } = useTranslation();

  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    projects: myProjects.filter((p) => p.category === category),
  })).filter(({ projects }) => projects.length > 0);

  return (
    <MainLayout title="Works">
      <PageHero
        eyebrow={`${myProjects.length} ${t("works_page.projects")} · ${groups.length} ${t("works_page.categories").toLowerCase()}`}
        title={t("main_titles.all_personal_works")}
        lead={t("works_page.lead")}
      />
      <nav
        aria-label={t("works_page.categories")}
        className="sticky top-[76px] z-10 -mx-4 overflow-x-auto border-b-3 border-line bg-bg px-4 py-3.5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12"
      >
        <ul className="flex gap-2 px-0.5 pb-1.5">
          {groups.map(({ category, projects }) => (
            <li key={category} className="flex-none">
              <a href={`#${category}`} className={`${chipClass} whitespace-nowrap no-underline`}>
                {t(`categories.${category}`)} · {projects.length}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {groups.map(({ category, projects }) => (
        <section
          key={category}
          id={category}
          aria-labelledby={`title-${category}`}
          className="grid scroll-mt-40 gap-8 py-12"
        >
          <div className="grid gap-2">
            <p className="font-mono text-label font-semibold uppercase text-fg-muted">
              {projects.length} {t("works_page.projects")}
            </p>
            <h2 id={`title-${category}`} className="font-display text-h2 font-extrabold">
              {t(`categories.${category}`)}
            </h2>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      ))}
      <ScrollToTop />
    </MainLayout>
  );
}
