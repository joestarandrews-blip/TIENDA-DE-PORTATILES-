import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const enlaces = [
  { to: "/", texto: "Inicio" },
  { to: "/catalogo", texto: "Catálogo" },
  { to: "/contacto", texto: "Contacto" },
];

function clasesEnlace({ isActive }) {
  const base =
    "block rounded-sm px-3 py-2 font-display text-base font-semibold uppercase tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-volt md:text-sm";
  return isActive
    ? `${base} bg-electric text-black`
    : `${base} text-neutral-300 hover:text-volt`;
}

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-electric/40 bg-black">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6"
      >
        <Link
          to="/"
          onClick={() => setMenuAbierto(false)}
          className="flex items-center gap-2 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-volt"
        >
          <img
            src="/logo-mark.jpg"
            alt="Logo de PC expercs: portátil rodeado de tarjetas de colores"
            className="h-11 w-auto"
          />
          <span className="font-display text-lg font-bold italic uppercase tracking-wider text-volt">
            PC expercs
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {enlaces.map((enlace) => (
            <li key={enlace.to}>
              <NavLink to={enlace.to} end={enlace.to === "/"} className={clasesEnlace}>
                {enlace.texto}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setMenuAbierto((abierto) => !abierto)}
          aria-expanded={menuAbierto}
          aria-controls="menu-movil"
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex items-center justify-center rounded-sm p-2 text-neutral-300 hover:text-volt focus:outline-none focus-visible:ring-2 focus-visible:ring-volt md:hidden"
        >
          {menuAbierto ? (
            <svg
              aria-hidden="true"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {menuAbierto && (
        <div id="menu-movil" className="border-t border-neutral-800 bg-black px-4 pb-4 md:hidden">
          <ul className="mt-2 flex flex-col gap-1">
            {enlaces.map((enlace) => (
              <li key={enlace.to}>
                <NavLink
                  to={enlace.to}
                  end={enlace.to === "/"}
                  className={clasesEnlace}
                  onClick={() => setMenuAbierto(false)}
                >
                  {enlace.texto}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
