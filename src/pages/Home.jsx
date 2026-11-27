import { Link } from "react-router-dom";
import TarjetaBeneficio from "../components/TarjetaBeneficio.jsx";
import TarjetaCategoria from "../components/TarjetaCategoria.jsx";
import LogoSlider from "../components/LogoSlider.jsx";

const URL_WHATSAPP = "https://wa.me/59163446087";
const URL_MAPA = "https://maps.app.goo.gl/rzyZ1f1a834b1vaG6";
const URL_MAPA_EMBEBIDO =
  "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s-19.0338569,-65.2559493!6i16!3m1!1ses!5m1!1ses";

const beneficios = [
  {
    titulo: "Garantía",
    descripcion:
      "Todos nuestros equipos incluyen garantía y respaldo técnico local para que compres con tranquilidad.",
    icono: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3 4.5 6v6c0 4.5 3.2 7.9 7.5 9 4.3-1.1 7.5-4.5 7.5-9V6L12 3Z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    titulo: "Asesoría personalizada",
    descripcion:
      "Te ayudamos a elegir el portátil ideal según tu presupuesto y el uso que le vas a dar.",
    icono: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 12a8.5 8.5 0 0 1-8.5 8.5H4l1.6-3.2A8.5 8.5 0 1 1 21 12Z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 11.5h7m-7 3.5h4" />
      </svg>
    ),
  },
  {
    titulo: "Equipos para cada necesidad",
    descripcion:
      "Desde estudio y oficina hasta diseño, programación y gaming: tenemos el equipo que buscas.",
    icono: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="12" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 19h20" />
      </svg>
    ),
  },
];

const categorias = [
  {
    nombre: "Celeron",
    descripcion: "Equipos económicos para tareas básicas, estudio y oficina.",
  },
  {
    nombre: "Core i3",
    descripcion: "Rendimiento equilibrado para el trabajo y el día a día.",
  },
  {
    nombre: "Core i5",
    descripcion: "Potencia para multitarea, productividad y estudio exigente.",
  },
  {
    nombre: "Core i7",
    descripcion: "Alto rendimiento para diseño, edición y desarrollo.",
  },
  {
    nombre: "Ultra",
    descripcion: "Portátiles ultraligeros con batería de larga duración.",
  },
  {
    nombre: "Gamer",
    descripcion: "Gráficos dedicados y alto rendimiento para jugar sin límites.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-black">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(255,106,0,0.28),transparent_50%),radial-gradient(circle_at_90%_100%,rgba(255,230,0,0.12),transparent_45%)]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="text-center lg:text-left">
            <p className="inline-block rounded-sm border border-electric/50 bg-electric/10 px-3 py-1 font-display text-xs font-semibold uppercase tracking-[0.2em] text-electric">
              Sucre · Chuquisaca
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold italic uppercase leading-none tracking-wide text-volt drop-shadow-[0_0_22px_rgba(255,230,0,0.35)] sm:text-6xl lg:text-7xl">
              PC <span className="text-electric">expercs</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg lg:mx-0">
              Venta de portátiles, impresoras y periféricos con asesoría personalizada. Encuentra
              el equipo perfecto para estudiar, trabajar o jugar.
            </p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center lg:justify-start">
              <Link
                to="/catalogo"
                className="rounded-sm bg-electric px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-black transition-colors hover:bg-electric-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Ver catálogo
              </Link>
              <a
                href={URL_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-volt/70 px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-volt transition-colors hover:bg-volt hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.41a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.21-8.23 8.21Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.11-.22-.17-.47-.29Z" />
                </svg>
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>

          <div className="relative order-first mx-auto w-52 sm:w-64 lg:order-none lg:w-full lg:max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 bg-[radial-gradient(circle,rgba(255,106,0,0.35),transparent_65%)] blur-2xl"
            />
            <div className="rounded-sm border border-electric/40 bg-black p-2 shadow-[0_0_30px_rgba(255,106,0,0.25)]">
              <img
                src="/logo-mark.jpg"
                alt="Logo de PC expercs: portátil rodeado de tarjetas de colores"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="titulo-beneficios" className="border-t border-neutral-900 bg-neutral-950">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-7 w-1.5 -skew-x-12 bg-electric" />
            <h2
              id="titulo-beneficios"
              className="font-display text-2xl font-bold italic uppercase tracking-wide text-white sm:text-3xl"
            >
              ¿Por qué comprar en PC expercs?
            </h2>
          </div>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-400">
            Más que una tienda: un equipo que te acompaña antes, durante y después de tu compra.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {beneficios.map((beneficio) => (
              <TarjetaBeneficio key={beneficio.titulo} {...beneficio} />
            ))}
          </div>
        </div>
      </section>

      <LogoSlider />

      <section aria-labelledby="titulo-categorias" className="border-t border-neutral-900 bg-neutral-950">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-7 w-1.5 -skew-x-12 bg-volt" />
            <h2
              id="titulo-categorias"
              className="font-display text-2xl font-bold italic uppercase tracking-wide text-white sm:text-3xl"
            >
              Categorías
            </h2>
          </div>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-400">
            Explora nuestros portátiles por tipo de procesador y encuentra el que mejor se adapta a
            ti.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categorias.map((categoria) => (
              <TarjetaCategoria key={categoria.nombre} {...categoria} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="titulo-ubicacion" className="border-t border-neutral-900 bg-black">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-7 w-1.5 -skew-x-12 bg-electric" />
                <h2
                  id="titulo-ubicacion"
                  className="font-display text-2xl font-bold italic uppercase tracking-wide text-white sm:text-3xl"
                >
                  Visítanos en Sucre
                </h2>
              </div>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-neutral-400">
                Estamos en Sucre, Chuquisaca. Puedes ver nuestra ubicación directamente en el mapa
                o abrir Google Maps para obtener la ruta.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={URL_MAPA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-electric px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-black transition-colors hover:bg-electric-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Abrir en Google Maps
                </a>
                <Link
                  to="/contacto"
                  className="inline-flex items-center justify-center rounded-sm border border-volt/70 px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-volt transition-colors hover:bg-volt hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Ver contacto
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-sm border border-neutral-800 bg-neutral-900/60">
              <div className="aspect-[4/3] w-full sm:aspect-video">
                <iframe
                  src={URL_MAPA_EMBEBIDO}
                  title="Mapa interactivo de la ubicación de PC expercs en Sucre, Chuquisaca"
                  className="h-full w-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
