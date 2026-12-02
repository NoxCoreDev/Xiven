
import mysql from "mysql2/promise";

/* ---------- Mail (Resend) ---------- */

export async function sendMail(opts: { subject: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || "Xiven <onboarding@resend.dev>",
      to: [process.env.MAIL_TO || "corexiven@gmail.com"],
      subject: opts.subject.slice(0, 200),
      text: opts.text,
      ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text().catch(() => "")}`);
}

/* ---------- Database (MySQL, optional backup copy) ---------- */

let pool: mysql.Pool | null = null;
let ready: Promise<void> | null = null;

function getPool() {
  const uri = process.env.DATABASE_URL;
  if (!uri) return null;
  pool ??= mysql.createPool({
    uri,
    connectionLimit: 1,
    ...(process.env.DATABASE_SSL === "true" ? { ssl: { rejectUnauthorized: true } } : {}),
  });
  return pool;
}

async function ensureTables(p: mysql.Pool) {
  ready ??= (async () => {
    await p.query(`CREATE TABLE IF NOT EXISTS applications (
      id INT AUTO_INCREMENT PRIMARY KEY,
      category VARCHAR(40) NOT NULL,
      fullName VARCHAR(200) NOT NULL,
      email VARCHAR(320) NOT NULL,
      country VARCHAR(120) NOT NULL,
      motivation TEXT NOT NULL,
      details TEXT,
      language VARCHAR(4) NOT NULL DEFAULT 'fr',
      createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`);
    await p.query(`CREATE TABLE IF NOT EXISTS contactMessages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(200) NOT NULL,
      email VARCHAR(320) NOT NULL,
      message TEXT NOT NULL,
      language VARCHAR(4) NOT NULL DEFAULT 'fr',
      createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`);
  })().catch(e => { ready = null; throw e; });
  await ready;
}

export async function saveRow(sql: string, values: unknown[]) {
  const p = getPool();
  if (!p) throw new Error("DATABASE_URL is not set");
  await ensureTables(p);
  await p.execute(sql, values as any[]);
}

/* ---------- Helpers ---------- */

const hits = new Map<string, number[]>();
export function isRateLimited(key: string, max = 5, windowMs = 60 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter(t => now - t < windowMs);
  const limited = recent.length >= max;
  if (!limited) recent.push(now);
  hits.set(key, recent);
  return limited;
}

export function clientKey(req: any): string {
  const fwd = req.headers?.["x-forwarded-for"];
  return (typeof fwd === "string" ? fwd.split(",")[0]?.trim() : undefined) || "unknown";
}

export function readBody(req: any): unknown {
  if (typeof req.body === "string") {
    try { return JSON.parse(req.body); } catch { return null; }
  }
  return req.body ?? null;
}
