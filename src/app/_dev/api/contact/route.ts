import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

export const runtime = "nodejs";

const TOPICS = ["Campaign", "Identity", "Motion", "Product", "Interface", "Something else"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// small in-memory rate limit: 5 entries per address per 10 minutes
const hits = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > 5;
}

type Entry = { name: string; email: string; topic: string; message: string; website?: string };

function validate(b: Partial<Entry>) {
  const errors: Record<string, string> = {};
  const name = String(b.name ?? "").trim();
  const email = String(b.email ?? "").trim();
  const message = String(b.message ?? "").trim();
  const topic = String(b.topic ?? "");
  if (name.length < 1 || name.length > 120) errors.name = "Tell me your name (up to 120 characters).";
  if (!EMAIL.test(email) || email.length > 200) errors.email = "That email address doesn't look right.";
  if (message.length < 10) errors.message = "Write at least a sentence (10 characters or more).";
  if (message.length > 4000) errors.message = "Please keep it under 4,000 characters.";
  if (!TOPICS.includes(topic)) errors.topic = "Choose what it's about.";
  return { ok: Object.keys(errors).length === 0, errors, clean: { name, email, message, topic } };
}

async function store(record: object) {
  const line = JSON.stringify(record) + "\n";
  const dirs = [path.join(process.cwd(), ".data"), path.join(tmpdir(), "pavilion")];
  for (const dir of dirs) {
    try {
      await mkdir(dir, { recursive: true });
      await appendFile(path.join(dir, "visitors-book.jsonl"), line, "utf8");
      return true;
    } catch {
      // read-only filesystem (e.g. serverless): try the next location
    }
  }
  return false;
}

async function email(clean: { name: string; email: string; topic: string; message: string }) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) return "skipped";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Visitors' Book <onboarding@resend.dev>",
      to: [to],
      reply_to: clean.email,
      subject: `Visitors' Book · ${clean.topic} · ${clean.name}`,
      text: `${clean.message}\n\n— ${clean.name} <${clean.email}>`,
    }),
  });
  return res.ok ? "sent" : "failed";
}

export async function POST(req: Request) {
  let body: Partial<Entry>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { form: "The form didn't arrive in one piece. Try again." } }, { status: 400 });
  }
  // honeypot: real visitors never see this field
  if (body.website) return NextResponse.json({ ok: true, entry: 0 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return NextResponse.json({ ok: false, errors: { form: "That's a lot of entries at once. Please wait a few minutes." } }, { status: 429 });

  const { ok, errors, clean } = validate(body);
  if (!ok) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const entry = Math.floor(Date.now() / 1000) % 100000;
  const stored = await store({ ...clean, entry, at: new Date().toISOString() });
  const mailed = await email(clean).catch(() => "failed");
  if (!stored && mailed !== "sent") {
    return NextResponse.json({ ok: false, errors: { form: "The book couldn't be written to just now. Please try again shortly." } }, { status: 500 });
  }
  return NextResponse.json({ ok: true, entry });
}
