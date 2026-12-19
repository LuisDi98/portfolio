import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-5 pt-28 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/isotipo-cyan.svg" alt="" className="w-24 opacity-80" />
      <p className="mt-6 font-mono text-sm text-link">&lt;404 /&gt;</p>
      <h1 className="mt-2 text-3xl font-bold">Esta página no existe</h1>
      <p className="mt-3 text-fg-muted">Puede que el enlace esté viejo. Los proyectos siguen en su lugar.</p>
      <Link href="/projects" className="mt-8 rounded-md bg-brand px-5 py-3 font-semibold text-white">
        Ver proyectos
      </Link>
    </section>
  );
}
