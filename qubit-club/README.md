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
| `code` | Four digits. **0001–0099 are reserved for co-founders.** Leave blank and a code is derived from a hash of the name (0100–9999), so codes look arbitrary and do not reveal who joined when. |
| `name` | Full name as it should appear. |
| `founder` | `yes` for co-founders, otherwise blank. |
| `roles` | Club roles as `YEARS\|Title`, separated by `;`. Example: `2024-2025\|Head of PR;2025-2026\|Vice President` |
| `qiskit` | Qiskit Fall Fest roles as `YEAR\|Title`. Example: `2024\|Volunteer organizer;2025\|Co-organizer` |

When you leave `code` blank the build prints the codes it assigned. Run
`npm run members:fix` to write them back into the CSV so each person's token
stays fixed even if a name is later respelled.

A person appears in the Hall of Fame when one of their roles is exactly
`President`. The academic year marked "Now" is `currentEra` in `src/data/site.ts`.

The **board** section is built from roles held in `currentEra`: the president and
anyone titled `Vice President…` form the high board, and anyone titled `Head of …`
is listed as a head. Ushers are recorded as Qiskit roles, e.g. `2026|Usher (HR team)`.

## Things to check before you publish

The seed data covers only the people named so far. Check these:

- **Zeyad Attia** is the co-founder referred to as "Ziad". Confirm the spelling.
- **"Farah" (Head of PR, 2024-2025)** has no surname yet. She may be a different person from Farah Fahmy.
- **Amouri** (VP, 2023-2024) is a single name until the full name is known.
- **Raghad** is recorded as Social Media team in 2025-2026 (a member, not a head).
- **Youssef Figary and Zeyad Yasser** are both "Vice President of Technology" in 2024-2025.
- **Hatem Soliman's** 2025-2026 "ghost VP" is recorded as Consultant and Club Advisor only.
- **Ali Waleed** is Head of Fundraising and an HR usher; his earlier history is still unknown.
- **Pierre Emad Louka's** "Tech VP" is written out as Vice President of Technology.

## Privacy

Tokens are a fun lookup, not a lock. The member list stays on the server: the page
only receives names, the presidents and the current board, and each token is checked
through `/api/token`, which allows 10 tries a minute and 60 an hour per address. The
counters live in memory per server instance, so this slows guessing down but does not
stop a determined person: there are only 10,000 four-digit codes. Keep only names and
club roles in the CSV, and get members' agreement before listing them.

## Deploying separately from the Qiskit site

Create a second Vercel project from the same repository and set its **Root
Directory** to `qubit-club`. Leave the Qiskit project's root as it is.

## Languages

The site switches between English, French, German and Arabic (right-to-left) from the globe button in the header. The choice is remembered in the browser. All text lives in `src/lib/i18n.tsx`: edit the four blocks there to change wording, and add new role titles to `roleDict` so they translate on the board and the token page. Member names are not translated.
