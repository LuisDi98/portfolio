/** Etiqueta de sección con la forma "</>" del logotipo (principio 2). */
export function SectionLabel({ children }: { children: string }) {
  return (
    <p className="font-mono text-sm text-link" aria-hidden="true" data-reveal data-scramble>
      &lt;{children} /&gt;
    </p>
  );
}
