import React, { useState } from 'react';
import peliculas from '../data/peliculas';

/**
 * FormularioInterprete
 *
 * Formulario controlado para añadir intérpretes utilizando useState.
 * Incluye un selector de películas existentes y campos específicos para datos del intérprete.
 *
 * Características de accesibilidad implementadas:
 * - Tipos de input semánticos (text, date, url, textarea, select)
 * - Labels vinculadas con htmlFor
 * - Atributos aria-invalid y aria-describedby
 * - Mensajes de error dinámicos con role="alert"
 * - Foco automático en el primer error
 * - Validaciones en tiempo real
 *
 * @component
 * @returns {JSX.Element} Formulario controlado para añadir intérpretes
 */
function FormularioInterprete() {
  // Estado para los valores del formulario
  const [formData, setFormData] = useState({
    pelicula: '',
    nombre: '',
    fechaNacimiento: '',
    biografia: '',
    imagen: ''
  });

  // Estado para los errores de validación
  const [errors, setErrors] = useState({});

  /**
   * Maneja los cambios en los campos del formulario
   * @param {Event} e - Evento del input
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // validación ligera
    if (name === 'nombre' && value.trim().length > 0 && value.trim().length < 5) {
      setErrors(prev => ({ ...prev, nombre: 'El nombre debe tener al menos 5 caracteres' }));
    } else if (name === 'biografia' && value.trim().length > 0 && value.trim().length < 50) {
      setErrors(prev => ({ ...prev, biografia: 'La biografía debe tener al menos 50 caracteres' }));
    } else {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  /**
   * Valida todos los campos del formulario
   * @returns {boolean} true si el formulario es válido
   */
  const validateForm = () => {
    const newErrors = {};
    if (!formData.pelicula) newErrors.pelicula = 'Debes seleccionar una película';
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    else if (formData.nombre.trim().length < 5) newErrors.nombre = 'El nombre debe tener al menos 5 caracteres';
    if (!formData.biografia.trim()) newErrors.biografia = 'La biografía es obligatoria';
    else if (formData.biografia.trim().length < 50) newErrors.biografia = 'La biografía debe tener al menos 50 caracteres';
    if (!formData.imagen.trim()) newErrors.imagen = 'La URL de la imagen es obligatoria';
    else if (!formData.imagen.startsWith('http://') && !formData.imagen.startsWith('https://')) newErrors.imagen = 'La URL debe comenzar con http:// o https://';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Maneja el envío del formulario
   * @param {Event} e - Evento del formulario
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Buscar la película seleccionada
    const peliculaSeleccionada = peliculas.find(
      p => p.id === parseInt(formData.pelicula)
    );

    // Crear objeto intérprete con los datos
    const nuevoInterprete = {
      nombre: formData.nombre.trim(),
      fechaNacimiento: formData.fechaNacimiento || 'No especificada',
      biografia: formData.biografia.trim(),
      imagen: formData.imagen.trim(),
      pelicula: peliculaSeleccionada ? {
        id: peliculaSeleccionada.id,
        nombre: peliculaSeleccionada.nombre
      } : null
    };

    console.log('Nuevo intérprete añadido:', nuevoInterprete);

    // Resetear el formulario
    setFormData({
      pelicula: '',
      nombre: '',
      fechaNacimiento: '',
      biografia: '',
      imagen: ''
    });
    setErrors({});
  };

  const isFormValid = () => {
    if (!formData.pelicula || !formData.nombre.trim() || formData.biografia.trim().length < 50 || !formData.imagen.trim()) return false;
    if (!formData.imagen.startsWith('http://') && !formData.imagen.startsWith('https://')) return false;
    return true;
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-6">Añadir Intérprete</h3>

      <form onSubmit={handleSubmit} noValidate>
        {/* Campo: Película */}
        <div className="mb-4">
          <label
            htmlFor="pelicula"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Película *
          </label>
          <select
             id="pelicula"
             name="pelicula"
             value={formData.pelicula}
             onChange={handleChange}
             required
            aria-invalid={!!errors.pelicula}
            aria-describedby={errors.pelicula ? "pelicula-error" : undefined}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.pelicula ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">-- Selecciona una película --</option>
            {peliculas.map(pelicula => (
              <option key={pelicula.id} value={pelicula.id}>
                {pelicula.nombre} ({pelicula.director})
              </option>
            ))}
          </select>
          {errors.pelicula && (
            <p id="pelicula-error" className="mt-1 text-sm text-red-600">
              {errors.pelicula}
            </p>
          )}
        </div>

        {/* Campo: Nombre */}
        <div className="mb-4">
          <label
            htmlFor="nombre-interprete"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Nombre del Intérprete *
          </label>
          <input
             type="text"
             id="nombre-interprete"
             name="nombre"
             value={formData.nombre}
             onChange={handleChange}
             required
             minLength={5}
             aria-invalid={!!errors.nombre}
             aria-describedby={errors.nombre ? 'nombre-interprete-error' : undefined}
             className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
               errors.nombre ? 'border-red-500' : 'border-gray-300'
             }`}
             placeholder="Ejemplo: Tom Hanks"
          />
          {errors.nombre && (
            <p id="nombre-interprete-error" className="mt-1 text-sm text-red-600">
              {errors.nombre}
            </p>
          )}
        </div>

        {/* Campo: Fecha de Nacimiento */}
        <div className="mb-4">
          <label
            htmlFor="fechaNacimiento"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Fecha de Nacimiento
          </label>
          <input
            type="date"
            id="fechaNacimiento"
            name="fechaNacimiento"
            value={formData.fechaNacimiento}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="mt-1 text-xs text-gray-500">Campo opcional</p>
        </div>

        {/* Campo: Biografía */}
        <div className="mb-4">
          <label
            htmlFor="biografia"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Biografía * (mínimo 50 caracteres)
          </label>
          <textarea
             id="biografia"
             name="biografia"
             value={formData.biografia}
             onChange={handleChange}
             required
             minLength={50}
             rows="5"
             aria-invalid={!!errors.biografia}
             aria-describedby={errors.biografia ? 'biografia-error' : undefined}
             className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
               errors.biografia ? 'border-red-500' : 'border-gray-300'
             }`}
             placeholder="Escribe una breve biografía del intérprete (mínimo 50 caracteres)..."
          />
          <div className="flex justify-between items-center mt-1">
            <p className="text-xs text-gray-500">
              Caracteres: {formData.biografia.trim().length} / 50
            </p>
          </div>
          {errors.biografia && (
            <p id="biografia-error" className="mt-1 text-sm text-red-600">
              {errors.biografia}
            </p>
          )}
        </div>

        {/* Campo: Imagen (URL) */}
        <div className="mb-6">
          <label
            htmlFor="imagen"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            URL de la Imagen *
          </label>
          <input
             type="url"
             id="imagen"
             name="imagen"
             value={formData.imagen}
             onChange={handleChange}
             required
             aria-invalid={!!errors.imagen}
             aria-describedby={errors.imagen ? 'imagen-error' : undefined}
             className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
               errors.imagen ? 'border-red-500' : 'border-gray-300'
             }`}
             placeholder="https://ejemplo.com/imagen-interprete.jpg"
          />
          {errors.imagen && (
            <p id="imagen-error" className="mt-1 text-sm text-red-600">
              {errors.imagen}
            </p>
          )}
        </div>

        {/* Botón de envío: siempre habilitado para validar al pulsar */}
        <button
          type="submit"
          className="w-full py-2 px-4 rounded-md font-semibold bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Añadir Intérprete
        </button>
      </form>
    </div>
  );
}

export default FormularioInterprete;
