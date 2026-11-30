import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line py-14">
      <div className="shell flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="display text-2xl">Qubit <span className="text-violet">GUC</span></p>
          <p className="mt-3 max-w-sm text-muted">{site.longName} at the {site.university}. Est. {site.founded}.</p>
        </div>
        <ul className="flex flex-wrap gap-x-8 text-[0.95rem] font-medium">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center hover:text-violet">{s.label}</a>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center hover:text-violet">{site.email}</a>
          </li>
        </ul>
      </div>
      <div className="shell mt-10 border-t border-line pt-6 text-sm text-faint">
        <p>© {new Date().getFullYear()} {site.name}. Built by Hatem Soliman.</p>
      </div>
    </footer>
  );
}
