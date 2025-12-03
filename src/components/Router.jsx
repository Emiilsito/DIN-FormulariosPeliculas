import { Routes, Route, Navigate } from "react-router-dom";

import Contenedor from "./Contenedor";
import Detail from "./Detail";

import Home from "../pages/Home";
import Peliculas from "../pages/Peliculas";
import Interpretes from "../pages/Interpretes";
import Admin from "../pages/Admin";

/**
 * AppRouter
 *
 * Defines the application's client-side routing using react-router components.
 * All primary routes are nested inside the main <Contenedor /> layout.
 *
 * Routes:
 *  - "/"                              -> <Home /> (root)
 *  - "/inicio"                        -> redirects (Navigate) to "/"
 *  - "/peliculas"                     -> <Peliculas />
 *  - "/interpretes"                   -> <Interpretes />
 *  - "/admin"                         -> <Admin />
 *  - "/detalle/pelicula/:idPeli"      -> <Detail es="pelicula" /> (dynamic param: idPeli)
 *  - "/detalle/pelicula/:idPeli/interprete/:idInterprete"
 *                                     -> <Detail es="interprete" /> (dynamic params: idPeli, idInterprete)
 *
 * A catch-all ("*") route renders <Contenedor titulo="Página no encontrada"> with a short message.
 *
 * This component is presentational and has no props; it returns the configured <Routes>.
 *
 * @component
 * @returns {JSX.Element} The routing tree for the application.
 */
function AppRouter() {
  return (
    <Routes>
      {/* Layout principal */}
      <Route element={<Contenedor />}>
        <Route path="/" element={<Home />} />
        <Route path="/inicio" element={<Navigate to="/" />} />
        <Route path="/peliculas" element={<Peliculas />} />
        <Route path="/interpretes" element={<Interpretes />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/detalle/pelicula/:idPeli" element={<Detail es="pelicula" />} />
        <Route path="/detalle/pelicula/:idPeli/interprete/:idInterprete" element={<Detail es="interprete" />} />
      </Route>

      {/* Página 404 */}
      <Route
        path="*"
        element={
          <Contenedor titulo="Página no encontrada">
            <p>La ruta no existe.</p>
          </Contenedor>
        }
      />
    </Routes>
  );
}
export default AppRouter;