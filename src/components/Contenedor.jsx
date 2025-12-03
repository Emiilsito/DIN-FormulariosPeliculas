import { Outlet } from "react-router-dom";

/**
 * Contenedor
 *
 * Main layout wrapper that centers page content and provides an accessible
 * landmark for main content. Intended to be used as a page/container component
 * that hosts nested route content via react-router's <Outlet />.
 *
 * Props:
 * @param {Object} props - Component props.
 * @param {string} [props.titulo] - Optional title text. When provided, a <h1>
 *   with id "main-section-title" is rendered and associated with the section
 *   via aria-labelledby. When omitted or falsy, no heading is rendered.
 *
 * Behavior and responsibilities:
 * - Renders a <main> element with id "main-content", role="main" and
 *   tabIndex="-1" to support skip-link focus management.
 * - Contains a centered <section> element with aria-labelledby pointing to the
 *   heading id.
 * - Renders nested route content using react-router's <Outlet /> (or could be
 *   replaced with children if desired).
 * - Applies layout and visual utility classes (e.g., Tailwind classes) for
 *   spacing, background gradient, and typography (including an optional
 *   text shadow on the title).
 *
 * Accessibility notes:
 * - The heading (when present) is referenced by the section via
 *   aria-labelledby to improve semantics for assistive technologies.
 * - tabIndex="-1" on the main element allows programmatic focus for skip links
 *   without adding the element to the normal tab order.
 *
 * Returns:
 * @returns {JSX.Element} A React element representing the page container.
 *
 * Example:
 * @example
 * <Contenedor titulo="Inicio" />
 */

function Contenedor({ titulo }) {
  return (
    <main
      id="main-content"
      role="main"
      tabIndex="-1"
      className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center p-8"
    >
      <section
        aria-labelledby="main-section-title"
        className="w-full max-w-7xl text-center"
      >
        {titulo && (
          <h1
            id="main-section-title"
            className="font-heading-h1 leading-(--heading-h1-line-height) text-(--colorprimary) [text-shadow:0px_4px_4px_#00000040]"
          >
            {titulo}
          </h1>
        )}

        {/* {children} */}
        {/* Aquí se muestra el contenido según la ruta */}
        <Outlet />
      </section>
    </main>
  );
}

export default Contenedor;