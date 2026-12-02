import { members } from "@/data/members.generated";
import { site } from "@/data/site";

export type Role = { years: string; title: string };
export type QiskitRole = { year: string; title: string };
export type Member = {
  code: string;
  name: string;
  founder: boolean;
  roles: Role[];
  qiskit: QiskitRole[];
};

export const byCode = new Map(members.map((m) => [m.code, m]));

/** "2023-2024" -> "2023–2024" */
export const prettyYears = (y: string) => y.replace("-", "–");

const startYear = (years: string) => Number(years.slice(0, 4));

/** Hall of Fame: everyone who has held the title "President", oldest first. */
export const presidents = members
  .flatMap((m) =>
    m.roles
      .filter((r) => r.title.toLowerCase() === "president")
      .map((r) => ({ member: m, years: r.years }))
  )
  .sort((a, b) => startYear(a.years) - startYear(b.years));

export const founders = members.filter((m) => m.founder);

/**
 * The current term's leadership, derived from roles held in `currentEra`.
 * High board: the president and vice presidents. Heads: anyone titled "Head of ...".
 */
const currentRoles = members.flatMap((m) =>
  m.roles.filter((r) => r.years === site.currentEra).map((r) => ({ member: m, title: r.title }))
);
const rank = (t: string) => (/^president$/i.test(t) ? 0 : 1);
export const highBoard = currentRoles
  .filter((r) => /^(president|vice president)/i.test(r.title))
  .sort((a, b) => rank(a.title) - rank(b.title));
export const heads = currentRoles.filter((r) => /^head of /i.test(r.title));

export const isCurrent = (years: string) => years === site.currentEra;

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
