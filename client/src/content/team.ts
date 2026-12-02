export type Member = { name: string; role: string; note: string; github: string; website: string | null };

export const members: Member[] = [
  { name: "Noxcoredev", role: "CEO · Founder", note: "Leads Xiven's vision, strategy and culture. Self-taught builder focused on automation, DevOps and web applications.", github: "NoxCoreDev", website: "https://Noxcoredev.xyz" },
  { name: "RenTech", role: "Co-founder", note: "Supports community direction, operations and the relationships that help Xiven grow across borders.", github: "Rentech1209", website: "https://renichi.vercel.app" },
  { name: "JAMESMODZ pydev", role: "CTO", note: "Owns the technical direction, infrastructure and engineering standards behind Xiven's projects.", github: "jamesdevoff", website: null },
  { name: "BlessDev Primeee", role: "CPO", note: "Shapes product vision and user experience, bringing a builder mindset across software and AI.", github: "BlessPrimeNexus", website: null },
];
