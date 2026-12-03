import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

/** Dev-only: stores Jonathan's style picks so Claude can read them. */
export async function POST(req: Request) {
  if (process.env.NODE_ENV === "production") return NextResponse.json({ ok: false }, { status: 404 });
  const body = await req.json().catch(() => null);
  const picked = Array.isArray(body?.picked) ? body.picked.filter((x: unknown) => typeof x === "string").slice(0, 100) : [];
  const note = typeof body?.note === "string" ? body.note.slice(0, 2000) : "";
  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "style-picks.json"), JSON.stringify({ picked, note, at: new Date().toISOString() }, null, 2), "utf8");
  return NextResponse.json({ ok: true, count: picked.length });
}
