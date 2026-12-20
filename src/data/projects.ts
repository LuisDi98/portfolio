/**
 * Proyectos del portafolio.
 * Todo lo que dice aquí sale de cada repo, su descripción o su demo.
 * Los campos `role` y los textos de `caseStudy` son para que los completes con tu experiencia real.
 */
export type Project = {
  slug: string;
  title: string;
  /** Una línea: qué resuelve. */
  tagline: string;
  /** Qué hace, en dos o tres frases. */
  summary: string;
  /** Tu rol en el proyecto. Si está vacío no se muestra. */
  role?: string;
  stack: string[];
  /** owner/repo en GitHub, si se puede mostrar. */
  repo?: string;
  demo?: string;
  /** Texto corto que acompaña a la demo. */
  demoNote?: string;
  featured: boolean;
  year: string;
  /** Dos letras para la portada generada. */
  monogram: string;
  /**
   * Capturas reales del demo para la portada, guardadas en public/projects/<slug>/.
   * `desktop` es una captura larga (1200 px de ancho) que se recorre al pasar el mouse.
   */
  preview?: {
    desktop: { src: string; width: number; height: number };
    mobile?: { src: string; width: number; height: number };
    alt: string;
  };
  caseStudy?: {
    context: string;
    features: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "votometro-cr",
    title: "Votómetro CR 2026",
    tagline: "Descubre qué partido piensa como vos, sin leer 20 planes de gobierno.",
    summary:
      "Un quiz de 30 preguntas que compara tus opiniones con los planes de gobierno oficiales de 20 partidos de Costa Rica y muestra con cuál tenés más afinidad y por qué.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Recharts", "Framer Motion"],
    repo: "LuisDi98/ticometro_cr",
    demo: "https://ticometro-cr.vercel.app",
    featured: true,
    year: "2026",
    monogram: "VC",
    preview: {
      desktop: { src: "/projects/votometro-cr/desktop.webp", width: 1200, height: 1211 },
      mobile: { src: "/projects/votometro-cr/mobile.webp", width: 390, height: 770 },
      alt: "Página de inicio del Votómetro CR 2026: título, botón para empezar el quiz y los 20 partidos participantes.",
    },
    caseStudy: {
      context:
        "Los planes de gobierno son largos y difíciles de comparar. El Votómetro los resume en 30 preguntas sobre economía, seguridad, ambiente, salud y otros temas.",
      features: [
        "Quiz de unos 5 minutos con 30 preguntas.",
        "Resultados de afinidad con los 20 partidos, explicados por tema.",
        "Basado en los planes de gobierno oficiales.",
        "Aviso visible de que es informativo y no una recomendación de voto.",
      ],
    },
  },
  {
    slug: "configurador-vivienda",
    title: "Configurador de vivienda",
    tagline: "Personalizar una casa nueva, de los acabados al contrato, desde el navegador.",
    summary:
      "Plataforma para un proyecto residencial: el comprador elige su modelo de casa, personaliza acabados y equipamiento, y recibe su contrato en PDF. El acceso es con un PIN.",
    stack: ["Next.js", "TypeScript", "Chakra UI", "Prisma", "MySQL", "React Query", "Nodemailer"],
    demo: "https://lumen-residencial-forkodes-projects.vercel.app",
    demoNote: "La demo usa una marca ficticia, Lumen Residencial: el proyecto real es de un cliente.",
    featured: true,
    year: "2025",
    monogram: "CV",
    preview: {
      desktop: { src: "/projects/configurador-vivienda/desktop.webp", width: 1200, height: 1425 },
      mobile: { src: "/projects/configurador-vivienda/mobile.webp", width: 390, height: 770 },
      alt: "Página de inicio del configurador de vivienda Lumen Residencial: fachada del modelo dibujada como plano con medidas, cifras del proyecto y la lista de modelos.",
    },
    caseStudy: {
      context:
        "Cada comprador personaliza su casa antes de firmar. La plataforma lleva ese proceso a la web, del modelo al contrato.",
      features: [
        "Carrusel de modelos de casa con su ficha.",
        "Configurador de acabados de muebles, sobres, equipamiento y previstas eléctricas.",
        "Acceso con PIN de un solo uso, generado desde un panel interno.",
        "Contrato generado desde una plantilla, convertido a PDF y enviado por correo.",
      ],
    },
  },
  {
    slug: "arkxpense",
    title: "ArkXpense",
    tagline: "Gastos compartidos en grupo, transparentes y sin intermediarios.",
    summary:
      "MVP para manejar gastos de grupo sobre Starknet, pensado para que el registro de gastos sea transparente y confiable para todos.",
    stack: ["Next.js", "TypeScript", "Starknet", "Cairo", "Scaffold-Stark"],
    repo: "ArkXpense/ArkXpense-v1",
    featured: true,
    year: "2025",
    monogram: "AX",
    caseStudy: {
      context:
        "Los gastos compartidos generan dudas sobre quién pagó y cuánto se debe. ArkXpense usa Starknet para que ese registro sea transparente.",
      features: [
        "App web en Next.js con Scaffold-Stark.",
        "Contratos en Cairo sobre Starknet.",
        "API y landing en repos separados de la organización ArkXpense.",
      ],
    },
  },
  {
    slug: "supplytech",
    title: "SupplyTech",
    tagline: "Automatización de la cadena de suministro para una empresa de alimentos.",
    summary:
      "Aplicación de escritorio en Qt/QML con Python que automatiza procesos de la cadena de suministro de Puratos.",
    stack: ["Python", "Qt / QML"],
    repo: "LuisDi98/SupplyTech",
    featured: true,
    year: "2024",
    monogram: "ST",
    caseStudy: {
      context: "Automatización de procesos de cadena de suministro para Puratos.",
      features: ["App de escritorio con interfaz en QML.", "Lógica en Python."],
    },
  },
  {
    slug: "vinculo-sano",
    title: "Vínculo Sano",
    tagline: "Una página web para apoyar a psicólogos terapeutas de parejas.",
    summary: "Sitio web de ForKode para terapeutas de pareja.",
    stack: ["Web"],
    repo: "Forkode-team/vinculo_sano",
    featured: false,
    year: "2026",
    monogram: "VS",
  },
  {
    slug: "diabetes-care",
    title: "Diabetes Care",
    tagline: "Panel de monitoreo de diabetes tipo 1 con análisis de reportes AGP.",
    summary: "Panel web para monitorear diabetes tipo 1: analiza reportes AGP de un monitor continuo de glucosa e incluye una calculadora del factor de corrección de insulina.",
    stack: ["HTML", "JavaScript"],
    repo: "Forkode-team/diabetes_care",
    demo: "https://forkode-team.github.io/diabetes_care/",
    featured: false,
    year: "2026",
    monogram: "DC",
    preview: {
      desktop: { src: "/projects/diabetes-care/desktop.webp", width: 1200, height: 756 },
      mobile: { src: "/projects/diabetes-care/mobile.webp", width: 390, height: 770 },
      alt: "Pantalla de carga del panel de Diabetes Care, donde se sube el reporte AGP en PDF.",
    },
  },
  {
    slug: "staking-dapp",
    title: "Staking DApp",
    tagline: "Interfaz web para hacer staking de un token ERC-20.",
    summary: "DApp de staking en TypeScript, con su contrato ERC-20 en Solidity.",
    stack: ["TypeScript", "Solidity"],
    repo: "LuisDi98/Staking_DApp",
    featured: false,
    year: "2024",
    monogram: "SD",
  },
  {
    slug: "forkode-landing",
    title: "Landing de ForKode",
    tagline: "La primera página del estudio.",
    summary: "Landing de ForKode hecha con Nuxt y Vue.",
    stack: ["Nuxt", "Vue", "Chart.js"],
    repo: "Forkode-team/forkode-team.github.io",
    demo: "https://forkode-team.github.io",
    featured: false,
    year: "2025",
    monogram: "FK",
    preview: {
      desktop: { src: "/projects/forkode-landing/desktop.webp", width: 1200, height: 1418 },
      mobile: { src: "/projects/forkode-landing/mobile.webp", width: 390, height: 770 },
      alt: "Landing de ForKode con el titular sobre talento universitario y las secciones de identidad y valores.",
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const allStacks = Array.from(new Set(projects.flatMap((p) => p.stack))).sort((a, b) =>
  a.localeCompare(b, "es"),
);
