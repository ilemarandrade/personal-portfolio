import menuItems from "@/constants/menuItems";
import useTranslation from "@/hooks/useTranslation";
import Link from "next/link";
import { buttonClass } from "../Button";
import LanguageSwitch from "../LanguageSwitch";
import ThemeToggle from "../ThemeToggle";

const SOCIALS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ilemar-andrade-0b261818b/" },
  { name: "Instagram", href: "https://www.instagram.com/ilemar_andrade07/" },
];

const linkClass =
  "underline decoration-2 underline-offset-4 hover:bg-highlight hover:text-ink focus-ring";

const labelClass = "mb-3 font-mono text-label font-semibold uppercase";

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="mt-16 border-t-4 border-line bg-surface text-ink">
      <div className="mx-auto w-full max-w-page px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-8 py-12">
          <div className="grid content-start gap-4">
            <Link
              href="/"
              className="justify-self-start border-3 border-line bg-primary px-3 py-1.5 font-display text-h4 font-extrabold text-on-primary no-underline focus-ring"
            >
              Ilemar Andrade
            </Link>
            <p className="max-w-[40ch]">{t("footer.tagline")}</p>
          </div>
          <nav aria-label={t("footer.nav")}>
            <p className={labelClass}>{t("footer.navigation")}</p>
            <ul className="grid gap-2">
              {[...menuItems, { label: "contact_me", to: "/contact" }].map(
                ({ label, to }) => (
                  <li key={label}>
                    <Link href={to} className={linkClass}>
                      {t(label)}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div>
            <p className={labelClass}>{t("footer.elsewhere")}</p>
            <div className="flex flex-wrap gap-3">
              {SOCIALS.map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("secondary")}
                >
                  {name} ↗
                  <span className="sr-only"> {t("detail.new_tab")}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t-3 border-line py-6 text-small font-medium">
          <span>{t("footer.copyright")}</span>
          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitch />
            <ThemeToggle labeled />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
