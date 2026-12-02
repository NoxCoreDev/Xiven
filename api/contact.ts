import { z } from "zod";
import { clientKey, isRateLimited, readBody, saveRow, sendMail } from "./_lib/core.js";

const text = (max: number) => z.string().trim().min(1).max(max);
const schema = z.object({
  name: text(200),
  email: z.email().max(320),
  message: text(4000),
  language: z.enum(["fr", "en"]).default("fr"),
  website: z.string().max(200).optional(),
});

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const parsed = schema.safeParse(readBody(req));
  if (!parsed.success) return res.status(400).json({ error: "Invalid input" });
  const d = parsed.data;
  if (d.website) return res.status(200).json({ ok: true }); // honeypot
  if (isRateLimited(`contact:${clientKey(req)}`)) return res.status(429).json({ error: "Too many messages" });

  const [mail, db] = await Promise.allSettled([
    sendMail({
      subject: `Nouveau message de contact — ${d.name}`,
      text: `${d.name} <${d.email}> (${d.language})\n\n${d.message}`,
      replyTo: d.email,
    }),
    saveRow("INSERT INTO contactMessages (name, email, message, language) VALUES (?, ?, ?, ?)", [d.name, d.email, d.message, d.language]),
  ]);
  if (mail.status === "rejected") console.error("[contact] mail failed:", mail.reason);
  if (db.status === "rejected") console.warn("[contact] db failed:", db.reason);
  if (mail.status === "rejected" && db.status === "rejected") return res.status(500).json({ error: "Could not send" });
  return res.status(200).json({ ok: true });
}
