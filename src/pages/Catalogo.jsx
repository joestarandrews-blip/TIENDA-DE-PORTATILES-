import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import productos from "../data/productos.js";

const ordenCategorias = [
  "Celeron",
  "Athlon",
  "Core i3",
  "Core i5",
  "Core i7",
  "Ultra",
  "Ryzen 3",
  "Ryzen 5",
  "Ryzen 7",
  "Ryzen 9",
  "Snapdragon",
  "Gamer",
];

const categoriasDetectadas = [...new Set(productos.map((producto) => producto.categoria))];
const categoriasOrdenadas = [
  ...ordenCategorias.filter((categoria) => categoriasDetectadas.includes(categoria)),
  ...categoriasDetectadas.filter((categoria) => !ordenCategorias.includes(categoria)).sort(),
];
const categorias = ["Todos", ...categoriasOrdenadas];

function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function clasesFiltro(activo) {
  const base =
    "rounded-sm px-4 py-2 font-display text-sm font-semibold uppercase tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-black";
  return activo
    ? `${base} bg-electric text-black`
    : `${base} border border-neutral-700 bg-transparent text-neutral-300 hover:border-volt hover:text-volt`;
}

export default function Catalogo() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [busqueda, setBusqueda] = useState("");

  const categoriaUrl = searchParams.get("categoria");
  const categoriaActiva = categorias.includes(categoriaUrl) ? categoriaUrl : "Todos";

  function seleccionarCategoria(categoria) {
    if (categoria === "Todos") {
      setSearchParams({});
    } else {
      setSearchParams({ categoria });
    }
  }

  function limpiarFiltros() {
    setBusqueda("");
    setSearchParams({});
  }

  const textoBuscado = normalizar(busqueda);
  const productosFiltrados = productos.filter((producto) => {
    const coincideCategoria =
      categoriaActiva === "Todos" || producto.categoria === categoriaActiva;
    const coincideNombre = normalizar(producto.nombre).includes(textoBuscado);
    return coincideCategoria && coincideNombre;
  });

  return (
    <section className="bg-neutral-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-8 w-1.5 -skew-x-12 bg-electric" />
          <h1 className="font-display text-3xl font-bold italic uppercase tracking-wide text-white sm:text-4xl">
            Catálogo
          </h1>
        </div>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-400">
          Portátiles, impresoras y periféricos disponibles en PC expercs. Filtra por categoría o
          busca por nombre y consúltanos directamente por WhatsApp.
        </p>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <nav aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
            {categorias.map((categoria) => (
              <button
                key={categoria}
                type="button"
                onClick={() => seleccionarCategoria(categoria)}
                aria-pressed={categoriaActiva === categoria}
                className={clasesFiltro(categoriaActiva === categoria)}
              >
                {categoria}
              </button>
            ))}
          </nav>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="buscar-producto" className="sr-only">
              Buscar producto por nombre
            </label>
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="buscar-producto"
              type="search"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
              placeholder="Buscar por nombre..."
              className="w-full rounded-sm border border-neutral-700 bg-neutral-900 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-neutral-500 focus:border-volt focus:outline-none focus:ring-2 focus:ring-volt/40"
            />
          </div>
        </div>

        <p role="status" aria-live="polite" className="mt-6 text-sm text-neutral-400">
          Mostrando {productosFiltrados.length} de {productos.length} productos
          {categoriaActiva !== "Todos" && (
            <>
              {" "}
              en <span className="font-semibold text-volt">{categoriaActiva}</span>
            </>
          )}
        </p>

        {productosFiltrados.length === 0 ? (
          <div className="mt-6 rounded-sm border border-dashed border-neutral-700 bg-neutral-900/40 px-6 py-12 text-center">
            <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
              Sin resultados
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-neutral-400">
              No encontramos productos que coincidan con tu búsqueda. Prueba con otro nombre o
              cambia de categoría.
            </p>
            <button
              type="button"
              onClick={limpiarFiltros}
              className="mt-5 rounded-sm border border-volt/70 px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wide text-volt transition-colors hover:bg-volt hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Ver todos los productos
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {productosFiltrados.map((producto) => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
