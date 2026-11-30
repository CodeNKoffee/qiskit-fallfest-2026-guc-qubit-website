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

export const isCurrent = (years: string) => years === site.currentEra;

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
