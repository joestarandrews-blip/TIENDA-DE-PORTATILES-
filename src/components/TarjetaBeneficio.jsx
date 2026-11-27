export default function TarjetaBeneficio({ titulo, descripcion, icono }) {
  return (
    <article className="rounded-sm border border-neutral-800 bg-neutral-900/60 p-6 transition-colors hover:border-electric/60">
      <span
        aria-hidden="true"
        className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-electric/10 text-electric ring-1 ring-electric/30"
      >
        {icono}
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide text-white">
        {titulo}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-neutral-400">{descripcion}</p>
    </article>
  );
}
