"use client";

import { useEffect, useMemo, useState } from "react";
import TokenCanvas from "./TokenCanvas";
import type { TokenStatus } from "./Token3D";
import { prettyYears, type PublicMember } from "@/lib/format";
import { site } from "@/data/site";
import { useI18n } from "@/lib/i18n";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"] as const;

export default function TokenSection() {
  const { t } = useI18n();
  const [digits, setDigits] = useState("");
  const [phase, setPhase] = useState<"idle" | "checking" | "done">("idle");
  const [member, setMember] = useState<PublicMember | null>(null);
  const [problem, setProblem] = useState<"rate" | "net" | null>(null);
  const [needFour, setNeedFour] = useState(false);
  const [demo, setDemo] = useState("");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Four digits entered: ask the server (the member list is not in the page),
  // and let the token spin for a beat before reading it out.
  useEffect(() => {
    setNeedFour(false);
    if (digits.length !== 4) {
      setPhase("idle");
      setMember(null);
      setProblem(null);
      return;
    }
    setPhase("checking");
    setMember(null);
    setProblem(null);
    const ctl = new AbortController();
    const wait = new Promise<void>((r) => setTimeout(r, reduced ? 120 : 1100));
    const ask = fetch("/api/token", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code: digits }),
      signal: ctl.signal,
    })
      .then(async (res): Promise<{ m: PublicMember | null; p: "rate" | "net" | null }> => {
        if (res.status === 429) return { m: null, p: "rate" };
        if (res.status === 404) return { m: null, p: null };
        if (!res.ok) return { m: null, p: "net" };
        return { m: (await res.json()) as PublicMember, p: null };
      })
      .catch(() => ({ m: null, p: "net" as const }));
    Promise.all([wait, ask]).then(([, r]) => {
      if (ctl.signal.aborted) return;
      setMember(r.m);
      setProblem(r.p);
      setPhase("done");
    });
    return () => ctl.abort();
  }, [digits, reduced]);

  // Idle demo: every few seconds the token "types" a random example code, to
  // show people what to do. It never touches the input and is not a real lookup.
  useEffect(() => {
    if (digits !== "" || reduced) {
      setDemo("");
      return;
    }
    let dead = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(() => !dead && fn(), ms));
    const loop = () => {
      const code = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
      for (let i = 1; i <= 4; i++) at(i * 320, () => setDemo(code.slice(0, i)));
      at(4 * 320 + 2200, () => setDemo(""));
      at(4 * 320 + 3600, loop);
    };
    at(1200, loop);
    return () => {
      dead = true;
      timers.forEach(clearTimeout);
    };
  }, [digits, reduced]);

  const status: TokenStatus = phase === "checking" ? "checking" : phase === "done" ? (member ? "found" : "miss") : "idle";

  const set = (v: string) => setDigits(v.replace(/\D/g, "").slice(0, 4));
  const press = (k: (typeof KEYS)[number]) => {
    if (k === "clear") set("");
    else if (k === "back") set(digits.slice(0, -1));
    else set(digits + k);
  };

  return (
    <section id="token" className="border-t border-line py-24 md:py-32">
      <div className="shell grid grid-cols-1 items-start gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="order-2 lg:order-1">
          <p className="eyebrow">{t("tokenEyebrow")}</p>
          <h2 className="display mt-4 text-[clamp(2.1rem,7vw,3.8rem)]">
            {t("tokenTitle").split("\n").map((line, i) => (
              <span key={i} className="block">{line}</span>
            ))}
          </h2>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted">
            {t("tokenBody")}
          </p>

          <label htmlFor="pin" className="eyebrow mt-10 block">
            {t("tokenLabel")}
          </label>
          <input
            id="pin"
            dir="ltr"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                if (digits.length < 4) setNeedFour(true);
                else (e.target as HTMLInputElement).blur();
              }
            }}
            value={digits}
            onChange={(e) => set(e.target.value)}
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={4}
            autoComplete="off"
            enterKeyHint="go"
            placeholder="0000"
            aria-describedby="pin-result"
            className="mt-3 w-full lg:max-w-sm rounded-2xl border border-line bg-white px-5 py-4 text-center font-mono text-4xl font-medium tracking-[0.5em] text-ink shadow-sm outline-none placeholder:text-faint/50 focus:border-violet"
          />

          <div dir="ltr" className="mt-4 grid w-full lg:max-w-sm grid-cols-3 gap-2.5" role="group" aria-label={t("numberPad")}>
            {KEYS.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => press(k)}
                aria-label={k === "back" ? t("deleteDigit") : k === "clear" ? t("clear") : k}
                className="min-h-14 rounded-2xl bg-mist font-mono text-xl font-medium transition-colors hover:bg-ink hover:text-white active:scale-[0.98]"
              >
                {k === "back" ? "⌫" : k === "clear" ? "C" : k}
              </button>
            ))}
          </div>

          <p className="mt-3 text-sm text-faint" role={needFour ? "alert" : undefined}>
            {needFour ? t("needFour") : t("demoNote")}
          </p>

          <div id="pin-result" aria-live="polite" className="mt-8 max-w-xl">
            {phase === "checking" && <p className="font-mono text-sm text-muted">{t("reading", { code: digits })}</p>}
            {phase === "done" && problem && <Problem kind={problem} />}
            {phase === "done" && !problem && !member && <NotFound code={digits} />}
            {phase === "done" && member && <Result member={member} code={digits} />}
          </div>
        </div>

        <div className="order-1 lg:sticky lg:top-28 lg:order-2">
          <div
            className="relative aspect-square w-full overflow-hidden rounded-[2rem]"
            style={{ background: "radial-gradient(110% 80% at 50% 15%, #2a2250 0%, #0d0c14 62%)", boxShadow: "0 30px 70px -30px rgb(10 10 12 / 0.55)" }}
          >
            <TokenCanvas digits={digits || demo} status={status} className="absolute inset-0 h-full w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

function NotFound({ code }: { code: string }) {
  const { t } = useI18n();
  return (
    <div className="rounded-3xl border border-miss/30 bg-miss/5 p-6">
      <p className="font-mono text-sm text-miss">{t("tokenWord", { code })}</p>
      <p className="display mt-2 text-2xl">{t("noRecord")}</p>
      <p className="mt-2 text-muted">
        {t("noRecordBody")}{" "}
        <a className="font-semibold underline" href={`mailto:${site.email}`}><bdi dir="ltr">{site.email}</bdi></a>.
      </p>
    </div>
  );
}

function Problem({ kind }: { kind: "rate" | "net" }) {
  const { t } = useI18n();
  return (
    <div className="rounded-3xl border border-miss/30 bg-miss/5 p-6">
      <p className="display text-2xl">{t(kind === "rate" ? "tooMany" : "netError")}</p>
      <p className="mt-2 text-muted">{t(kind === "rate" ? "tooManyBody" : "netErrorBody")}</p>
    </div>
  );
}

function Result({ member, code }: { member: PublicMember; code: string }) {
  const { t, role, countLine } = useI18n();
  const years = new Set(member.roles.map((r) => r.years)).size;
  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-sm text-found">{t("tokenWord", { code })}</span>
        {member.founder && <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">{t("cofounder")}</span>}
        {member.roles.some((r) => r.title.toLowerCase() === "president") && (
          <span className="rounded-full bg-violet px-3 py-1 text-xs font-semibold text-white">{t("president")}</span>
        )}
      </div>
      <p className="display mt-3 text-[1.6rem] md:text-[2rem]">{member.name}</p>

      {member.founder && member.roles.length === 0 && (
        <p className="mt-3 text-muted">{t("cofoundedIn", { year: site.founded })}</p>
      )}
      {member.roles.length > 0 && (
        <>
          <p className="eyebrow mt-6">{t("qubitRoles")}</p>
          <ul className="mt-3 divide-y divide-line">
            {member.roles.map((r) => (
              <li key={r.years + r.title} className="flex items-baseline justify-between gap-4 py-3">
                <span className="font-semibold">{role(r.title)}</span>
                <span dir="ltr" className="font-mono text-sm text-muted">{prettyYears(r.years)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-faint">
            {countLine(member.roles.length, years)}
          </p>
        </>
      )}
      {member.qiskit.length > 0 && (
        <>
          <p className="eyebrow mt-6">{t("qiskitRoles")}</p>
          <ul className="mt-3 divide-y divide-line">
            {member.qiskit.map((q) => (
              <li key={q.year + q.title} className="flex items-baseline justify-between gap-4 py-3">
                <span className="font-semibold">{role(q.title)}</span>
                <span dir="ltr" className="font-mono text-sm text-muted">{q.year}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
