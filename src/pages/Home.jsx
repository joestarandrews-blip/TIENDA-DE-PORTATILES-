import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
        <p className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
          Contenido temporal
        </p>
        <h1 className="mt-4 max-w-2xl text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
          Portátiles para estudiar, trabajar y jugar
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Esta es la página de inicio provisional. Muy pronto verás aquí los beneficios de la
          tienda, los equipos destacados y el botón directo a WhatsApp.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            to="/catalogo"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            Ver catálogo
          </Link>
          <Link
            to="/contacto"
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            Contactar
          </Link>
        </div>
      </div>
    </section>
  );
}
