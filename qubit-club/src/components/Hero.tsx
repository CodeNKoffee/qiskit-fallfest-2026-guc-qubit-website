import { site } from "@/data/site";
import { founders } from "@/lib/members";
import TokenCanvas from "./TokenCanvas";

export default function Hero() {
  return (
    <section id="top" className="relative">
      <div className="shell grid grid-cols-1 items-center gap-12 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-24">
        <div className="min-w-0">
          <p className="eyebrow">Est. {site.founded} · {site.university}</p>
          <h1 className="display mt-6 text-[clamp(1.8rem,9vw,5rem)] lg:text-[clamp(3rem,5.1vw,4.4rem)]">
            Quantum,
            <br />
            built by
            <br />
            students.
          </h1>
          <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted md:text-xl">
            {site.longName} at the {site.university}. Founded in {site.founded} by{" "}
            {founders.map((f) => f.name).join(", ").replace(/, ([^,]*)$/, " and $1")}, and run by
            students ever since.
          </p>
          <div className="mt-9 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row">
            <a href="#hall-of-fame" className="pill pill-ink w-full sm:w-auto">
              Enter the Hall of Fame
            </a>
            <a href="#token" className="pill pill-soft w-full sm:w-auto">
              Find your token
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[0.95rem] text-muted">
            <li className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-violet" /> Student-led since {site.founded}
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-ink" /> {site.memberCountLabel} members over the years
            </li>
          </ul>
        </div>

        {/* Dark card, like a product shot: the token floats inside it. */}
        <div className="relative mx-auto w-full max-w-[34rem]">
          <div
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem]"
            style={{ background: "radial-gradient(120% 90% at 50% 20%, #2a2250 0%, #0d0c14 60%)", boxShadow: "0 30px 70px -30px rgb(10 10 12 / 0.55)" }}
          >
            <TokenCanvas className="absolute inset-0 h-full w-full" />
          </div>
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-lg">
            <span className="display flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-lg text-white">Q</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold">Qubit · est. {site.founded}</span>
              <span className="block text-sm text-muted">{founders.length} co-founders · 4 presidents</span>
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-found/15 text-found">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8.5l3.2 3.2L13 4.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
