import { ExternalLink, Github, Youtube } from "lucide-react";
import { Shell } from "@/components/SiteChrome";
import { useLanguage } from "@/contexts/LanguageContext";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

const statusLabel = {
  fr: { live: "En ligne", building: "En construction", "open-source": "Open source" },
  en: { live: "Live", building: "In progress", "open-source": "Open source" },
} as const;

export default function Projects() {
  const { language } = useLanguage();
  const fr = language === "fr";
  return (
    <Shell>
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow-line">Xiven / {fr ? "Projets" : "Projects"}</span>
            <h1>{fr ? "Ce que nous construisons." : "What we are building."}</h1>
            <p>{fr ? "Produits, outils et contributions open source portés par la communauté Xiven." : "Products, tools and open-source contributions from the Xiven community."}</p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            {projects.length > 0 ? (
              <div className="domain-detail-grid">
                {projects.map((project, i) => (
                  <article className="domain-detail-card" key={project.name}>
                    <div className="domain-item-head"><span>0{i + 1}</span><span>{statusLabel[language][project.status]}</span></div>
                    <h3>{project.name}</h3>
                    <p>{project.description[language]}</p>
                    <small>{project.tags.join(" · ")}</small>
                    <div className="member-links">
                      {project.url && <a className="member-link-button" href={project.url} target="_blank" rel="noreferrer"><ExternalLink size={17} /><span>{fr ? "Voir" : "Visit"}</span></a>}
                      {project.repo && <a className="member-link-button" href={project.repo} target="_blank" rel="noreferrer"><Github size={17} /><span>GitHub</span></a>}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="section-head" style={{ margin: "0 auto 46px", textAlign: "center" }}>
                <h2>{fr ? "Les premiers projets arrivent." : "Our first projects are on the way."}</h2>
                <p>{fr ? "Suivez le travail de Xiven en direct sur GitHub et YouTube, ou rejoignez la communauté pour y contribuer." : "Follow Xiven's work live on GitHub and YouTube, or join the community to contribute."}</p>
              </div>
            )}
            <div className="contact-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)", maxWidth: 640, margin: "0 auto" }}>
              <a className="contact-card" href={site.socials.github} target="_blank" rel="noreferrer"><Github size={24} /><strong>GitHub</strong><span>github.com/Xivencore</span></a>
              <a className="contact-card" href={site.socials.youtube} target="_blank" rel="noreferrer"><Youtube size={24} /><strong>YouTube</strong><span>@Xivenco</span></a>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}
