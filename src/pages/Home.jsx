/**
 * Componente Home.
 *
 * Componente funcional que renderiza un título de bienvenida y un párrafo
 * describiendo la página principal de la aplicación.
 *
 * @component
 * @returns {JSX.Element} Elemento JSX que representa la página principal.
 * @example
 * // Uso
 * <Home />
 */
function Home() {
  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Bienvenido</h2>
      <p>Esta es la página principal de la aplicación.</p>
    </>
  );
}
export default Home;
