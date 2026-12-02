export const site = {
  name: "Qubit",
  longName: "Qubit — Quantum Computing Club",
  university: "German University in Cairo",
  founded: 2023,
  /** The academic year marked "Now" in the Hall of Fame. */
  currentEra: "2026-2027",
  memberCountLabel: "50+",

  email: "qubitclub.guc@gmail.com",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/qubitguc" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/qubit-guc-quantum-computing-club" },
  ],

  /** URL of the Qiskit Fall Fest site. Empty hides the button until it is set. */
  qiskitFallFestUrl: "https://qiskitfallfest-gucqubit.vercel.app/",
} as const;
