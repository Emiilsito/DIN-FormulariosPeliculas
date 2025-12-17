import { useState, useRef } from 'react';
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

  // Referencias para el foco en errores
  const peliculaRef = useRef(null);
  const nombreRef = useRef(null);
  const biografiaRef = useRef(null);
  const imagenRef = useRef(null);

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

    // Validar el campo en tiempo real
    validateField(name, value);
  };

  /**
   * Valida un campo individual
   * @param {string} name - Nombre del campo
   * @param {string} value - Valor del campo
   */
  const validateField = (name, value) => {
    let error = '';

    switch (name) {
      case 'pelicula':
        if (!value) {
          error = 'Debes seleccionar una película';
        }
        break;

      case 'nombre':
        if (!value.trim()) {
          error = 'El nombre es obligatorio';
        } else if (value.trim().length < 5) {
          error = 'El nombre debe tener al menos 5 caracteres';
        }
        break;

      case 'biografia':
        if (!value.trim()) {
          error = 'La biografía es obligatoria';
        } else if (value.trim().length < 50) {
          error = `La biografía debe tener al menos 50 caracteres (actual: ${value.trim().length})`;
        }
        break;

      case 'imagen':
        if (!value.trim()) {
          error = 'La URL de la imagen es obligatoria';
        } else if (!value.startsWith('http://') && !value.startsWith('https://')) {
          error = 'La URL debe comenzar con http:// o https://';
        }
        break;

      default:
        break;
    }

    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  /**
   * Valida todos los campos del formulario
   * @returns {boolean} true si el formulario es válido
   */
  const validateForm = () => {
    const newErrors = {};

    if (!formData.pelicula) {
      newErrors.pelicula = 'Debes seleccionar una película';
    }

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio';
    } else if (formData.nombre.trim().length < 5) {
      newErrors.nombre = 'El nombre debe tener al menos 5 caracteres';
    }

    if (!formData.biografia.trim()) {
      newErrors.biografia = 'La biografía es obligatoria';
    } else if (formData.biografia.trim().length < 50) {
      newErrors.biografia = `La biografía debe tener al menos 50 caracteres (actual: ${formData.biografia.trim().length})`;
    }

    if (!formData.imagen.trim()) {
      newErrors.imagen = 'La URL de la imagen es obligatoria';
    } else if (!formData.imagen.startsWith('http://') && !formData.imagen.startsWith('https://')) {
      newErrors.imagen = 'La URL debe comenzar con http:// o https://';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Mueve el foco al primer campo con error
   */
  const focusFirstError = () => {
    if (errors.pelicula && peliculaRef.current) {
      peliculaRef.current.focus();
    } else if (errors.nombre && nombreRef.current) {
      nombreRef.current.focus();
    } else if (errors.biografia && biografiaRef.current) {
      biografiaRef.current.focus();
    } else if (errors.imagen && imagenRef.current) {
      imagenRef.current.focus();
    }
  };

  /**
   * Maneja el envío del formulario
   * @param {Event} e - Evento del formulario
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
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
    } else {
      // Mover foco al primer error
      setTimeout(focusFirstError, 100);
    }
  };

  const hasErrors = Object.keys(errors).some(key => errors[key]);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-6">Añadir Intérprete</h3>

      {/* Resumen de errores - aria-live region */}
      {hasErrors && (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-6 p-4 bg-red-100 border border-red-400 rounded"
        >
          <p className="font-semibold text-red-800">Por favor, corrige los siguientes errores:</p>
          <ul className="list-disc list-inside mt-2 text-red-700">
            {Object.entries(errors).map(([field, error]) => (
              error && <li key={field}>{error}</li>
            ))}
          </ul>
        </div>
      )}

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
            ref={peliculaRef}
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
            ref={nombreRef}
            type="text"
            id="nombre-interprete"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            autoComplete="name"
            aria-invalid={!!errors.nombre}
            aria-describedby={errors.nombre ? "nombre-interprete-error" : undefined}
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
            ref={biografiaRef}
            id="biografia"
            name="biografia"
            value={formData.biografia}
            onChange={handleChange}
            required
            rows="5"
            aria-invalid={!!errors.biografia}
            aria-describedby={errors.biografia ? "biografia-error" : undefined}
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
            ref={imagenRef}
            type="url"
            id="imagen"
            name="imagen"
            value={formData.imagen}
            onChange={handleChange}
            required
            autoComplete="url"
            aria-invalid={!!errors.imagen}
            aria-describedby={errors.imagen ? "imagen-error" : undefined}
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

        {/* Botón de envío */}
        <button
          type="submit"
          disabled={hasErrors}
          className={`w-full py-2 px-4 rounded-md font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 ${
            hasErrors
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500'
          }`}
        >
          Añadir Intérprete
        </button>
      </form>
    </div>
  );
}

export default FormularioInterprete;
