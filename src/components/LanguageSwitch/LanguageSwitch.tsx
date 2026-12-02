import useTranslation from "@/hooks/useTranslation";
import Link from "next/link";

const LANGUAGES = [
  { locale: "es", short: "ES", name: "Español" },
  { locale: "en", short: "EN", name: "English" },
];

const optionClass =
  "grid min-h-10 min-w-12 place-items-center px-2.5 font-mono text-small font-semibold";

export default function LanguageSwitch() {
  const { t, language, asPath } = useTranslation();
  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      className="inline-flex divide-x-2 divide-line border-3 border-line bg-surface text-ink shadow-hard-xs"
    >
      {LANGUAGES.map(({ locale, short, name }) =>
        locale === language ? (
          <span
            key={locale}
            aria-current="true"
            lang={locale}
            className={`${optionClass} bg-ink text-surface`}
          >
            {short}
          </span>
        ) : (
          <Link
            key={locale}
            href={asPath}
            locale={locale}
            hrefLang={locale}
            lang={locale}
            aria-label={name}
            className={`${optionClass} no-underline hover:bg-highlight active:bg-primary focus-ring`}
          >
            {short}
          </Link>
        ),
      )}
    </div>
  );
}
