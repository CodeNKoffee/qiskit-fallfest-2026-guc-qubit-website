"use client";

import { useI18n } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Nav() {
  const { t } = useI18n();
  const links = [
    { href: "#hall-of-fame", label: t("navHall") },
    { href: "#board", label: t("navBoard") },
    { href: "#token", label: t("navToken") },
    { href: "#qiskit", label: t("navQiskit") },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/80 backdrop-blur-xl">
      <nav className="shell flex h-[72px] items-center justify-between gap-2 sm:gap-6">
        <a href="#top" dir="ltr" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.035em" }} className="display flex min-h-11 items-center gap-1.5 text-[1.15rem] sm:text-[1.55rem]" aria-label={t("home")}>
          <span>Qubit</span>
          <span className="text-violet">GUC</span>
        </a>
        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-flex min-h-11 items-center text-[0.95rem] font-medium text-ink/80 transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <a href="#token" className="pill pill-ink !min-h-11 !px-4 !text-[0.85rem] sm:!px-5 sm:!text-[0.9rem]">
            <span className="sm:hidden">{t("myToken")}</span>
            <span className="hidden sm:inline">{t("findToken")}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
