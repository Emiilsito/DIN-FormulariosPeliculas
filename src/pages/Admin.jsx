import { useState } from 'react';
import FormularioPeliculaControlado from '../components/FormularioPeliculaControlado';
import FormularioPeliculaNoControlado from '../components/FormularioPeliculaNoControlado';
import FormularioInterprete from '../components/FormularioInterprete';

/**
 * Panel de administración (Admin).
 *
 * Componente funcional que renderiza un panel de administración con pestañas
 * para gestionar películas e intérpretes mediante diferentes formularios.
 *
 * Características:
 * - Sistema de pestañas para cambiar entre formularios
 * - Formulario de película controlado (useState)
 * - Formulario de película no controlado (useRef)
 * - Formulario de intérprete controlado (useState)
 *
 * @component
 * @returns {JSX.Element} Panel de administración con pestañas y formularios
 */
function Admin() {
  const [activeTab, setActiveTab] = useState('controlado');

  return (
    <div className="container mx-auto py-8">
      <h2 className="text-3xl font-bold mb-6 text-center">Panel de Administración</h2>

      {/* Sistema de pestañas */}
      <div className="mb-8">
        <div className="flex justify-center border-b border-gray-300">
          <button
            type="button"
            onClick={() => setActiveTab('controlado')}
            className={`px-6 py-3 font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              activeTab === 'controlado'
                ? 'border-b-4 border-blue-600 text-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
            }`}
            aria-current={activeTab === 'controlado' ? 'page' : undefined}
          >
            Añadir Película (Controlado)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('noControlado')}
            className={`px-6 py-3 font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              activeTab === 'noControlado'
                ? 'border-b-4 border-blue-600 text-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
            }`}
            aria-current={activeTab === 'noControlado' ? 'page' : undefined}
          >
            Añadir Película (No Controlado)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('interprete')}
            className={`px-6 py-3 font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              activeTab === 'interprete'
                ? 'border-b-4 border-blue-600 text-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
            }`}
            aria-current={activeTab === 'interprete' ? 'page' : undefined}
          >
            Añadir Intérprete
          </button>
        </div>
      </div>

      {/* Contenido de las pestañas */}
      <div className="mt-6">
        {activeTab === 'controlado' && <FormularioPeliculaControlado />}
        {activeTab === 'noControlado' && <FormularioPeliculaNoControlado />}
        {activeTab === 'interprete' && <FormularioInterprete />}
      </div>
    </div>
  );
}

export default Admin;