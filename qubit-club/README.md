# Qubit — GUC Quantum Computing Club

The club's own site, separate from the Qiskit Fall Fest 2026 site in the repo
root. Nothing here touches that site.

- **Hall of Fame:** the club's presidents, oldest first. Anyone whose roles
  include the title `President` appears automatically.
- **Your token:** a 3D token and a four-digit PIN. Enter a member's token and
  it reads back their name, club roles and Qiskit Fall Fest roles.

```bash
cd qubit-club
npm install
npm run dev        # http://localhost:3000
npm run build
```

## Adding people (the only thing you need to edit)

Everything comes from **`data/members.csv`**. Edit it in Excel or Google Sheets,
save as CSV, push. `npm run members` runs automatically before `dev` and
`build`, so a push is enough.

| Column | Meaning |
|---|---|
| `code` | Four digits. **0001–0099 are reserved for co-founders.** Leave blank to get the next free code from 0100. |
| `name` | Full name as it should appear. |
| `founder` | `yes` for co-founders, otherwise blank. |
| `roles` | Club roles as `YEARS\|Title`, separated by `;`. Example: `2024-2025\|Head of PR;2025-2026\|Vice President` |
| `qiskit` | Qiskit Fall Fest roles as `YEAR\|Title`. Example: `2024\|Volunteer organizer;2025\|Co-organizer` |

When you leave `code` blank the build prints the codes it assigned. Copy them
into the CSV so each person's token stays fixed.

A person appears in the Hall of Fame when one of their roles is exactly
`President`. The academic year marked "Now" is `currentEra` in `src/data/site.ts`.

## Things to check before you publish

The seed data covers only the people named so far. Check these:

- **Youssef Adel's term** is entered as 2025–2026.
- **"FR"** is shown as written. Spell it out in the CSV if it should read differently.
- **Ziad** has no surname yet.
- **Qiskit Fall Fest link:** set `qiskitFallFestUrl` in `src/data/site.ts`. The
  button stays hidden while it is empty.

## Privacy

Tokens are a fun lookup, not a lock. The site is static, so the member list ships
to every visitor's browser, and anyone can read it or try all 10,000 codes. Keep
only names and club roles in the CSV, and get members' agreement before listing them.

## Deploying separately from the Qiskit site

Create a second Vercel project from the same repository and set its **Root
Directory** to `qubit-club`. Leave the Qiskit project's root as it is.
