import { founders, initials, isCurrent, presidents, prettyYears } from "@/lib/members";
import { site } from "@/data/site";

export default function HallOfFame() {
  return (
    <section id="hall-of-fame" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <p className="eyebrow">Presidents only</p>
        <h2 className="display mt-4 text-[clamp(2.1rem,7vw,3.8rem)]">Hall of Fame</h2>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
          Every era of Qubit has had one president. These are the students who led the club, in order. Everyone
          else who has ever worn a Qubit hat has a place in the token below.
        </p>

        {/* Co-founders */}
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <span className="eyebrow mr-2">Co-founded {site.founded} by</span>
          {founders.map((f) => (
            <span key={f.code} className="inline-flex items-center gap-2.5 rounded-full bg-mist py-1.5 pl-1.5 pr-4 text-[0.95rem] font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs text-white">{initials(f.name)}</span>
              {f.name}
            </span>
          ))}
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-2">
          {presidents.map(({ member, years }) => {
            const now = isCurrent(years);
            return (
              <li
                key={`${member.code}-${years}`}
                className={`relative flex min-h-[19rem] flex-col justify-between overflow-hidden rounded-[2rem] p-8 md:p-10 ${now ? "bg-ink text-white" : "bg-mist"}`}
              >
                <p className="display whitespace-nowrap text-[clamp(1.7rem,3.6vw,2.6rem)]">{prettyYears(years)}</p>
                <div>
                  <p className="display text-[1.6rem] md:text-[1.9rem]">{member.name}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {now && <span className="rounded-full bg-violet px-3.5 py-1.5 text-sm font-semibold text-white">Now</span>}
                    <span className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${now ? "bg-white/15" : "bg-white"}`}>President</span>
                    {member.founder && (
                      <span className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${now ? "bg-white/15" : "bg-white"}`}>Co-founder</span>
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
