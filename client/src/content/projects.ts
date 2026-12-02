export type Project = {
  name: string;
  status: "live" | "building" | "open-source";
  description: { fr: string; en: string };
  tags: string[];
  url?: string;
  repo?: string;
};

/**
 * Add Xiven's real projects here and they appear on /projects automatically.
 * Example:
 * {
 *   name: "Xiven Portal",
 *   status: "live",
 *   description: { fr: "Le site officiel de Xiven.", en: "Xiven's official website." },
 *   tags: ["React", "tRPC"],
 *   url: "https://…",
 *   repo: "https://github.com/Xivencore/…",
 * }
 */
export const projects: Project[] = [];
