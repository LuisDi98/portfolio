export const site = {
  name: "ForKode",
  slogan: "Innovación fresca, resultados profesionales",
  /** Título para buscadores: lo que hace el estudio y dónde. */
  seoTitle: "ForKode · Desarrollo web y diseño UI/UX en Costa Rica",
  seoDescription:
    "Estudio fullstack de Costa Rica con foco en UI/UX. Diseñamos y desarrollamos sitios, dashboards y aplicaciones web con Next.js, de la interfaz a la base de datos.",
  description:
    "ForKode es un estudio fullstack con foco en UI/UX: diseñamos interfaces claras y las llevamos a producción.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://forkode.vercel.app",
  founder: {
    name: "Luis Diego Mora",
    role: "Fundador e ingeniero fullstack",
    github: "https://github.com/LuisDi98",
  },
  links: {
    githubOrg: "https://github.com/Forkode-team",
    githubPersonal: "https://github.com/LuisDi98",
    /** Completar: correo de contacto público. Vacío = no se muestra. */
    email: "forkodecr@gmail.com",
    /** Completar: URL de LinkedIn. Vacío = no se muestra. */
    linkedin: "https://www.linkedin.com/in/luisdi98",
  },
  stack: {
    Frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vue", "Chakra UI"],
    Backend: ["Node.js", "Prisma", "MySQL", "MongoDB", "Python", "Go"],
    "Web3": ["Starknet", "Cairo", "Solidity", "Hardhat"],
    "Infra y datos": ["Vercel", "Snowflake", "Git"],
  } as Record<string, string[]>,
};
