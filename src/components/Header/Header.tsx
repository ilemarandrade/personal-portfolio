import menuItems from "@/constants/menuItems";
import useTranslation from "@/hooks/useTranslation";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { buttonClass } from "../Button";
import { CloseIcon, MenuIcon } from "../Icons";
import LanguageSwitch from "../LanguageSwitch";
import ThemeToggle from "../ThemeToggle";

const navLinkClass =
  "inline-flex min-h-11 items-center border-3 border-transparent px-3 py-2 font-bold no-underline hover:border-line hover:bg-highlight hover:text-ink active:bg-primary active:text-on-primary aria-[current=page]:bg-ink aria-[current=page]:text-surface focus-ring";

const mobileLinkClass =
  "flex min-h-16 items-center border-b-3 border-line px-4 font-display text-[1.625rem] font-extrabold no-underline hover:bg-highlight aria-[current=page]:bg-primary aria-[current=page]:text-on-primary focus-ring";

const Header = () => {
  const { t } = useTranslation();
  const { pathname } = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => setIsMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const current = (to: string) =>
    pathname === to || pathname.startsWith(`${to}/`) ? "page" : undefined;

  return (
    <header className="sticky top-0 z-30 border-b-4 border-line bg-surface text-ink shadow-hard-md">
      <div className="mx-auto flex w-full max-w-page items-center justify-between gap-x-6 px-4 py-3 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="border-3 border-line bg-primary px-3 py-1.5 font-display text-h4 font-extrabold text-on-primary no-underline focus-ring"
        >
          Ilemar Andrade
        </Link>

        <nav aria-label={t("nav.main")} className="hidden flex-1 lg:block">
          <ul className="flex flex-wrap gap-1">
            {menuItems.map(({ label, to }) => (
              <li key={label}>
                <Link href={to} aria-current={current(to)} className={navLinkClass}>
                  {t(label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitch />
          <ThemeToggle />
          <Link href="/contact" className={buttonClass("primary")}>
            {t("contact_me")}
          </Link>
        </div>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
          className={`${buttonClass("secondary", "min-h-11 !px-3.5 !py-2")} lg:hidden`}
        >
          {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          {isMenuOpen ? t("nav.close") : t("nav.menu")}
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t-4 border-line bg-surface shadow-hard-lg lg:hidden"
        >
          <nav aria-label={t("nav.main")}>
            <ul>
              {menuItems.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    href={to}
                    aria-current={current(to)}
                    className={mobileLinkClass}
                  >
                    {t(label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-4 p-4">
            <Link href="/contact" className={buttonClass("primary", "w-full")}>
              {t("contact_me")}
            </Link>
            <div className="flex flex-wrap items-center gap-3">
              <LanguageSwitch />
              <ThemeToggle labeled />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
