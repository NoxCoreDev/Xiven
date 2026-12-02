/** Single source of truth for contact details, links and legal identity. */
export const site = {
  name: "Xiven Co., Ltd",
  email: "corexiven@gmail.com",
  socials: {
    github: "https://github.com/Xivencore",
    youtube: "https://www.youtube.com/@Xivenco",
    whatsapp: "https://whatsapp.com/channel/0029VbEB5hu1t90d1ThEHB1J",
  },
  founded: "2026",
} as const;

/**
 * Legal identity shown on /legal. Only non-empty fields are displayed, so fill
 * these in as soon as the information is available (nothing is invented here).
 */
export const legalInfo = {
  legalName: "Xiven Co., Ltd",
  registeredOffice: "",
  registrationNumber: "",
  publicationDirector: "",
  hostName: "",
  hostAddress: "",
};
