import { site } from "@/data/site";

const links = [
  { href: "#hall-of-fame", label: "Hall of Fame" },
  { href: "#board", label: "The board" },
  { href: "#token", label: "Your token" },
  { href: "#qiskit", label: "Qiskit Fall Fest" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/80 backdrop-blur-xl">
      <nav className="shell flex h-[72px] items-center justify-between gap-3 sm:gap-6">
        <a href="#top" className="display flex min-h-11 items-center gap-1.5 text-[1.3rem] sm:text-[1.55rem]" aria-label={`${site.name} home`}>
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
        <a href="#token" className="pill pill-ink !min-h-11 !px-5 !text-[0.9rem]">
          <span className="sm:hidden">My token</span>
          <span className="hidden sm:inline">Find your token</span>
        </a>
      </nav>
    </header>
  );
}
