import { Link } from "react-router-dom";

export default function TarjetaCategoria({ nombre, descripcion }) {
  return (
    <Link
      to={`/catalogo?categoria=${encodeURIComponent(nombre)}`}
      className="group flex h-full flex-col justify-between rounded-sm border border-neutral-800 bg-neutral-900/60 p-6 transition-colors hover:border-volt/70 hover:bg-neutral-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-black"
    >
      <div>
        <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-white group-hover:text-volt">
          {nombre}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-400">{descripcion}</p>
      </div>
      <span
        aria-hidden="true"
        className="mt-4 inline-flex items-center gap-1 font-display text-sm font-semibold uppercase tracking-wide text-electric"
      >
        Ver equipos
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}
