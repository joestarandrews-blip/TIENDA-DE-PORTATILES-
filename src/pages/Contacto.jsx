import BotonWhatsAppGrande from "../components/BotonWhatsAppGrande.jsx";

const URL_MAPA = "https://maps.app.goo.gl/rzyZ1f1a834b1vaG6";
// Embed directo del lugar "Pc Experc's" (Sucre), derivado del enlace corto de Google Maps.
const URL_MAPA_EMBEBIDO =
  "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s-19.0338569,-65.2559493!6i16!3m1!1ses!5m1!1ses";

export default function Contacto() {
  return (
    <section className="bg-neutral-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-8 w-1.5 -skew-x-12 bg-volt" />
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-volt">
            Contacto
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-sm border border-neutral-800 bg-neutral-900/60 p-6 sm:p-8">
            <h1 className="font-display text-4xl font-bold italic uppercase leading-none tracking-wide text-white sm:text-5xl">
              PC <span className="text-electric">expercs</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-neutral-400">
              Portátiles, impresoras y periféricos en Sucre, Chuquisaca. Escríbenos o visítanos:
              con gusto te asesoramos para elegir el equipo que necesitas.
            </p>

            <BotonWhatsAppGrande />

            <a
              href={URL_MAPA}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-sm border border-volt/70 px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-volt transition-colors hover:bg-volt hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"
                />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Abrir en Google Maps
            </a>

            <div className="mt-6 border-t border-neutral-800 pt-5">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-volt">
                Horarios de atención
              </h2>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-neutral-400">Lunes a sábado</dt>
                  <dd className="font-semibold text-white">09:00 – 19:00</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-neutral-400">Domingo</dt>
                  <dd className="text-neutral-500">Cerrado</dd>
                </div>
              </dl>
            </div>
          </div>

          <div
            id="mapa"
            className="scroll-mt-24 overflow-hidden rounded-sm border border-neutral-800 bg-neutral-900/60"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-800 px-4 py-3 sm:px-5">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-volt">
                Ubicación
              </h2>
              <p className="text-xs text-neutral-500">Sucre, Chuquisaca</p>
            </div>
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
            <p className="border-t border-neutral-800 px-4 py-2.5 text-xs text-neutral-500 sm:px-5">
              Arrastra el mapa y usa la rueda o los botones para acercar y explorar la zona.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
