import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { CommandPalette } from "@/components/command-palette";
import { Motion } from "@/components/motion";
import { site } from "@/data/site";
import { JsonLd, organizationLd } from "@/components/json-ld";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-plex-sans",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seoTitle, template: `%s · ${site.name}` },
  description: site.seoDescription,
  applicationName: site.name,
  authors: [{ name: site.founder.name, url: site.links.linkedin || site.founder.github }],
  creator: site.founder.name,
  keywords: [
    "desarrollo web Costa Rica",
    "diseño UI/UX Costa Rica",
    "desarrollador fullstack",
    "Next.js",
    "React",
    "TypeScript",
    "dashboards a la medida",
    "ForKode",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: site.seoTitle,
    description: site.seoDescription,
    url: "/",
    siteName: site.name,
    type: "website",
    locale: "es_CR",
  },
  twitter: { card: "summary_large_image", title: site.seoTitle, description: site.seoDescription },
  robots: { index: true, follow: true },
  verification: { google: "zsS3Hv-6Pmsw-08OMMRIHkpuEsm1avwNsdcvd7iEkjI" },
};

export const viewport: Viewport = {
  themeColor: "#0e1d29",
};

// Aplica el tema guardado antes de pintar, para que no parpadee.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

// Activa las animaciones antes de pintar, salvo con movimiento reducido. Si el JavaScript del sitio
// no llega a cargar en 2,5 s, quita la clase para que nada quede oculto.
const motionScript = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement;d.classList.add("motion");setTimeout(function(){if(!window.__fkMotion)d.classList.remove("motion")},2500)}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${plexSans.variable} ${inter.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + motionScript }} />
      </head>
      <body className="min-h-screen bg-bg text-fg">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-navy"
        >
          Saltar al contenido
        </a>
        <Nav />
        <JsonLd data={organizationLd()} />
        <main id="contenido">{children}</main>
        <Footer />
        <CommandPalette />
        <Motion />
      </body>
    </html>
  );
}
