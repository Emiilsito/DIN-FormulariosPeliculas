import Nav from "./Nav";

/**
 * Header component for the Películas application.
 *
 * Renders a top-level header bar with a white background and shadow,
 * containing a centered container with:
 *  - an H1 title "Películas"
 *  - a Nav component for site navigation
 *
 * The component accepts no props.
 *
 * @component
 * @returns {JSX.Element} The header element for the application.
 */
function Header() {

  return (
    <header className="bg-white shadow mb-6">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">Películas</h1>
        <Nav />
      </div>
    </header>
  );
}
export default Header;
