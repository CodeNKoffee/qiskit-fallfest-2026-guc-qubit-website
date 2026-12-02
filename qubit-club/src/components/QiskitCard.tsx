"use client";

import { site } from "@/data/site";
import { useI18n } from "@/lib/i18n";

export default function QiskitCard() {
  const { t } = useI18n();
  return (
    <section id="qiskit" className="pb-24 md:pb-32">
      <div className="shell">
        <div className="flex flex-col gap-8 rounded-[2rem] bg-ink p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <p className="eyebrow !text-white/50">{t("qiskitEyebrow")}</p>
            <h2 className="display mt-3 text-[clamp(1.7rem,4.2vw,2.8rem)]">{t("qiskitTitle")}</h2>
            <p className="mt-4 text-pretty leading-relaxed text-white/70">
              {t("qiskitBody", { university: t("university") })}
            </p>
          </div>
          {site.qiskitFallFestUrl ? (
            <a href={site.qiskitFallFestUrl} target="_blank" rel="noreferrer noopener" className="pill w-full bg-white text-ink md:w-auto">
              {t("visitEvent")}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
