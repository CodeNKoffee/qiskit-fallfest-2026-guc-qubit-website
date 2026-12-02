"use client";

import { useEffect, useMemo, useState } from "react";
import TokenCanvas from "./TokenCanvas";
import type { TokenStatus } from "./Token3D";
import { byCode, prettyYears, type Member } from "@/lib/members";
import { site } from "@/data/site";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"] as const;

export default function TokenSection() {
  const [digits, setDigits] = useState("");
  const [phase, setPhase] = useState<"idle" | "checking" | "done">("idle");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Four digits entered: let the token spin for a beat, then read it out.
  useEffect(() => {
    if (digits.length !== 4) {
      setPhase("idle");
      return;
    }
    setPhase("checking");
    const t = setTimeout(() => setPhase("done"), reduced ? 120 : 1100);
    return () => clearTimeout(t);
  }, [digits, reduced]);

  const member = useMemo(() => (phase === "done" ? byCode.get(digits) ?? null : null), [phase, digits]);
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
          <p className="eyebrow">Every member, every role</p>
          <h2 className="display mt-4 text-[clamp(2.1rem,7vw,3.8rem)]">
            Your token.
            <br />
            Your history.
          </h2>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted">
            Everyone who has been part of Qubit holds a four-digit token. Enter yours and it reads back every role you
            have held, from usher to vice president. The first three belong to the co-founders.
          </p>

          <label htmlFor="pin" className="eyebrow mt-10 block">
            Enter your four-digit token
          </label>
          <input
            id="pin"
            value={digits}
            onChange={(e) => set(e.target.value)}
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={4}
            autoComplete="off"
            placeholder="0000"
            aria-describedby="pin-result"
            className="mt-3 w-full lg:max-w-sm rounded-2xl border border-line bg-white px-5 py-4 text-center font-mono text-4xl font-medium tracking-[0.5em] text-ink shadow-sm outline-none placeholder:text-faint/50 focus:border-violet"
          />

          <div className="mt-4 grid w-full lg:max-w-sm grid-cols-3 gap-2.5" role="group" aria-label="Number pad">
            {KEYS.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => press(k)}
                aria-label={k === "back" ? "Delete last digit" : k === "clear" ? "Clear" : k}
                className="min-h-14 rounded-2xl bg-mist font-mono text-xl font-medium transition-colors hover:bg-ink hover:text-white active:scale-[0.98]"
              >
                {k === "back" ? "⌫" : k === "clear" ? "C" : k}
              </button>
            ))}
          </div>

          <div id="pin-result" aria-live="polite" className="mt-8 max-w-xl">
            {phase === "checking" && <p className="font-mono text-sm text-muted">Reading token {digits}…</p>}
            {phase === "done" && !member && <NotFound code={digits} />}
            {phase === "done" && member && <Result member={member} />}
          </div>
        </div>

        <div className="order-1 lg:sticky lg:top-28 lg:order-2">
          <div
            className="relative aspect-square w-full overflow-hidden rounded-[2rem]"
            style={{ background: "radial-gradient(110% 80% at 50% 15%, #2a2250 0%, #0d0c14 62%)", boxShadow: "0 30px 70px -30px rgb(10 10 12 / 0.55)" }}
          >
            <TokenCanvas digits={digits} status={status} className="absolute inset-0 h-full w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

function NotFound({ code }: { code: string }) {
  return (
    <div className="rounded-3xl border border-miss/30 bg-miss/5 p-6">
      <p className="font-mono text-sm text-miss">Token {code}</p>
      <p className="display mt-2 text-2xl">No record yet</p>
      <p className="mt-2 text-muted">
        That token has not been issued, or your details are still being added. Ask a committee member, or write to{" "}
        <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </div>
  );
}

function Result({ member }: { member: Member }) {
  const years = new Set(member.roles.flatMap((r) => r.years.split("-"))).size;
  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-sm text-found">Token {member.code}</span>
        {member.founder && <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">Co-founder</span>}
        {member.roles.some((r) => r.title.toLowerCase() === "president") && (
          <span className="rounded-full bg-violet px-3 py-1 text-xs font-semibold text-white">President</span>
        )}
      </div>
      <p className="display mt-3 text-[1.6rem] md:text-[2rem]">{member.name}</p>

      {member.founder && member.roles.length === 0 && (
        <p className="mt-3 text-muted">Co-founded Qubit in {site.founded}.</p>
      )}
      {member.roles.length > 0 && (
        <>
          <p className="eyebrow mt-6">Qubit roles</p>
          <ul className="mt-3 divide-y divide-line">
            {member.roles.map((r) => (
              <li key={r.years + r.title} className="flex items-baseline justify-between gap-4 py-3">
                <span className="font-semibold">{r.title}</span>
                <span className="font-mono text-sm text-muted">{prettyYears(r.years)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-faint">
            {member.roles.length} {member.roles.length === 1 ? "role" : "roles"} across {years} {years === 1 ? "year" : "years"}.
          </p>
        </>
      )}
      {member.qiskit.length > 0 && (
        <>
          <p className="eyebrow mt-6">Qiskit Fall Fest</p>
          <ul className="mt-3 divide-y divide-line">
            {member.qiskit.map((q) => (
              <li key={q.year + q.title} className="flex items-baseline justify-between gap-4 py-3">
                <span className="font-semibold">{q.title}</span>
                <span className="font-mono text-sm text-muted">{q.year}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
