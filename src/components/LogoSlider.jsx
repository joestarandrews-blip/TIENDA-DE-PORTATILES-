import { useEffect, useRef } from "react";

const marcas = [
  { nombre: "HP", detalle: "Pavilion · Victus · OmniBook" },
  { nombre: "Lenovo", detalle: "IdeaPad · LOQ · Legion" },
  { nombre: "ASUS", detalle: "VivoBook · TUF · ROG" },
  { nombre: "Acer", detalle: "Aspire · Nitro" },
  { nombre: "Dell", detalle: "Inspiron · G-Series" },
  { nombre: "MSI", detalle: "Thin · Cyborg · Vector" },
];

const modelosGamer = [
  "HP Victus",
  "Lenovo LOQ",
  "Lenovo Legion",
  "ASUS TUF Gaming",
  "Acer Nitro",
  "MSI Cyborg",
  "MSI Thin",
  "MSI Vector",
];

function Flecha({ direccion, onClick, etiqueta }) {
  const izquierda = direccion === "izquierda";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={etiqueta}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-neutral-700 bg-black/80 text-volt transition-colors hover:border-electric hover:bg-electric hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-volt"
    >
      <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d={izquierda ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

function ItemMarca({ nombre, detalle }) {
  return (
    <div className="group flex min-w-[220px] shrink-0 items-center gap-4 rounded-sm border border-neutral-800 bg-neutral-900/70 px-5 py-4 transition-colors hover:border-electric/60 hover:bg-neutral-900">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-electric/30 bg-black font-display text-lg font-bold text-volt">
        {nombre.slice(0, 2).toUpperCase()}
      </div>
      <div>
        <p className="font-display text-lg font-bold uppercase tracking-wide text-white group-hover:text-volt">{nombre}</p>
        <p className="text-xs text-neutral-400">{detalle}</p>
      </div>
    </div>
  );
}

function ItemGamer({ nombre }) {
  return (
    <div className="flex min-w-[190px] shrink-0 items-center gap-3 rounded-sm border border-neutral-800 bg-black/60 px-4 py-3 transition-colors hover:border-volt/60">
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-electric shadow-[0_0_8px_rgba(255,106,0,0.9)]" />
      <span className="font-display text-sm font-semibold uppercase tracking-wide text-neutral-200">{nombre}</span>
    </div>
  );
}

function FilaCarrusel({ items, renderItem, velocidad = 0.45, etiqueta }) {
  const contenedorRef = useRef(null);
  const pausaRef = useRef(false);
  const rafRef = useRef(0);
  const copia = [...items, ...items, ...items];

  useEffect(() => {
    const contenedor = contenedorRef.current;
    if (!contenedor) return undefined;

    const ajustarInicio = () => {
      const tercio = contenedor.scrollWidth / 3;
      if (contenedor.scrollLeft < tercio * 0.5 || contenedor.scrollLeft > tercio * 1.5) {
        contenedor.scrollLeft = tercio;
      }
    };

    contenedor.scrollLeft = contenedor.scrollWidth / 3;

    const animar = () => {
      if (!pausaRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        contenedor.scrollLeft += velocidad;
        const tercio = contenedor.scrollWidth / 3;
        if (contenedor.scrollLeft >= tercio * 2) contenedor.scrollLeft -= tercio;
      }
      rafRef.current = window.requestAnimationFrame(animar);
    };

    rafRef.current = window.requestAnimationFrame(animar);
    window.addEventListener("resize", ajustarInicio);
    return () => {
      window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", ajustarInicio);
    };
  }, [velocidad]);

  const mover = (direccion) => {
    const contenedor = contenedorRef.current;
    if (!contenedor) return;
    const tercio = contenedor.scrollWidth / 3;
    if (contenedor.scrollLeft <= 10) contenedor.scrollLeft += tercio;
    if (contenedor.scrollLeft >= tercio * 2 - 10) contenedor.scrollLeft -= tercio;
    contenedor.scrollBy({ left: direccion * 320, behavior: "smooth" });
  };

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <Flecha direccion="izquierda" onClick={() => mover(-1)} etiqueta={`Desplazar ${etiqueta} a la izquierda`} />
      <div
        ref={contenedorRef}
        className="flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onMouseEnter={() => { pausaRef.current = true; }}
        onMouseLeave={() => { pausaRef.current = false; }}
        onFocusCapture={() => { pausaRef.current = true; }}
        onBlurCapture={() => { pausaRef.current = false; }}
        onTouchStart={() => { pausaRef.current = true; }}
        onTouchEnd={() => { window.setTimeout(() => { pausaRef.current = false; }, 1800); }}
        aria-label={etiqueta}
      >
        <div className="flex w-max gap-4 px-1 py-1">
          {copia.map((item, index) => (
            <div key={index}>{renderItem(item, index)}</div>
          ))}
        </div>
      </div>
      <Flecha direccion="derecha" onClick={() => mover(1)} etiqueta={`Desplazar ${etiqueta} a la derecha`} />
    </div>
  );
}

export default function LogoSlider() {
  return (
    <section aria-labelledby="titulo-marcas" className="overflow-hidden border-t border-neutral-900 bg-black">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-7 w-1.5 -skew-x-12 bg-electric" />
          <h2 id="titulo-marcas" className="font-display text-2xl font-bold italic uppercase tracking-wide text-white sm:text-3xl">
            Marcas y líneas gamer
          </h2>
        </div>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-400">
          Trabajamos con las marcas más confiables en portátiles, incluyendo sus líneas gaming de alto rendimiento.
        </p>

        <div className="mt-8 space-y-4">
          <FilaCarrusel
            items={marcas}
            etiqueta="marcas de portátiles"
            velocidad={0.45}
            renderItem={(marca) => <ItemMarca {...marca} />}
          />
          <FilaCarrusel
            items={modelosGamer}
            etiqueta="modelos gamer"
            velocidad={0.55}
            renderItem={(modelo) => <ItemGamer nombre={modelo} />}
          />
        </div>

        <p className="mt-4 text-center text-xs text-neutral-500">
          Usa las flechas para mover el carrusel. Se desplaza automáticamente y se pausa al interactuar.
        </p>
      </div>
    </section>
  );
}
