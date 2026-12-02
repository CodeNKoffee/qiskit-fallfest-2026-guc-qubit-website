"use client";

import { useEffect, useRef, useState } from "react";
import { LANGS, useI18n } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGS.find((l) => l.code === lang)!;

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t("language")}: ${current.name}`}
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-line bg-white px-3 text-[0.85rem] font-semibold"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M1.8 8h12.4M8 1.8c1.8 1.8 2.6 3.9 2.6 6.2S9.8 12.4 8 14.2M8 1.8C6.2 3.6 5.4 5.7 5.4 8s.8 4.4 2.6 6.2" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="hidden sm:inline">{current.label}</span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t("language")}
          className="absolute end-0 top-[calc(100%+8px)] z-50 w-44 overflow-hidden rounded-2xl border border-line bg-white p-1.5 shadow-lg"
        >
          {LANGS.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === lang}>
              <button
                type="button"
                lang={l.code}
                onClick={() => { setLang(l.code); setOpen(false); }}
                className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3.5 text-start text-[0.95rem] font-medium hover:bg-mist ${l.code === lang ? "bg-mist font-semibold" : ""}`}
              >
                <span>{l.name}</span>
                <span className="font-mono text-xs text-muted">{l.code === "ar" ? "AR" : l.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
