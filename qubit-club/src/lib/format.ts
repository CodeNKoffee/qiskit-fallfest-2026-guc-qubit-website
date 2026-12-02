import { site } from "@/data/site";

/** "2023-2024" -> "2023–2024" */
export const prettyYears = (y: string) => y.replace("-", "–");

export const isCurrent = (years: string) => years === site.currentEra;

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

/** What the browser is allowed to know. Token codes and private roles never go in here. */
export type PublicPresident = { name: string; founder: boolean; years: string };
export type PublicRow = { name: string; title: string };

export type PublicMember = {
  name: string;
  founder: boolean;
  roles: { years: string; title: string }[];
  qiskit: { year: string; title: string }[];
};
