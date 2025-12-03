import { Link } from "react-router-dom";
import peliculas from "../data/peliculas";
import List from "../components/List";

/**
 * Peliculas
 *
 * Functional React component that renders a heading, a short description, and a responsive
 * grid of movies. The component maps over an externally provided `peliculas` array and for
 * each item renders a Link to `/detalle/pelicula/{id}` containing a `List` component.
 *
 * @component
 * @returns {JSX.Element} The rendered movies section with a responsive grid of List items.
 *
 * @typedef {Object} Pelicula
 * @property {string|number} id - Unique identifier for the movie (used as React key and in route).
 * @property {string} nombre - Movie title displayed in the List component.
 * @property {string} cartelera - URL or path to the movie poster image passed as `foto` prop.
 * @property {string} [clasificacion] - Optional classification string rendered as List children.
 *
 * @remarks
 * - This component expects `peliculas`, `Link` and `List` to be available in the surrounding scope.
 * - Keys are applied to the Link elements; the List children do not need their own key here.
 */
function Peliculas() {
  return (
    <>
        <h2 className="text-xl font-semibold mb-4">Listado de películas</h2>
        <p className="text-gray-700 mb-6">
            Estas son los películas disponibles:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mt-8">
            {peliculas.map((pelicula) => (
                <Link key={pelicula.id} to={`/detalle/pelicula/${pelicula.id}`}>
                    <List
                        // key={pelicula.id}  // No es necesario aquí porque el key está en el Link
                        nombre={pelicula.nombre}
                        foto={pelicula.cartelera}
                    >
                        {pelicula.clasificacion}
                    </List>
                </Link>
                ))
            }
        </div>
    </>
  );
}
export default Peliculas;