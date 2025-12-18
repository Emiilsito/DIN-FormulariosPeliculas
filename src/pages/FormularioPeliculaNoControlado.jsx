import React, { useRef, useState } from 'react';

/**
 * FormularioPeliculaNoControlado
 *
 * Formulario no controlado para añadir películas utilizando useRef para acceder
 * a los valores de los inputs solo en el momento del submit.
 *
 * Características:
 * - Usa useRef para referenciar cada input
 * - Utiliza defaultValue para valores iniciales
 * - La validación se ejecuta completamente en onSubmit
 * - Implementa todas las buenas prácticas de accesibilidad
 *
 * @component
 * @returns {JSX.Element} Formulario no controlado para añadir películas
 */
function FormularioPeliculaNoControlado() {
  // Referencias a los inputs
  const nombreRef = useRef(null);
  const directorRef = useRef(null);
  const clasificacionRef = useRef(null);
  const recaudacionRef = useRef(null);
  const notaRef = useRef(null);
  const carteleraRef = useRef(null);

  // Estado solo para los errores
  const [errors, setErrors] = useState({});

  /**
   * Valida todos los campos del formulario
   * @param {Object} data - Datos del formulario a validar
   * @returns {Object} Objeto con los errores encontrados
   */
  const validateForm = (data) => {
    const newErrors = {};
    if (!data.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    else if (data.nombre.trim().length < 5) newErrors.nombre = 'El nombre debe tener al menos 5 caracteres';

    if (!data.director.trim()) newErrors.director = 'El director es obligatorio';
    else if (data.director.trim().length < 5) newErrors.director = 'El nombre del director debe tener al menos 5 caracteres';

    if (!data.clasificacion.trim()) newErrors.clasificacion = 'La clasificación es obligatoria';

    const nota = Number(data.nota);
    if (data.nota === '' || data.nota === null) newErrors.nota = 'La nota es obligatoria';
    else if (isNaN(nota) || nota < 1 || nota > 10) newErrors.nota = 'La nota debe ser un valor entre 1 y 10';

    if (!data.cartelera.trim()) newErrors.cartelera = 'La URL de la cartelera es obligatoria';
    else if (!data.cartelera.startsWith('http://') && !data.cartelera.startsWith('https://')) newErrors.cartelera = 'La URL debe comenzar con http:// o https://';

    return newErrors;
  };

  /**
   * Maneja el envío del formulario
   * @param {Event} e - Evento del formulario
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // Leer valores de las referencias
    const data = {
      nombre: nombreRef.current.value || '',
      director: directorRef.current.value || '',
      clasificacion: clasificacionRef.current.value || '',
      recaudacion: recaudacionRef.current.value || '',
      nota: notaRef.current.value || '',
      cartelera: carteleraRef.current.value || ''
    };

    // Validar
    const validationErrors = validateForm(data);
    setErrors(validationErrors);

    // Si hay errores, detener submission
    if (Object.keys(validationErrors).length > 0) return;

    // Si todo es válido, crear la película
    const nuevaPelicula = {
      id: Date.now(),
      nombre: data.nombre.trim(),
      director: data.director.trim(),
      clasificacion: data.clasificacion.trim(),
      recaudacion: data.recaudacion.trim() || 'No disponible',
      nota: Number(data.nota),
      cartelera: data.cartelera.trim()
    };

    console.log('Nueva película (no controlado):', nuevaPelicula);

    // Resetear el formulario
    e.target.reset();
    setErrors({});
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-6">Añadir Película (No Controlado)</h3>
      <form onSubmit={handleSubmit} noValidate>
        {/* Campo: Nombre */}
        <div className="mb-4">
          <label
            htmlFor="nombre-nc"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Nombre de la película *
          </label>
          <input
            id="nombre-nc"
            name="nombre"
            type="text"
            ref={nombreRef}
            required
            aria-invalid={!!errors.nombre}
            aria-describedby={errors.nombre ? "nombre-nc-error" : undefined}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ejemplo: El sexto sentido"
          />
          {errors.nombre && (
            <p className="mt-1 text-sm text-red-600" id="nombre-nc-error">
              {errors.nombre}
            </p>
          )}
        </div>

        {/* Campo: Director */}
        <div className="mb-4">
          <label
            htmlFor="director-nc"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Director *
          </label>
          <input
            id="director-nc"
            name="director"
            type="text"
            ref={directorRef}
            required
            aria-invalid={!!errors.director}
            aria-describedby={errors.director ? "director-nc-error" : undefined}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ejemplo: M. Night Shyamalan"
          />
          {errors.director && (
            <p className="mt-1 text-sm text-red-600" id="director-nc-error">
              {errors.director}
            </p>
          )}
        </div>

        {/* Campo: Clasificación */}
        <div className="mb-4">
          <label
            htmlFor="clasificacion-nc"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Clasificación / Género *
          </label>
          <input
            id="clasificacion-nc"
            name="clasificacion"
            type="text"
            ref={clasificacionRef}
            required
            aria-invalid={!!errors.clasificacion}
            aria-describedby={errors.clasificacion ? "clasificacion-nc-error" : undefined}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ejemplo: Drama / Suspense"
          />
          {errors.clasificacion && (
            <p className="mt-1 text-sm text-red-600" id="clasificacion-nc-error">
              {errors.clasificacion}
            </p>
          )}
        </div>

        {/* Campo: Recaudación */}
        <div className="mb-4">
          <label
            htmlFor="recaudacion-nc"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Recaudación
          </label>
          <input
            id="recaudacion-nc"
            name="recaudacion"
            type="text"
            ref={recaudacionRef}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ejemplo: $672 millones"
          />
        </div>

        {/* Campo: Nota */}
        <div className="mb-4">
          <label
            htmlFor="nota-nc"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Nota (1-10) *
          </label>
          <input
            id="nota-nc"
            name="nota"
            type="number"
            defaultValue={5}
            ref={notaRef}
            required
            aria-invalid={!!errors.nota}
            aria-describedby={errors.nota ? "nota-nc-error" : undefined}
            min="1"
            max="10"
            step="0.1"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.nota && (
            <p className="mt-1 text-sm text-red-600" id="nota-nc-error">
              {errors.nota}
            </p>
          )}
        </div>

        {/* Campo: Cartelera (URL) */}
        <div className="mb-6">
          <label
            htmlFor="cartelera-nc"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            URL de la Cartelera *
          </label>
          <input
            id="cartelera-nc"
            name="cartelera"
            type="url"
            ref={carteleraRef}
            required
            aria-invalid={!!errors.cartelera}
            aria-describedby={errors.cartelera ? "cartelera-nc-error" : undefined}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="https://ejemplo.com/imagen.jpg"
          />
          {errors.cartelera && (
            <p className="mt-1 text-sm text-red-600" id="cartelera-nc-error">
              {errors.cartelera}
            </p>
          )}
        </div>

        {/* Botón de envío */}
        <button
          type="submit"
          className="w-full py-2 px-4 rounded-md font-semibold bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Añadir Película
        </button>
      </form>
    </div>
  );
}

export default FormularioPeliculaNoControlado;
export { FormularioPeliculaNoControlado };
