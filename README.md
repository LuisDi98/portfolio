# ForKode · Portafolio

Portafolio de ForKode, estudio fullstack con foco en UI/UX. Next.js (App Router) + Tailwind CSS, desplegado en Vercel.

## Correr en local

```bash
npm install
npm run dev
```

## Dónde se edita cada cosa

- `src/data/projects.ts`: proyectos, demos, repos y casos de estudio.
- `src/data/site.ts`: textos de marca, enlaces, correo, LinkedIn y stack.
- `src/app/globals.css`: paleta del Brand Kit ForKode y tokens de diseño.
- `public/brand/`: logos e isotipos del Brand Kit.

## Datos de GitHub

Las tarjetas leen estrellas y último push desde la API de GitHub al compilar y se revalidan cada 24 horas.
Con `GITHUB_TOKEN` (solo lectura) en las variables de entorno de Vercel se evita el límite de 60 consultas por hora.
