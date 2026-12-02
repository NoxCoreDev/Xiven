import { useEffect } from "react";
import { useLocation } from "wouter";
import type { Language } from "@/contexts/LanguageContext";

type Meta = { title: string; description: string };

const brand = "Xiven Co., Ltd";

const pages: Record<string, Record<Language, Meta>> = {
  "/": {
    fr: { title: `${brand} — Portail officiel`, description: "Xiven Co., Ltd est une entreprise technologique et une communauté internationale de développeurs, créateurs et innovateurs." },
    en: { title: `${brand} — Official Portal`, description: "Xiven Co., Ltd is a technology company and international community of developers, creators and innovators." },
  },
  "/team": {
    fr: { title: `Équipe — ${brand}`, description: "Rencontrez les responsables officiels de Xiven : CEO, co-fondateur, CTO et CPO." },
    en: { title: `Team — ${brand}`, description: "Meet Xiven's official leadership: CEO, co-founder, CTO and CPO." },
  },
  "/projects": {
    fr: { title: `Projets — ${brand}`, description: "Les projets et contributions open source de Xiven." },
    en: { title: `Projects — ${brand}`, description: "Xiven's projects and open-source contributions." },
  },
  "/recruitment": {
    fr: { title: `Recrutement — ${brand}`, description: "Rejoignez Xiven : développeurs, marketing, investisseurs et profils créatifs ou opérationnels." },
    en: { title: `Recruitment — ${brand}`, description: "Join Xiven: developers, marketers, investors and creative or operations profiles." },
  },
  "/faq": {
    fr: { title: `FAQ — ${brand}`, description: "Réponses aux questions fréquentes sur les candidatures et la vie chez Xiven." },
    en: { title: `FAQ — ${brand}`, description: "Answers to common questions about applying to and working with Xiven." },
  },
  "/contact": {
    fr: { title: `Contact — ${brand}`, description: "Écrivez à l'équipe Xiven pour une question, une collaboration ou un projet." },
    en: { title: `Contact — ${brand}`, description: "Write to the Xiven team about a question, collaboration or project." },
  },
  "/privacy": {
    fr: { title: `Confidentialité — ${brand}`, description: "Politique de confidentialité de Xiven Co., Ltd." },
    en: { title: `Privacy — ${brand}`, description: "Privacy policy of Xiven Co., Ltd." },
  },
  "/legal": {
    fr: { title: `Mentions légales — ${brand}`, description: "Mentions légales de Xiven Co., Ltd." },
    en: { title: `Legal notice — ${brand}`, description: "Legal notice of Xiven Co., Ltd." },
  },
};

function resolve(path: string): Record<Language, Meta> {
  if (pages[path]) return pages[path];
  if (path.startsWith("/recruitment/")) return pages["/recruitment"];
  if (path.startsWith("/admin")) return { fr: { title: `Administration — ${brand}`, description: "" }, en: { title: `Admin — ${brand}`, description: "" } };
  return pages["/"];
}

function setMeta(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) { el = create(); document.head.appendChild(el); }
  el.setAttribute(attr, value);
}

/** Keeps <title>, description and social tags in sync with the current route and language. */
export function usePageMeta(language: Language) {
  const [path] = useLocation();
  useEffect(() => {
    const { title, description } = resolve(path)[language];
    document.title = title;
    const meta = (name: string, value: string, prop = false) =>
      setMeta(`meta[${prop ? "property" : "name"}="${name}"]`, () => { const m = document.createElement("meta"); m.setAttribute(prop ? "property" : "name", name); return m; }, "content", value);
    meta("description", description);
    meta("og:title", title, true);
    meta("og:description", description, true);
    meta("twitter:title", title);
    meta("twitter:description", description);
    setMeta('link[rel="canonical"]', () => { const l = document.createElement("link"); l.setAttribute("rel", "canonical"); return l; }, "href", `${window.location.origin}${path}`);
    // The admin area must never be indexed.
    meta("robots", path.startsWith("/admin") ? "noindex, nofollow" : "index, follow");
  }, [path, language]);
}
