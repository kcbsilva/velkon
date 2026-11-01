import { NextRequest, NextResponse } from "next/server";

const TO = process.env.CONTACT_TO?.trim() || "info@velkon.net";
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const MAX_KEYS = 5_000;

const hits = new Map<string, { count: number; resetAt: number }>();

/**
 * Prefer platform-controlled headers. On Vercel, x-real-ip / x-vercel-forwarded-for
 * are set by the edge. Avoid trusting the leftmost x-forwarded-for alone on bare hosts.
 */
function clientKey(req: NextRequest): string {
  const vercel = req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercel) return vercel;

  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",").map((p) => p.trim()).filter(Boolean);
    // Rightmost hop is typically appended by the trusted proxy.
    const hop = parts[parts.length - 1];
    if (hop) return hop;
  }

  return "unknown";
}

function prune(now: number) {
  for (const [key, value] of hits) {
    if (now >= value.resetAt) hits.delete(key);
  }
  while (hits.size > MAX_KEYS) {
    const oldest = hits.keys().next().value;
    if (oldest === undefined) break;
    hits.delete(oldest);
  }
}

function allow(key: string): boolean {
  const now = Date.now();
  prune(now);
  const cur = hits.get(key);
  if (!cur || now >= cur.resetAt) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (cur.count >= MAX_PER_WINDOW) return false;
  cur.count += 1;
  return true;
}

function clean(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/[\r\n\0]/g, " ")
    .trim()
    .slice(0, max);
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 200;
}

export async function POST(req: NextRequest) {
  if (!allow(clientKey(req))) {
    return NextResponse.json({ success: false, message: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ success: false, message: "invalid_json" }, { status: 400 });
  }

  // Honeypot — bots that fill "company" get a fake success.
  if (clean(body.company, 120)) {
    return NextResponse.json({ success: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const type = clean(body.type, 80);
  const message = clean(body.message, 4000);

  if (!name || !email || !type || !isEmail(email)) {
    return NextResponse.json({ success: false, message: "invalid_fields" }, { status: 400 });
  }

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(TO)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        type,
        message,
        _subject: `Contato Velkon: ${type} — ${name}`,
        _template: "table",
        _replyto: email,
        // FormSubmit AJAX has no captcha UI; honeypot + rate limit remain the controls.
        _captcha: "false",
      }),
      cache: "no-store",
    });

    const data = (await res.json().catch(() => null)) as
      | { success?: string | boolean; message?: string }
      | null;
    const ok = data?.success === true || data?.success === "true";
    const msg = String(data?.message || "");

    if (ok) return NextResponse.json({ success: true });
    if (/activat/i.test(msg)) {
      return NextResponse.json({ success: false, message: "activate" }, { status: 503 });
    }
    return NextResponse.json({ success: false, message: "upstream_error" }, { status: 502 });
  } catch {
    return NextResponse.json({ success: false, message: "upstream_error" }, { status: 502 });
  }
}
