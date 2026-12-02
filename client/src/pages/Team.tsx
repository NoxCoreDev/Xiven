import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Link } from "wouter";
import { Shell } from "@/components/SiteChrome";
import { useLanguage } from "@/contexts/LanguageContext";
import { members } from "@/content/team";

export default function Team() {
  const { language } = useLanguage();
  const fr = language === "fr";
  return (
    <Shell>
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow-line">Xiven / {fr ? "Équipe" : "Team"}</span>
            <h1>{fr ? "L'équipe officielle." : "The official team."}</h1>
            <p>{fr ? "Des responsables identifiés, accessibles et engagés dans la construction de Xiven." : "Identified, accessible leaders committed to building Xiven."}</p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="team-grid">
              {members.map((member, i) => (
                <article className="member-card" key={member.name}>
                  <div className="member-card-top">
                    <img className="member-avatar-image" src={`https://github.com/${member.github}.png?size=180`} alt={`${member.name} GitHub avatar`} loading="lazy" />
                    <span className="member-number">0{i + 1}</span>
                  </div>
                  <h3>{member.name}</h3>
                  <strong>{member.role}</strong>
                  <p>{member.note}</p>
                  <div className="member-links">
                    <a className="member-link-button" href={`https://github.com/${member.github}`} target="_blank" rel="noreferrer" aria-label={`${member.name} GitHub`}><Github size={17} /><span>GitHub</span></a>
                    {member.website && <a className="member-link-button" href={member.website} target="_blank" rel="noreferrer" aria-label={`${member.name} website`}><ExternalLink size={17} /><span>Website</span></a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section cta-section">
          <div className="container cta-inner">
            <div>
              <span className="eyebrow-line">Xiven / {fr ? "Recrutement" : "Careers"}</span>
              <h2>{fr ? "Envie de rejoindre l'équipe ?" : "Want to join the team?"}</h2>
              <p>{fr ? "Découvrez les profils recherchés et présentez-nous ce que vous pouvez construire." : "Explore the open profiles and show us what you can build."}</p>
            </div>
            <Link href="/recruitment" className="btn btn-primary-light">{fr ? "Rejoindre Xiven" : "Join Xiven"}<ArrowUpRight size={17} /></Link>
          </div>
        </section>
      </main>
    </Shell>
  );
}
