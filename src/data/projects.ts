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
  /** Destacado en la portada. Ver la regla en el plan de ranking. */
  featured: boolean;
  /** Puesto en el ranking: 1 es el más importante. Ordena todas las listas. */
  rank: number;
  /** Oculto en todo el sitio, por ejemplo si el repo todavía no tiene código. */
  hidden?: boolean;
  /** Cuando no hay demo: "pending" muestra "Demo en camino" en vez de "Sin demo pública". */
  demoStatus?: "pending";
  /** Otros repos del mismo proyecto, por ejemplo la versión web de una app de escritorio. */
  extraRepos?: { label: string; repo: string }[];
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

const allProjects: Project[] = [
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
    rank: 2,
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
    rank: 4,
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
    featured: false,
    rank: 6,
    demoStatus: "pending",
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
      "Automatiza procesos de la cadena de suministro de una empresa de alimentos. Empezó como app de escritorio en Qt/QML con Python y tiene una segunda versión en Next.js con Tauri, con mapas de rutas, tablas y exportación a Excel y PDF.",
    stack: ["Next.js", "TypeScript", "Redux", "Leaflet", "anime.js", "Python", "Qt / QML", "Tauri"],
    repo: "LuisDi98/autosupplytech",
    demo: "https://autosupplytech.vercel.app",
    demoNote: "La demo usa datos ficticios: el proyecto real es de un cliente y, por exclusividad, solo puedo mostrar esta versión de demostración.",
    featured: true,
    rank: 1,
    year: "2024",
    monogram: "ST",
    preview: {
      desktop: { src: "/projects/supplytech/desktop.webp", width: 1200, height: 760 },
      mobile: { src: "/projects/supplytech/mobile.webp", width: 390, height: 770 },
      alt: "Demo AutoSupplyTech: mapa oscuro con la ruta San José Centro a medio recorrido, paradas entregadas con check y el panel con hora, avance y lista de paradas.",
    },
    caseStudy: {
      context: "Automatización de procesos de cadena de suministro para un cliente real. Por exclusividad, el código y los datos del cliente no son públicos; la demo AutoSupplyTech usa una distribuidora ficticia.",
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
    rank: 11,
    hidden: true,
    year: "2026",
    monogram: "VS",
  },
  {
    slug: "diabetes-care",
    title: "Diabetes Care",
    tagline: "Panel de monitoreo de diabetes tipo 1 que se entiende de un vistazo.",
    summary: "Panel para monitorear diabetes tipo 1: tiempo en rango, perfil AGP, mapa de 30 días, patrones y un recorrido animado por cada día. También lee el reporte AGP en PDF del sensor sin enviarlo a ningún servidor.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "anime.js", "PDF.js"],
    repo: "LuisDi98/diabetes_care",
    demo: "https://diabetescare-forkode.vercel.app",
    demoNote: "Demo con 30 días de un paciente ficticio.",
    extraRepos: [{ label: "Versión original en HTML", repo: "Forkode-team/diabetes_care" }],
    featured: true,
    rank: 3,
    year: "2026",
    monogram: "DC",
    preview: {
      desktop: { src: "/projects/diabetes-care/desktop.webp", width: 1200, height: 760 },
      mobile: { src: "/projects/diabetes-care/mobile.webp", width: 390, height: 770 },
      alt: "Panel de Diabetes Care con el tiempo en rango de 30 días y el recorrido de un día de glucosa.",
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
    rank: 9,
    demoStatus: "pending",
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
    rank: 10,
    year: "2025",
    monogram: "FK",
    preview: {
      desktop: { src: "/projects/forkode-landing/desktop.webp", width: 1200, height: 1418 },
      mobile: { src: "/projects/forkode-landing/mobile.webp", width: 390, height: 770 },
      alt: "Landing de ForKode con el titular sobre talento universitario y las secciones de identidad y valores.",
    },
  },
  {
    slug: "uschedule",
    title: "USchedule",
    tagline: "Armar los horarios de un semestre y ver los choques antes de publicarlos.",
    summary:
      "Aplicación web para planificar horarios de cursos por semestre: se cargan los datos desde Excel, se registran las preferencias de los profesores y la app muestra los conflictos de horario.",
    stack: ["Next.js", "TypeScript", "Material UI", "SQL Server", "Azure"],
    repo: "LuisDi98/Next_USchedule",
    demoStatus: "pending",
    featured: false,
    rank: 5,
    year: "2023",
    monogram: "US",
  },
  {
    slug: "scaret",
    title: "SCARET",
    tagline: "Control automático de ventiladores con Raspberry Pi y un panel de datos.",
    summary:
      "Trabajo final de graduación: lee sensores de temperatura y humedad, ajusta los ventiladores con un control PID, guarda el historial y lo muestra en un panel, con avisos por correo.",
    stack: ["Python", "Dash", "Raspberry Pi", "Control PID"],
    repo: "LuisDi98/TFG_SCARET",
    demoStatus: "pending",
    featured: false,
    rank: 7,
    year: "2025",
    monogram: "SC",
  },
  {
    slug: "cinepolis",
    title: "Cinépolis",
    tagline: "API para un cine: cartelera, comida, usuarios y compras con factura.",
    summary:
      "Backend en Express con TypeScript para la venta de un cine: películas, comida, usuarios con sesión y JWT, y compras que generan una factura en PDF y la envían por correo.",
    stack: ["TypeScript", "Express", "MongoDB", "PostgreSQL", "JWT"],
    repo: "LuisDi98/heroku-cinepolis",
    featured: false,
    rank: 8,
    year: "2022",
    monogram: "CI",
  },
];

/** Proyectos visibles, ordenados por ranking. */
export const projects: Project[] = allProjects.filter((p) => !p.hidden).sort((a, b) => a.rank - b.rank);

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const allStacks = Array.from(new Set(projects.flatMap((p) => p.stack))).sort((a, b) =>
  a.localeCompare(b, "es"),
);
