import { Link } from "react-router-dom";

const enlaces = [
  { to: "/", texto: "Inicio" },
  { to: "/catalogo", texto: "Catálogo" },
  { to: "/contacto", texto: "Contacto" },
];

export default function Footer() {
  const anio = new Date().getFullYear();

  return (
    <footer className="border-t border-electric/30 bg-black text-neutral-400">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <img
            src="/logo-pc-expercs.jpg"
            alt="Logo de PC expercs — Sucre, Chuquisaca"
            className="w-40"
          />
          <p className="mt-3 text-sm leading-relaxed">
            Portátiles, impresoras y periféricos en Sucre, Chuquisaca, con atención personalizada.
          </p>
        </div>

        <nav aria-label="Navegación del pie de página">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-volt">
            Enlaces
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {enlaces.map((enlace) => (
              <li key={enlace.to}>
                <Link
                  to={enlace.to}
                  className="rounded-sm hover:text-electric focus:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                >
                  {enlace.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-volt">
            Contacto
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Sucre, Chuquisaca</li>
            <li>
              <a
                href="https://wa.me/59163446087"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm hover:text-electric focus:outline-none focus-visible:ring-2 focus-visible:ring-volt"
              >
                Escríbenos por WhatsApp
              </a>
            </li>
            <li>Lun a Sáb: 09:00 – 19:00</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-neutral-900 px-4 py-4 text-center text-xs text-neutral-500 sm:px-6">
        © {anio} PC expercs. Todos los derechos reservados.
      </div>
    </footer>
  );
}
