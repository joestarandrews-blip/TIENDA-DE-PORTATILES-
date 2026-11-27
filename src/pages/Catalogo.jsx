export default function Catalogo() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Catálogo</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          Contenido temporal. Aquí se mostrarán los portátiles filtrables por categoría (Celeron,
          Core i3, Core i5, Core i7, Ultra y Gamer), junto con impresoras y periféricos.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {["Celeron", "Core i3", "Core i5", "Core i7", "Ultra", "Gamer"].map((categoria) => (
            <article
              key={categoria}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-slate-900">{categoria}</h2>
              <p className="mt-2 text-sm text-slate-600">
                Productos de la categoría {categoria} disponibles próximamente.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
