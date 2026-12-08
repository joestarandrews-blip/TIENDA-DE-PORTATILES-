import { useState } from "react";
import VisorImagen from "./VisorImagen.jsx";

function formatearPrecio(precio) {
  if (!precio) return "Consultar";
  return `US$ ${precio.toLocaleString("en-US")}`;
}

export default function ProductCard({ producto }) {
  const { nombre, categoria, precio, imagen } = producto;
  const [imagenAbierta, setImagenAbierta] = useState(false);
  const mensaje = `Hola, me interesa el producto "${nombre}". ¿Podrían darme más información?`;
  const urlWhatsApp = `https://wa.me/59163446087?text=${encodeURIComponent(mensaje)}`;

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-neutral-800 bg-neutral-900/60 transition-colors hover:border-electric/60">
        <div className="relative aspect-[7/5] overflow-hidden border-b border-neutral-800 bg-neutral-950">
          <button
            type="button"
            onClick={() => setImagenAbierta(true)}
            aria-label={`Ampliar imagen de ${nombre}`}
            className="block h-full w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-volt"
          >
            <img
              src={imagen}
              alt={`Imagen de ${nombre}`}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling?.classList.remove("hidden");
              }}
            />
            <div className="hidden absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_15%,rgba(255,106,0,0.2),transparent_65%)] text-neutral-600" aria-hidden="true">
              <svg className="h-14 w-14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="11" rx="1.5"/><path strokeLinecap="round" d="M2 19h20"/></svg>
            </div>
          </button>

          <span className="pointer-events-none absolute left-3 top-3 rounded-sm border border-electric/40 bg-black/75 px-2 py-0.5 font-display text-[11px] font-semibold uppercase tracking-wider text-electric backdrop-blur-sm">
            {categoria}
          </span>

          <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-700 bg-black/75 text-neutral-300 backdrop-blur-sm transition-colors group-hover:border-volt group-hover:text-volt">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="m20 20-3.5-3.5M11 8v6M8 11h6" />
            </svg>
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-base font-semibold uppercase leading-snug tracking-wide text-white">
            {nombre}
          </h3>

          <div className="mt-auto pt-4">
            <p className="font-display text-2xl font-bold text-volt">{formatearPrecio(precio)}</p>
            <a
              href={urlWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Consultar por WhatsApp sobre ${nombre}`}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-electric px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wide text-black transition-colors hover:bg-electric-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.41a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.21-8.23 8.21Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.11-.22-.17-.47-.29Z" />
              </svg>
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </article>

      <VisorImagen
        abierto={imagenAbierta}
        imagen={imagen}
        nombre={nombre}
        onCerrar={() => setImagenAbierta(false)}
      />
    </>
  );
}
