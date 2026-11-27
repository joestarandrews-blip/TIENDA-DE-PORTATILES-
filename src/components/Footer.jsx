import { Link } from "react-router-dom";

const enlaces = [
  { to: "/", texto: "Inicio" },
  { to: "/catalogo", texto: "Catálogo" },
  { to: "/contacto", texto: "Contacto" },
];

export default function Footer() {
  const anio = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold text-white">PC expercs</p>
          <p className="mt-2 text-sm leading-relaxed">
            Portátiles, impresoras y periféricos en Bolivia, con atención personalizada.
          </p>
        </div>

        <nav aria-label="Navegación del pie de página">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">Enlaces</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {enlaces.map((enlace) => (
              <li key={enlace.to}>
                <Link
                  to={enlace.to}
                  className="rounded-sm hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  {enlace.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">Contacto</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>La Paz, Bolivia</li>
            <li>
              <a
                href="https://wa.me/59170000000"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Escríbenos por WhatsApp
              </a>
            </li>
            <li>Lun a Sáb: 09:00 – 19:00</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-400 sm:px-6">
        © {anio} PC expercs. Todos los derechos reservados.
      </div>
    </footer>
  );
}
