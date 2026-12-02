import { useState } from "react";
import { ExternalLink, Github, Send } from "lucide-react";
import type { Member } from "@/content/team";

const labels = { github: "GitHub", telegram: "Telegram", website: "Website" } as const;
const icons = { github: Github, telegram: Send, website: ExternalLink } as const;

function avatarUrl(m: Member): string | null {
  if (m.github) return `https://github.com/${m.github}.png?size=400`;
  if (m.telegram) return `https://unavatar.io/telegram/${m.telegram}`;
  return null;
}

export function MemberCard({ member, index }: { member: Member; index: number }) {
  const [broken, setBroken] = useState(false);
  const src = avatarUrl(member);
  return (
    <article className="member-card">
      <div className="member-card-top">
        {src && !broken ? (
          <img className="member-avatar-image" src={src} alt={member.name} loading="lazy" onError={() => setBroken(true)} />
        ) : (
          <div className="member-avatar-image member-avatar-fallback" aria-hidden="true">{member.name.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase()}</div>
        )}
        <span className="member-number">0{index + 1}</span>
      </div>
      <h3>{member.name}</h3>
      <strong>{member.role}</strong>
      <p>{member.note}</p>
      <div className="member-links">
        {member.links.map(link => {
          const Icon = icons[link.type];
          return (
            <a className="member-link-button" key={link.url} href={link.url} target="_blank" rel="noreferrer" aria-label={`${member.name} ${labels[link.type]}`}>
              <Icon size={17} /><span>{labels[link.type]}</span>
            </a>
          );
        })}
      </div>
    </article>
  );
}
