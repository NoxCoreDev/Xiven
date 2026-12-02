import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { Shell } from "@/components/SiteChrome";
import { useLanguage } from "@/contexts/LanguageContext";
import { MemberCard } from "@/components/MemberCard";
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
              {members.map((member, i) => <MemberCard key={member.name} member={member} index={i} />)}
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
