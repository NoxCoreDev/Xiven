import { z } from "zod";
import { clientKey, isRateLimited, readBody, saveRow, sendMail } from "./_lib/core.js";

const text = (max: number) => z.string().trim().min(1).max(max);
const schema = z.object({
  category: z.enum(["developer", "marketing", "investor", "product", "operations", "community"]),
  fullName: text(200),
  email: z.email().max(320),
  country: text(120),
  motivation: text(4000),
  details: z.record(z.string().max(60), z.union([z.string().max(3000), z.array(z.string().max(200)).max(30)])).default({}),
  language: z.enum(["fr", "en"]).default("fr"),
  website: z.string().max(200).optional(),
});

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const parsed = schema.safeParse(readBody(req));
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const d = parsed.data;
  if (d.website) return res.status(200).json({ ok: true }); // honeypot
  if (isRateLimited(`apply:${clientKey(req)}`)) return res.status(429).json({ error: "Too many submissions" });

  const summary = Object.entries(d.details)
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
    .join("\n");

  const [mail, db] = await Promise.allSettled([
    sendMail({
      subject: `Nouvelle candidature Xiven (${d.category}) — ${d.fullName}`,
      text: `${d.fullName} <${d.email}> — ${d.country} (${d.language})\nParcours : ${d.category}\n\nMotivation :\n${d.motivation}\n\n${summary}`,
      replyTo: d.email,
    }),
    saveRow(
      "INSERT INTO applications (category, fullName, email, country, motivation, details, language) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [d.category, d.fullName, d.email, d.country, d.motivation, JSON.stringify(d.details), d.language]
    ),
  ]);
  if (mail.status === "rejected") console.error("[apply] mail failed:", mail.reason);
  if (db.status === "rejected") console.warn("[apply] db failed:", db.reason);
  if (mail.status === "rejected" && db.status === "rejected") return res.status(500).json({ error: "Could not send" });
  return res.status(200).json({ ok: true });
}
