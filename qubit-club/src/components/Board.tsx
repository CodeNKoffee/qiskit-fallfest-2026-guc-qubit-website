import { heads, highBoard, initials, prettyYears } from "@/lib/members";
import { site } from "@/data/site";

type Row = { member: { code: string; name: string }; title: string };

function Cards({ rows, dark = false }: { rows: Row[]; dark?: boolean }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map(({ member, title }) => (
        <li
          key={member.code + title}
          className={`flex items-center gap-4 rounded-3xl p-5 ${dark ? "bg-ink text-white" : "bg-mist"}`}
        >
          <span
            className={`display flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg ${
              dark ? "bg-white/15" : "bg-white"
            }`}
          >
            {initials(member.name)}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-semibold leading-snug">{member.name}</span>
            <span className={`block text-sm leading-snug ${dark ? "text-white/70" : "text-muted"}`}>{title}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Board() {
  if (highBoard.length === 0 && heads.length === 0) return null;
  return (
    <section id="board" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <p className="eyebrow">{prettyYears(site.currentEra)}</p>
        <h2 className="display mt-4 text-[clamp(2.1rem,7vw,3.8rem)]">The board</h2>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
          The students running Qubit this year: the high board, and the heads of each team.
        </p>

        {highBoard.length > 0 && (
          <>
            <h3 className="eyebrow mt-12">High board</h3>
            <div className="mt-4"><Cards rows={highBoard} dark /></div>
          </>
        )}
        {heads.length > 0 && (
          <>
            <h3 className="eyebrow mt-10">Heads</h3>
            <div className="mt-4"><Cards rows={heads} /></div>
          </>
        )}
      </div>
    </section>
  );
}
