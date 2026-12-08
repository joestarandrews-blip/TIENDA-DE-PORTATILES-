import { useEffect, useRef, useState } from "react";

export default function VisorImagen({ abierto, imagen, nombre, onCerrar }) {
  const botonCerrarRef = useRef(null);
  const [ampliada, setAmpliada] = useState(false);

  useEffect(() => {
    if (!abierto) {
      setAmpliada(false);
      return;
    }

    const elementoEnfocado = document.activeElement;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    botonCerrarRef.current?.focus();

    function manejarTecla(evento) {
      if (evento.key === "Escape") onCerrar();
    }

    document.addEventListener("keydown", manejarTecla);
    return () => {
      document.body.style.overflow = overflowAnterior;
      document.removeEventListener("keydown", manejarTecla);
      elementoEnfocado?.focus?.();
    };
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Imagen ampliada de ${nombre}`}
      className="fixed inset-0 z-50 overflow-auto bg-black/90 p-4 backdrop-blur-sm"
      onClick={onCerrar}
    >
      <button
        ref={botonCerrarRef}
        type="button"
        onClick={onCerrar}
        aria-label="Cerrar imagen ampliada"
        className="fixed right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-neutral-700 bg-black/80 text-white transition-colors hover:border-volt hover:text-volt focus:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <img
        src={imagen}
        alt={`Imagen ampliada de ${nombre}`}
        onClick={(evento) => {
          evento.stopPropagation();
          setAmpliada((valor) => !valor);
        }}
        className={
          ampliada
            ? "relative mx-auto block h-auto w-auto max-w-none cursor-zoom-out rounded-sm shadow-2xl"
            : "relative mx-auto block h-auto max-h-[92vh] w-auto max-w-[95vw] cursor-zoom-in rounded-sm shadow-2xl"
        }
      />

      <p className="pointer-events-none fixed bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-sm bg-black/80 px-3 py-1.5 text-center text-xs text-neutral-300">
        {ampliada ? "Haz clic en la imagen para ajustarla a la pantalla" : "Haz clic en la imagen para ampliarla aún más"}
      </p>
    </div>
  );
}
