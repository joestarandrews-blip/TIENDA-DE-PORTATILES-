---
name: crear-componente
description: Crea componentes React con Tailwind siguiendo las convenciones del proyecto (responsivo, accesible, en español). Úsala cada vez que haya que crear un componente nuevo.
---

# Skill: Crear componente

Sigue estos pasos cada vez que crees un componente nuevo:

1. **Ubicación**
   - Componentes reutilizables → `src/components/NombreComponente.jsx`
   - Vistas completas → `src/pages/NombrePagina.jsx`
   - Nombre en PascalCase, un componente por archivo, con `export default`.

2. **Estructura**
   - Componente funcional con props desestructuradas.
   - Si recibe datos, que vengan por props (no importar datos dentro de componentes reutilizables).

3. **Estilos**
   - Solo clases de Tailwind. Diseño mobile-first: primero móvil y luego `sm:`, `md:`, `lg:`.
   - Colores consistentes con el resto del sitio.

4. **Accesibilidad**
   - Usar etiquetas semánticas (`header`, `nav`, `main`, `section`, `footer`, `button`).
   - Toda imagen lleva `alt` descriptivo en español.
   - Botones y enlaces con texto claro o `aria-label`.
   - Enlaces externos (WhatsApp, mapas) con `target="_blank"` y `rel="noopener noreferrer"`.

5. **Verificación final**
   - Revisar que se vea bien en 375 px (móvil) y 1280 px (escritorio).
   - Ejecutar `npm run build` y confirmar que no hay errores.
   - Informar al usuario qué archivo se creó y dónde se usa.