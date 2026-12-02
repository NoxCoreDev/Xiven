import { Link } from "wouter";
import { Shell } from "@/components/SiteChrome";
import { useLanguage } from "@/contexts/LanguageContext";
import { legalInfo, site } from "@/content/site";

export default function Legal() {
  const { language } = useLanguage();
  const fr = language === "fr";
  const rows: [string, string][] = ([
    [fr ? "Raison sociale" : "Company name", legalInfo.legalName],
    [fr ? "Siège social" : "Registered office", legalInfo.registeredOffice],
    [fr ? "Numéro d'immatriculation" : "Registration number", legalInfo.registrationNumber],
    [fr ? "Directeur de la publication" : "Publication director", legalInfo.publicationDirector],
    ["E-mail", site.email],
    [fr ? "Hébergeur" : "Hosting provider", [legalInfo.hostName, legalInfo.hostAddress].filter(Boolean).join(", ")],
  ] as [string, string][]).filter(([, value]) => value);

  return (
    <Shell>
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow-line">Xiven / Legal</span>
            <h1>{fr ? "Mentions légales" : "Legal notice"}</h1>
            <p>{fr ? "Informations sur l'éditeur et l'utilisation de ce site." : "Information about the publisher and the use of this website."}</p>
          </div>
        </section>
        <section className="section">
          <div className="container prose" style={{ maxWidth: 820 }}>
            <h2>{fr ? "Éditeur du site" : "Site publisher"}</h2>
            {rows.map(([label, value]) => <p key={label}><strong>{label} :</strong> {value}</p>)}
            <h2>{fr ? "Propriété intellectuelle" : "Intellectual property"}</h2>
            <p>{fr ? "Les textes, logos, visuels et éléments graphiques de ce site sont la propriété de Xiven Co., Ltd, sauf mention contraire. Toute reproduction sans autorisation écrite préalable est interdite." : "The texts, logos, visuals and graphic elements of this site are the property of Xiven Co., Ltd unless stated otherwise. Reproduction without prior written permission is prohibited."}</p>
            <h2>{fr ? "Liens externes" : "External links"}</h2>
            <p>{fr ? "Ce site renvoie vers des services tiers (GitHub, YouTube, WhatsApp). Xiven n'est pas responsable de leur contenu ni de leur politique de confidentialité." : "This site links to third-party services (GitHub, YouTube, WhatsApp). Xiven is not responsible for their content or privacy practices."}</p>
            <h2>{fr ? "Données personnelles" : "Personal data"}</h2>
            <p>{fr ? "Le traitement des données est décrit dans notre " : "Data processing is described in our "}<Link href="/privacy" style={{ textDecoration: "underline", fontWeight: 700 }}>{fr ? "politique de confidentialité" : "privacy policy"}</Link>.</p>
          </div>
        </section>
      </main>
    </Shell>
  );
}
