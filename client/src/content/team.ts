export type MemberLink = { type: "github" | "telegram" | "website"; url: string };
export type Member = { name: string; role: string; note: string; github?: string; telegram?: string; links: MemberLink[] };

export const members: Member[] = [
  {
    name: "NoxCoreDev", role: "CEO · Founder",
    note: "Leads Xiven's vision, strategy and culture. Self-taught builder focused on automation, DevOps and web applications.",
    github: "Noxcoredev",
    links: [{ type: "github", url: "https://github.com/Noxcoredev" }, { type: "website", url: "https://noxcoredev.xyz" }],
  },
  {
    name: "RenTech", role: "Co-founder",
    note: "Supports community direction, operations and the relationships that help Xiven grow across borders.",
    github: "rentech1209",
    links: [{ type: "github", url: "https://github.com/rentech1209" }, { type: "website", url: "https://rentech.xiven.online" }],
  },
  {
    name: "Whizzy R.E.D", role: "CTO",
    note: "Owns the technical direction, infrastructure and engineering standards behind Xiven's projects.",
    telegram: "Sjwoeebiwwi",
    links: [{ type: "telegram", url: "https://t.me/Sjwoeebiwwi" }],
  },
  {
    name: "BlessDev Nexus", role: "CPO",
    note: "Shapes product vision and user experience, bringing a builder mindset across software and AI.",
    github: "BlessPrimeNexus",
    links: [{ type: "github", url: "https://github.com/BlessPrimeNexus" }, { type: "website", url: "https://blessdev.xiven.online" }],
  },
  {
    name: "S. Josephine", role: "CFO",
    note: "Oversees Xiven's finances, budgets and resources.",
    telegram: "Suijina",
    links: [{ type: "telegram", url: "https://t.me/Suijina" }],
  },
  {
    name: "Dracula Dev", role: "COO",
    note: "Keeps day-to-day operations and teams running smoothly.",
    github: "Dracula509",
    links: [{ type: "github", url: "https://github.com/Dracula509" }, { type: "telegram", url: "https://t.me/Dracula509" }],
  },
  {
    name: "JamesModz", role: "Promoter",
    note: "Promotes Xiven and grows its visibility and community.",
    github: "JamesModz",
    links: [{ type: "github", url: "https://github.com/JamesModz" }],
  },
];
