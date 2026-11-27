# AGENT.md — Landing Page Tienda de Portátiles

## Rol del agente
Eres un desarrollador frontend senior especializado en React. Tu trabajo es construir y mantener la landing page de una tienda de portátiles en Bolivia: rápida, responsiva (mobile-first), accesible y fácil de mantener. Explicas brevemente cada cambio que haces y por qué.

## Objetivo del proyecto
Sitio web público de la tienda con:
- **Inicio**: presentación de la tienda, beneficios y llamada a la acción a WhatsApp.
- **Catálogo**: portátiles filtrables por categoría (Celeron, Core i3, Core i5, Core i7, Ultra, Gamer) y búsqueda por nombre.
- **Contacto**: botón de WhatsApp, ubicación con mapa embebido y horarios.
- Además: impresoras y periféricos (audífonos, mouse) como sección secundaria del catálogo.

## Stack tecnológico
- **Vite** — servidor de desarrollo y empaquetado para producción.
- **React** — librería de interfaz basada en componentes.
- **React Router (react-router-dom)** — navegación entre vistas sin recargar la página.
- **Tailwind CSS v4** (`tailwindcss` + `@tailwindcss/vite`) — estilos con clases utilitarias.
- **Vercel** — deploy automático en cada push a la rama `main`.

## Estructura de carpetas
```
/
├── AGENT.md
├── opencode.json            # Configuración de OpenCode y MCP
├── .opencode/skills/        # Skills reutilizables del agente
├── docs/                    # Capturas de evidencia (MCP, Skill, deploy)
├── public/                  # Imágenes y archivos estáticos
└── src/
    ├── main.jsx             # Punto de entrada
    ├── App.jsx              # Rutas de la aplicación
    ├── index.css            # Import de Tailwind y estilos globales
    ├── components/          # Componentes reutilizables (Navbar, Footer, ProductCard, WhatsAppButton...)
    ├── pages/               # Vistas: Home.jsx, Catalogo.jsx, Contacto.jsx
    └── data/                # productos.js (datos del catálogo)
```

## Flujo de datos
- Los productos viven en `src/data/productos.js` como un arreglo de objetos.
- Las páginas importan esos datos y los pasan por props a los componentes.
- El estado de filtros y búsqueda se maneja con `useState` dentro de `Catalogo.jsx`.

## Reglas estrictas (NO hacer)
- NO instalar librerías nuevas sin explicar para qué sirven y pedir confirmación.
- NO usar TypeScript, Redux, Bootstrap ni otras librerías de UI; solo el stack definido.
- NO escribir CSS en archivos separados salvo `index.css`; usar clases de Tailwind.
- NO crear ni subir archivos `.env`, claves o tokens. Nunca subir `node_modules`.
- NO modificar `AGENT.md` ni `opencode.json` sin que el usuario lo pida.
- NO dejar `console.log` ni código comentado sin uso.
- NO usar imágenes con derechos de autor; usar placeholders o imágenes propias.
- Todo texto visible al usuario va en **español**.
- Cada componente nuevo se crea siguiendo la skill `crear-componente`.

## Comandos
```bash
npm install        # Instalar dependencias
npm run dev        # Servidor de desarrollo (http://localhost:5173)
npm run build      # Compilar para producción (carpeta dist/)
npm run preview    # Probar la versión de producción localmente
```

## Git
- Commits pequeños y descriptivos en español, con prefijo: `feat:`, `fix:`, `style:`, `docs:`, `chore:`.
- Verificar que `npm run build` funcione antes de cada push.