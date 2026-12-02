import { NextResponse } from "next/server";
import { byCode } from "@/lib/members";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Token lookup. The member list lives only on the server, so nobody can read
 * it out of the page's JavaScript; a visitor has to guess codes one by one,
 * and each address gets a handful of tries per minute.
 * The counters are in memory (per server instance), so this slows guessing
 * down rather than making it impossible. Codes are 4 digits by design.
 */
const PER_MINUTE = Number(process.env.TOKEN_RATE_PER_MINUTE ?? 10);
const PER_HOUR = Number(process.env.TOKEN_RATE_PER_HOUR ?? 60);
const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  const lastMinute = recent.filter((t) => now - t < 60_000).length;
  if (lastMinute >= PER_MINUTE || recent.length >= PER_HOUR) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < 3_600_000)) hits.delete(k);
  return false;
}

export async function POST(req: Request) {
  const headers = { "Cache-Control": "no-store" };
  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return NextResponse.json({ error: "rate" }, { status: 429, headers: { ...headers, "Retry-After": "60" } });

  let code = "";
  try {
    code = String(((await req.json()) as { code?: unknown }).code ?? "");
  } catch {
    return NextResponse.json({ error: "bad" }, { status: 400, headers });
  }
  if (!/^\d{4}$/.test(code)) return NextResponse.json({ error: "bad" }, { status: 400, headers });

  const m = byCode.get(code);
  if (!m) return NextResponse.json({ error: "none" }, { status: 404, headers });
  return NextResponse.json({ name: m.name, founder: m.founder, roles: m.roles, qiskit: m.qiskit }, { headers });
}
