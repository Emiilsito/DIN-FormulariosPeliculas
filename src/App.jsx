import Header from "./components/Header";
import Router from "./components/Router";

/**
 * Root application component.
 *
 * Renders the top-level UI for the app by composing the Header and Router
 * components inside a React fragment.
 *
 * This component does not accept props.
 *
 * @component
 * @returns {JSX.Element} The root application element.
 */
function App() {
  return (
    <>
      <Header />
      <Router />
    </>
  );
}
export default App;
