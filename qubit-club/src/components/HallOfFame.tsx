"use client";

import { initials, isCurrent, prettyYears, type PublicPresident } from "@/lib/format";
import { site } from "@/data/site";
import { useI18n } from "@/lib/i18n";

export default function HallOfFame({ founderNames, presidents }: { founderNames: string[]; presidents: PublicPresident[] }) {
  const { t } = useI18n();
  return (
    <section id="hall-of-fame" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <p className="eyebrow">{t("hallEyebrow")}</p>
        <h2 className="display mt-4 text-[clamp(2.1rem,7vw,3.8rem)]">{t("hallTitle")}</h2>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
          {t("hallBody")}
        </p>

        {/* Co-founders */}
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <span className="eyebrow me-2">{t("cofoundedBy", { year: site.founded })}</span>
          {founderNames.map((name) => (
            <span key={name} className="inline-flex items-center gap-2.5 rounded-full bg-mist py-1.5 ps-1.5 pe-4 text-[0.95rem] font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs text-white">{initials(name)}</span>
              {name}
            </span>
          ))}
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-2">
          {presidents.map((member) => {
            const years = member.years;
            const now = isCurrent(years);
            return (
              <li
                key={`${member.name}-${years}`}
                className={`relative flex min-h-[19rem] flex-col justify-between overflow-hidden rounded-[2rem] p-8 md:p-10 ${now ? "bg-ink text-white" : "bg-mist"}`}
              >
                <p dir="ltr" className="display whitespace-nowrap text-start text-[clamp(1.7rem,3.6vw,2.6rem)]">{prettyYears(years)}</p>
                <div>
                  <p className="display text-[1.6rem] md:text-[1.9rem]">{member.name}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {now && <span className="rounded-full bg-violet px-3.5 py-1.5 text-sm font-semibold text-white">{t("now")}</span>}
                    <span className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${now ? "bg-white/15" : "bg-white"}`}>{t("president")}</span>
                    {member.founder && (
                      <span className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${now ? "bg-white/15" : "bg-white"}`}>{t("cofounder")}</span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
