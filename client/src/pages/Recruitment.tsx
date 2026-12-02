import { FormEvent, useState } from "react";
import { ArrowLeft, Briefcase, CheckCircle2, Code2, Globe2, Lightbulb, Mail, Palette, Send, UsersRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "wouter";
import { postJson } from "@/lib/api";
import { Shell } from "@/components/SiteChrome";
import { useLanguage } from "@/contexts/LanguageContext";

type Category = "developer" | "marketing" | "investor" | "product" | "operations" | "community";
type Field =
  | { kind: "text" | "url" | "textarea"; name: string; label: string }
  | { kind: "radio" | "checkbox" | "select"; name: string; label: string; options: string[] };

const frLabels: Record<string, string> = {
 "Developer level": "Niveau de développeur",
 "Vibe Coder (AI-assisted)": "Vibe coder (assisté par IA)",
 "Junior Developer": "Développeur junior",
 "Intermediate Developer": "Développeur intermédiaire",
 "Senior Developer": "Développeur senior",
 "Project link": "Lien du projet",
 "Project description": "Description du projet",
 "Languages / technologies": "Langages / technologies",
 "Years of coding experience": "Années d'expérience en programmation",
 "Technical challenge you solved": "Défi technique que vous avez résolu",
 "Hours per week you can commit": "Heures par semaine disponibles",
 "Team or open-source experience": "Expérience en équipe ou en open source",
 "Preferred role": "Rôle souhaité",
 "Select a role": "Choisir un rôle",
 "Frontend Developer": "Développeur Frontend",
 "Backend Developer": "Développeur Backend",
 "Mobile Developer": "Développeur Mobile",
 "Full-Stack Developer": "Développeur Full-Stack",
 "AI / Machine Learning": "IA / Machine Learning",
 "DevOps / Cloud": "DevOps / Cloud",
 "Cybersecurity": "Cybersécurité",
 "QA / Testing": "QA / Tests",
 "Other": "Autre",
 "Marketing skills": "Compétences marketing",
 "Social Media": "Réseaux sociaux",
 "Content Creation": "Création de contenu",
 "SEO": "SEO",
 "Branding": "Branding",
 "Paid Ads": "Publicité payante",
 "Copywriting": "Rédaction (copywriting)",
 "Community Management": "Community management",
 "Video Editing": "Montage vidéo",
 "Public Relations": "Relations publiques",
 "Sales / Growth": "Ventes / Croissance",
 "Years of marketing experience": "Années d'expérience en marketing",
 "Portfolio, campaign or content link": "Lien vers portfolio, campagne ou contenu",
 "Platforms you know best": "Plateformes que vous maîtrisez le mieux",
 "Audience or brand grown from scratch": "Audience ou marque développée de zéro",
 "Organization / fund (optional)": "Organisation / fonds (facultatif)",
 "Projects you want to invest in or manage": "Projets dans lesquels vous voulez investir ou que vous voulez piloter",
 "Budget or investment range": "Budget ou fourchette d'investissement",
 "Prior investment or startup management experience": "Expérience d'investissement ou de gestion de startup",
 "Value beyond capital": "Valeur ajoutée au-delà du capital",
 "Expected involvement": "Implication souhaitée",
 "Select an option": "Choisir une option",
 "Silent investor": "Investisseur passif",
 "Advisory role": "Rôle de conseil",
 "Active management": "Gestion active",
 "Case by case": "Au cas par cas",
 "Product Manager": "Product Manager",
 "Product Owner": "Product Owner",
 "UI/UX Designer": "Designer UI/UX",
 "UX Researcher": "UX Researcher",
 "Technical Writer": "Rédacteur technique",
 "Content Creator": "Créateur de contenu",
 "Design / product tools you use": "Outils de design / produit que vous utilisez",
 "Portfolio link": "Lien vers votre portfolio",
 "Project you are proudest of": "Projet dont vous êtes le plus fier",
 "Areas of expertise": "Domaines de compétence",
 "Finance": "Finance",
 "Accounting": "Comptabilité",
 "Legal": "Juridique",
 "HR": "RH",
 "Recruiting": "Recrutement",
 "Administration": "Administration",
 "Project Management": "Gestion de projet",
 "Years of experience": "Années d'expérience",
 "CV or LinkedIn link": "Lien vers CV ou LinkedIn",
 "Tools you use": "Outils que vous utilisez",
 "Achievement you are proud of": "Réalisation dont vous êtes fier",
 "Roles you are interested in": "Rôles qui vous intéressent",
 "Community Manager": "Community Manager",
 "Developer Relations": "Developer Relations",
 "Events": "Événementiel",
 "Ambassador": "Ambassadeur",
 "Translator": "Traducteur",
 "Languages you speak": "Langues parlées",
 "Communities you have managed or grown": "Communautés que vous avez animées ou développées",
 "Link (profile, community, portfolio)": "Lien (profil, communauté, portfolio)",
 "Product role": "Rôle produit"
};

const tracks: { id: Category; icon: LucideIcon; title: { fr: string; en: string }; sub: { fr: string; en: string }; fields: Field[] }[] = [
  {
    id: "developer", icon: Code2,
    title: { fr: "Développeur", en: "Developer" }, sub: { fr: "Engineering & IT, du vibe-coding au senior", en: "Engineering & IT, from vibe-coding to senior" },
    fields: [
      { kind: "radio", name: "devLevel", label: "Developer level", options: ["Vibe Coder (AI-assisted)", "Junior Developer", "Intermediate Developer", "Senior Developer"] },
      { kind: "url", name: "devProjectLink", label: "Project link" },
      { kind: "textarea", name: "devProjectDesc", label: "Project description" },
      { kind: "text", name: "devStack", label: "Languages / technologies" },
      { kind: "text", name: "devExperience", label: "Years of coding experience" },
      { kind: "textarea", name: "devChallenge", label: "Technical challenge you solved" },
      { kind: "text", name: "devHours", label: "Hours per week you can commit" },
      { kind: "textarea", name: "devTeam", label: "Team or open-source experience" },
      { kind: "select", name: "devRole", label: "Preferred role", options: ["Frontend Developer", "Backend Developer", "Mobile Developer", "Full-Stack Developer", "AI / Machine Learning", "DevOps / Cloud", "Cybersecurity", "QA / Testing", "Other"] },
    ],
  },
  {
    id: "marketing", icon: Lightbulb,
    title: { fr: "Marketing", en: "Marketing" }, sub: { fr: "Business & croissance, contenu, image", en: "Business & growth, content, branding" },
    fields: [
      { kind: "checkbox", name: "marketingSkills", label: "Marketing skills", options: ["Social Media", "Content Creation", "SEO", "Branding", "Paid Ads", "Copywriting", "Community Management", "Video Editing", "Public Relations", "Sales / Growth"] },
      { kind: "text", name: "mkExperience", label: "Years of marketing experience" },
      { kind: "url", name: "mkPortfolio", label: "Portfolio, campaign or content link" },
      { kind: "text", name: "mkPlatforms", label: "Platforms you know best" },
      { kind: "textarea", name: "mkGrowth", label: "Audience or brand grown from scratch" },
      { kind: "text", name: "mkHours", label: "Hours per week you can commit" },
    ],
  },
  {
    id: "investor", icon: UsersRound,
    title: { fr: "Investisseur / Manager", en: "Investor / Manager" }, sub: { fr: "Investissement & direction", en: "Investment & leadership" },
    fields: [
      { kind: "text", name: "invOrg", label: "Organization / fund (optional)" },
      { kind: "textarea", name: "invInterest", label: "Projects you want to invest in or manage" },
      { kind: "text", name: "invBudget", label: "Budget or investment range" },
      { kind: "textarea", name: "invExperience", label: "Prior investment or startup management experience" },
      { kind: "textarea", name: "invValue", label: "Value beyond capital" },
      { kind: "select", name: "invInvolvement", label: "Expected involvement", options: ["Silent investor", "Advisory role", "Active management", "Case by case"] },
    ],
  },
  {
    id: "product", icon: Palette,
    title: { fr: "Produit & Création", en: "Product & Creative" }, sub: { fr: "Product, UI/UX, rédaction, contenu", en: "Product, UI/UX, writing, content" },
    fields: [
      { kind: "select", name: "prodRole", label: "Product role", options: ["Product Manager", "Product Owner", "UI/UX Designer", "UX Researcher", "Technical Writer", "Content Creator", "Other"] },
      { kind: "text", name: "prodExperience", label: "Years of experience" },
      { kind: "url", name: "prodPortfolio", label: "Portfolio link" },
      { kind: "text", name: "prodTools", label: "Design / product tools you use" },
      { kind: "textarea", name: "prodProject", label: "Project you are proudest of" },
      { kind: "text", name: "prodHours", label: "Hours per week you can commit" },
    ],
  },
  {
    id: "operations", icon: Briefcase,
    title: { fr: "Opérations & Finance", en: "Operations & Finance" }, sub: { fr: "Finance, juridique, RH, administration", en: "Finance, legal, HR, administration" },
    fields: [
      { kind: "checkbox", name: "opsAreas", label: "Areas of expertise", options: ["Finance", "Accounting", "Legal", "HR", "Recruiting", "Administration", "Project Management"] },
      { kind: "text", name: "opsExperience", label: "Years of experience" },
      { kind: "url", name: "opsLink", label: "CV or LinkedIn link" },
      { kind: "text", name: "opsTools", label: "Tools you use" },
      { kind: "textarea", name: "opsAchievement", label: "Achievement you are proud of" },
      { kind: "text", name: "opsHours", label: "Hours per week you can commit" },
    ],
  },
  {
    id: "community", icon: Globe2,
    title: { fr: "Communauté & Partenariats", en: "Community & Partnerships" }, sub: { fr: "Communauté, DevRel, événements, traduction", en: "Community, DevRel, events, translation" },
    fields: [
      { kind: "checkbox", name: "commRoles", label: "Roles you are interested in", options: ["Community Manager", "Developer Relations", "Events", "Ambassador", "Translator"] },
      { kind: "text", name: "commExperience", label: "Years of experience" },
      { kind: "text", name: "commLanguages", label: "Languages you speak" },
      { kind: "textarea", name: "commCommunities", label: "Communities you have managed or grown" },
      { kind: "url", name: "commLink", label: "Link (profile, community, portfolio)" },
      { kind: "text", name: "commHours", label: "Hours per week you can commit" },
    ],
  },
];

/** Field names whose answer is always sent as a list (checkbox groups). */
const listFields = new Set(tracks.flatMap(t => t.fields.filter(f => f.kind === "checkbox").map(f => f.name)));

const copy = {
  fr: { back: "Retour au portail", eyebrow: "Xiven / recrutement", title: "Construisez avec nous.", lead: "Xiven recherche des profils techniques, créatifs, business et opérationnels pour bâtir une entreprise internationale. Pas de compte, pas d'inscription : choisissez un parcours et présentez-vous.", choose: "Quel parcours vous correspond ?", step1: "Étape 1", step2: "Étape 2", change: "Changer de catégorie", common: "Informations générales", name: "Nom complet", email: "Adresse e-mail", country: "Pays", motivation: "Pourquoi avez-vous choisi Xiven ?", consent: "J'accepte le traitement de mes données selon la", privacy: "politique de confidentialité", submit: "Envoyer la candidature", sending: "Envoi…", success: "Candidature reçue", successText: "Merci. L'équipe Xiven examinera votre candidature et vous recontactera par e-mail si votre profil est retenu.", failed: "L'envoi a échoué. Vérifiez votre connexion et vos informations, puis réessayez, ou écrivez-nous à corexiven@gmail.com.", select: "Choisir une option" },
  en: { back: "Back to portal", eyebrow: "Xiven / recruitment", title: "Build with us.", lead: "Xiven is looking for technical, creative, business and operations profiles to build an international company. No login or signup: choose a track and introduce yourself.", choose: "Which track fits you?", step1: "Step 1", step2: "Step 2", change: "Change category", common: "General information", name: "Full name", email: "Email address", country: "Country", motivation: "Why did you choose Xiven?", consent: "I agree to the processing of my data as described in the", privacy: "privacy policy", submit: "Submit application", sending: "Submitting…", success: "Application received", successText: "Thank you. The Xiven team will review your application and contact you by email if your profile is selected.", failed: "Submission failed. Please check your details and try again, or email us at corexiven@gmail.com.", select: "Select an option" },
} as const;

export default function Recruitment() {
  const { language, setLanguage } = useLanguage();
  const t = copy[language];
  const tr = (v: string) => (language === "fr" ? frLabels[v] ?? v : v);
  const [category, setCategory] = useState<Category | null>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const track = tracks.find(x => x.id === category);

  const choose = (id: Category) => {
    setCategory(id);
    setSent(false);
    setError(false);
    setTimeout(() => document.getElementById("application-form")?.scrollIntoView({ behavior: "smooth" }), 20);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!category) return;
    const form = new FormData(e.currentTarget);
    const core = ["fullName", "email", "country", "motivation", "consent", "website"];
    const details: Record<string, string | string[]> = {};
    Array.from(new Set(Array.from(form.keys()))).forEach(key => {
      if (core.includes(key)) return;
      const values = form.getAll(key).map(String).filter(Boolean);
      if (values.length === 0) return;
      details[key] = values.length > 1 || listFields.has(key) ? values : values[0];
    });
    setSending(true);
    setError(false);
    try {
      await postJson("/api/apply", {
        category,
        fullName: String(form.get("fullName") ?? ""),
        email: String(form.get("email") ?? ""),
        country: String(form.get("country") ?? ""),
        motivation: String(form.get("motivation") ?? ""),
        details,
        language,
        website: String(form.get("website") ?? ""),
      });
      setSent(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  const renderField = (f: Field) => {
    const label = tr(f.label);
    switch (f.kind) {
      case "text":
      case "url":
        return <div className="field" key={f.name}><label htmlFor={f.name}>{label}</label><input id={f.name} name={f.name} type={f.kind} /></div>;
      case "textarea":
        return <div className="field" key={f.name}><label htmlFor={f.name}>{label}</label><textarea id={f.name} name={f.name} /></div>;
      case "select":
        return (
          <div className="field" key={f.name}>
            <label htmlFor={f.name}>{label}</label>
            <select id={f.name} name={f.name} defaultValue="">
              <option value="" disabled>{t.select}</option>
              {f.options.map(v => <option key={v} value={v}>{tr(v)}</option>)}
            </select>
          </div>
        );
      case "radio":
        return (
          <div className="field" key={f.name}>
            <label>{label}</label>
            <div className="level-grid">
              {f.options.map(v => <label className="level-option" key={v}><input type="radio" name={f.name} value={v} required /><span>{tr(v)}</span></label>)}
            </div>
          </div>
        );
      case "checkbox":
        return (
          <div className="field" key={f.name}>
            <label>{label}</label>
            <div className="checkbox-grid">
              {f.options.map(v => <label className="check-option" key={v}><input type="checkbox" name={f.name} value={v} /><span>{tr(v)}</span></label>)}
            </div>
          </div>
        );
    }
  };

  return (
    <Shell language={language} setLanguage={setLanguage}>
      <main>
        <section className="page-hero recruit-page-hero">
          <div className="container">
            <Link href="/" className="back-link"><ArrowLeft size={16} /> {t.back}</Link>
            <span className="eyebrow-line">{t.eyebrow}</span>
            <h1>{t.title}</h1>
            <p>{t.lead}</p>
          </div>
        </section>
        <section className="section section-off">
          <div className="container recruitment-layout">
            <div>
              <span className="eyebrow-line">01 / {t.step1}</span>
              <h2>{t.choose}</h2>
              <div className="category-tabs">
                {tracks.map(({ id, icon: Icon, title, sub }) => (
                  <button type="button" key={id} className={category === id ? "category-tab active" : "category-tab"} onClick={() => choose(id)}>
                    <Icon size={20} /><strong>{title[language]}</strong><span>{sub[language]}</span>
                  </button>
                ))}
              </div>
            </div>
            {track && (
              <div id="application-form" className="form-card">
                <div className="form-top">
                  <span className="eyebrow-line">02 / {t.step2} — {track.title[language]}</span>
                  <button type="button" className="btn btn-outline-light btn-sm" onClick={() => setCategory(null)}>{t.change}</button>
                </div>
                {sent ? (
                  <div className="success-box">
                    <CheckCircle2 size={58} />
                    <h3>{t.success}</h3>
                    <p>{t.successText}</p>
                    <a className="btn btn-primary-light" href="mailto:corexiven@gmail.com?subject=Xiven%20application"><Mail size={16} /> corexiven@gmail.com</a>
                  </div>
                ) : (
                  <form onSubmit={submit} key={track.id}>
                    <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}>
                      <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
                    </div>
                    <h3>{t.common}</h3>
                    <div className="field-row">
                      <div className="field"><label htmlFor="fullName">{t.name} *</label><input id="fullName" name="fullName" required /></div>
                      <div className="field"><label htmlFor="email">{t.email} *</label><input id="email" name="email" type="email" required /></div>
                    </div>
                    <div className="field"><label htmlFor="country">{t.country} *</label><input id="country" name="country" required /></div>
                    {track.fields.map(renderField)}
                    <div className="field"><label htmlFor="motivation">{t.motivation} *</label><textarea id="motivation" name="motivation" required /></div>
                    <label className="consent-row"><input type="checkbox" name="consent" required /><span>{t.consent} <a href="/privacy">{t.privacy}</a></span></label>
                    {error && <p role="alert" style={{ color: "#b71825", fontSize: ".85rem", margin: "0 0 14px" }}>{t.failed}</p>}
                    <button className="btn btn-primary-light" disabled={sending} type="submit">{sending ? t.sending : t.submit}<Send size={16} /></button>
                  </form>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
    </Shell>
  );
}
