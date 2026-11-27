export default function Contacto() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Contacto</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          Contenido temporal. Aquí estarán el botón de WhatsApp, el mapa con la ubicación de la
          tienda y los horarios de atención.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Atención al cliente</h2>
            <p className="mt-2 text-sm text-slate-600">
              Lun a Sáb: 09:00 – 19:00 · La Paz, Bolivia
            </p>
            <a
              href="https://wa.me/59170000000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              Escribir por WhatsApp
            </a>
          </article>
          <article className="flex min-h-48 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            Espacio reservado para el mapa embebido de la ubicación.
          </article>
        </div>
      </div>
    </section>
  );
}
