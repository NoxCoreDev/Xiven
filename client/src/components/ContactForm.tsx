import { FormEvent, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { postJson } from "@/lib/api";
import { site } from "@/content/site";
import type { Language } from "@/contexts/LanguageContext";

const copy = {
  fr: { title: "Envoyez-nous un message", name: "Nom complet", email: "Adresse e-mail", message: "Votre message", send: "Envoyer", sending: "Envoi…", okTitle: "Message envoyé", okText: "Merci ! L'équipe Xiven vous répondra par e-mail.", error: "L'envoi a échoué. Réessayez ou écrivez-nous directement à" },
  en: { title: "Send us a message", name: "Full name", email: "Email address", message: "Your message", send: "Send", sending: "Sending…", okTitle: "Message sent", okText: "Thank you! The Xiven team will reply by email.", error: "Sending failed. Please try again or email us directly at" },
} as const;

export function ContactForm({ language }: { language: Language }) {
  const t = copy[language];
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setFailed(false);
    setPending(true);
    try {
      await postJson("/api/contact", {
        name: String(form.get("name") ?? ""),
        email: String(form.get("email") ?? ""),
        message: String(form.get("message") ?? ""),
        website: String(form.get("website") ?? ""),
        language,
      });
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="form-card" style={{ maxWidth: 720, margin: "0 auto" }}>
      {sent ? (
        <div className="success-box">
          <CheckCircle2 size={58} />
          <h3>{t.okTitle}</h3>
          <p>{t.okText}</p>
        </div>
      ) : (
        <form onSubmit={submit}>
          <h3>{t.title}</h3>
          <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}>
            <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="field-row">
            <div className="field"><label htmlFor="contact-name">{t.name} *</label><input id="contact-name" name="name" required maxLength={200} /></div>
            <div className="field"><label htmlFor="contact-email">{t.email} *</label><input id="contact-email" name="email" type="email" required maxLength={320} /></div>
          </div>
          <div className="field"><label htmlFor="contact-message">{t.message} *</label><textarea id="contact-message" name="message" required maxLength={4000} /></div>
          {failed && <p role="alert" style={{ color: "#b71825", fontSize: ".85rem" }}>{t.error} <a href={`mailto:${site.email}`}>{site.email}</a>.</p>}
          <button className="btn btn-primary-light" type="submit" disabled={pending}>{pending ? t.sending : t.send}<Send size={16} /></button>
        </form>
      )}
    </div>
  );
}
