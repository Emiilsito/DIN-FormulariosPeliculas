import { Link } from "react-router-dom";
import peliculas from "../data/peliculas";
import List from "../components/List";

/**
 * Interpretes — componente funcional que renderiza un listado de intérpretes.
 *
 * Describe:
 * - Itera sobre la variable "peliculas" (debe estar disponible en el scope) y, para
 *   cada película, itera sobre su array "actores".
 * - Por cada actor renderiza un <Link> que envuelve un componente <List> con:
 *   - nombre: actor.nombre
 *   - foto: actor.imagen
 *   - esNota10: true si pelicula.nota === 10
 *   - children: actor.biografia
 * - El <Link> usa como key la cadena `${pelicula.id}-${idInterprete}` y apunta a:
 *   `/detalle/pelicula/${pelicula.id}/interprete/${idInterprete}`.
 * - El <Link> incluye un aria-label: `Ver detalles del intérprete ${actor.nombre}`.
 *
 * @component
 * @function Interpretes
 * @returns {JSX.Element} Fragmento JSX con título, párrafo descriptivo y una rejilla de intérpretes.
 *
 * @requires {Pelicula[]} peliculas - Array de películas disponible en el scope.
 *
 * @typedef {Object} Actor
 * @property {string} nombre - Nombre del intérprete.
 * @property {string} imagen - URL o identificador de la imagen del intérprete.
 * @property {string} biografia - Texto de la biografía que se pasa como children a <List>.
 *
 * @typedef {Object} Pelicula
 * @property {string|number} id - Identificador único de la película.
 * @property {number} nota - Nota de la película (usada para establecer esNota10).
 * @property {Actor[]} actores - Array de intérpretes asociados a la película.
 *
 * @notes
 * - Asegurarse de que "peliculas" existe y tiene la estructura esperada para evitar errores en tiempo de ejecución.
 * - Las keys construidas con `${pelicula.id}-${idInterprete}` deben ser únicas por cada elemento renderizado.
 * - Considerar añadir atributos alt en el componente <List> o en la imagen interna para mejorar accesibilidad.
 */
function Interpretes() {
  return (
    <>
        <h2 className="text-xl font-semibold mb-4">Listado de intérpretes</h2>
        <p className="text-gray-700 mb-6">
            Estos son los intérpretes disponibles de nuestras películas:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mt-8">
            {peliculas.map((pelicula) =>
                pelicula.actores.map((actor, idInterprete) => (
                    <Link 
                        key={`${pelicula.id}-${idInterprete}`} 
                        to={`/detalle/pelicula/${pelicula.id}/interprete/${idInterprete}`}
                        aria-label={`Ver detalles del intérprete ${actor.nombre}`}>
                        <List
                            // key={idInterprete} // No es necesario aquí porque el key está en el Link
                            nombre={actor.nombre}
                            foto={actor.imagen}
                            esNota10={pelicula.nota === 10}
                        >
                            {actor.biografia}
                        </List>
                    </Link>
                ))
            )}
        </div>
    </>
  );
}
export default Interpretes;