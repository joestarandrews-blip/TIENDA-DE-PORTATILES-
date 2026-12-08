import { useEffect, useRef } from "react";
import { lineasGamer, marcas } from "../data/logos.js";

const VELOCIDAD_MARCAS = 0.55;
const VELOCIDAD_GAMER = 0.7;
const DURACION_PASO = 420;
const DURACION_PAUSA = 2500;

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

function TarjetaLogo({ nombre, archivo }) {
  return (
    <div className="flex h-20 w-[132px] shrink-0 items-center justify-center rounded-sm border border-neutral-800 bg-neutral-900/70 px-3 py-3 transition-colors hover:border-electric/60 hover:bg-neutral-900 sm:h-24 sm:w-[168px]">
      <img
        src={`/logos-de-marcas/${archivo}`}
        alt={`Logo de ${nombre}`}
        decoding="async"
        draggable={false}
        className="h-full w-full object-contain"
      />
    </div>
  );
}

function Carrusel({ items, etiqueta, velocidad }) {
  const pistaRef = useRef(null);
  const offsetRef = useRef(0);
  const vueltaRef = useRef(0);
  const pausaHastaRef = useRef(0);
  const pasoManualRef = useRef(null);
  const arrastreRef = useRef(null);
  const rafRef = useRef(0);
  const copia = [...items, ...items, ...items];

  useEffect(() => {
    const pista = pistaRef.current;
    if (!pista) return undefined;

    const normalizar = () => {
      const vuelta = vueltaRef.current;
      if (vuelta > 0) offsetRef.current = ((offsetRef.current % vuelta) + vuelta) % vuelta;
    };

    const medir = () => {
      const primero = pista.children[0];
      const inicioSegundaCopia = pista.children[items.length];
      if (!primero || !inicioSegundaCopia) return;
      const ancho = inicioSegundaCopia.getBoundingClientRect().left - primero.getBoundingClientRect().left;
      if (ancho > 0) vueltaRef.current = ancho;
      normalizar();
    };

    const animar = (ahora) => {
      const paso = pasoManualRef.current;
      if (paso) {
        const avance = Math.min(1, (ahora - paso.inicio) / DURACION_PASO);
        const suavizado = 1 - Math.pow(1 - avance, 3);
        offsetRef.current = paso.desde + (paso.hasta - paso.desde) * suavizado;
        if (avance === 1) pasoManualRef.current = null;
      } else if (!arrastreRef.current && ahora >= pausaHastaRef.current) {
        offsetRef.current += velocidad;
      }

      normalizar();
      pista.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      rafRef.current = window.requestAnimationFrame(animar);
    };

    medir();
    pista.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
    rafRef.current = window.requestAnimationFrame(animar);

    const observador = new ResizeObserver(medir);
    observador.observe(pista);

    return () => {
      window.cancelAnimationFrame(rafRef.current);
      observador.disconnect();
    };
  }, [items.length, velocidad]);

  const mover = (direccion) => {
    const pista = pistaRef.current;
    if (!pista) return;
    const primero = pista.children[0];
    const segundo = pista.children[1];
    const paso =
      primero && segundo
        ? segundo.getBoundingClientRect().left - primero.getBoundingClientRect().left
        : 150;
    const ahora = performance.now();
    pasoManualRef.current = {
      desde: offsetRef.current,
      hasta: offsetRef.current + direccion * paso,
      inicio: ahora,
    };
    pausaHastaRef.current = ahora + DURACION_PASO + DURACION_PAUSA;
  };

  const iniciarArrastre = (evento) => {
    if (evento.pointerType === "mouse" && evento.button !== 0) return;
    pasoManualRef.current = null;
    arrastreRef.current = { x: evento.clientX, offset: offsetRef.current, id: evento.pointerId };
    evento.currentTarget.setPointerCapture(evento.pointerId);
  };

  const arrastrar = (evento) => {
    const arrastre = arrastreRef.current;
    if (!arrastre || arrastre.id !== evento.pointerId) return;
    offsetRef.current = arrastre.offset - (evento.clientX - arrastre.x);
  };

  const soltar = (evento) => {
    const arrastre = arrastreRef.current;
    if (!arrastre || arrastre.id !== evento.pointerId) return;
    arrastreRef.current = null;
    pausaHastaRef.current = performance.now() + DURACION_PAUSA;
    if (evento.currentTarget.hasPointerCapture(evento.pointerId)) {
      evento.currentTarget.releasePointerCapture(evento.pointerId);
    }
  };

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <Flecha direccion="izquierda" onClick={() => mover(-1)} etiqueta={`Desplazar ${etiqueta} a la izquierda`} />
      <div
        role="group"
        aria-label={`Carrusel de ${etiqueta}`}
        className="relative flex-1 cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
        onPointerDown={iniciarArrastre}
        onPointerMove={arrastrar}
        onPointerUp={soltar}
        onPointerCancel={soltar}
      >
        <div ref={pistaRef} className="flex w-max gap-3 will-change-transform sm:gap-4">
          {copia.map((item, indice) => (
            <div
              key={`${item.nombre}-${indice}`}
              aria-hidden={indice >= items.length ? "true" : undefined}
            >
              <TarjetaLogo {...item} />
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black to-transparent sm:w-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-black to-transparent sm:w-10"
        />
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
          <Carrusel items={marcas} etiqueta="marcas de portátiles" velocidad={VELOCIDAD_MARCAS} />
          <Carrusel items={lineasGamer} etiqueta="líneas gamer" velocidad={VELOCIDAD_GAMER} />
        </div>

        <p className="mt-4 text-center text-xs text-neutral-500">
          Se desplaza automáticamente. Usa las flechas o desliza para moverlo: al soltar, vuelve a girar solo.
        </p>
      </div>
    </section>
  );
}
