import { useState, useRef } from 'react';

/**
 * FormularioPeliculaControlado
 *
 * Formulario controlado para añadir películas utilizando useState para gestionar
 * el estado de cada campo mediante el evento onChange.
 *
 * Características de accesibilidad implementadas:
 * - Tipos de input semánticos (text, number, url)
 * - Labels vinculadas con htmlFor
 * - Atributos aria-invalid y aria-describedby
 * - Mensajes de error dinámicos con role="alert"
 * - Foco automático en el primer error
 * - Validaciones en tiempo real
 *
 * @component
 * @returns {JSX.Element} Formulario controlado para añadir películas
 */
function FormularioPeliculaControlado() {
  // Estado para los valores del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    director: '',
    clasificacion: '',
    recaudacion: '',
    nota: 5,
    cartelera: ''
  });

  // Estado para los errores de validación
  const [errors, setErrors] = useState({});

  // Referencias para el foco en errores
  const nombreRef = useRef(null);
  const directorRef = useRef(null);
  const clasificacionRef = useRef(null);
  const notaRef = useRef(null);
  const carteleraRef = useRef(null);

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
      case 'nombre':
        if (!value.trim()) {
          error = 'El nombre es obligatorio';
        } else if (value.trim().length < 5) {
          error = 'El nombre debe tener al menos 5 caracteres';
        }
        break;

      case 'director':
        if (!value.trim()) {
          error = 'El director es obligatorio';
        } else if (value.trim().length < 5) {
          error = 'El nombre del director debe tener al menos 5 caracteres';
        }
        break;

      case 'clasificacion':
        if (!value.trim()) {
          error = 'La clasificación es obligatoria';
        }
        break;

      case 'nota':
        const nota = Number(value);
        if (!value) {
          error = 'La nota es obligatoria';
        } else if (isNaN(nota) || nota < 1 || nota > 10) {
          error = 'La nota debe ser un valor entre 1 y 10';
        }
        break;

      case 'cartelera':
        if (!value.trim()) {
          error = 'La URL de la cartelera es obligatoria';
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

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio';
    } else if (formData.nombre.trim().length < 5) {
      newErrors.nombre = 'El nombre debe tener al menos 5 caracteres';
    }

    if (!formData.director.trim()) {
      newErrors.director = 'El director es obligatorio';
    } else if (formData.director.trim().length < 5) {
      newErrors.director = 'El nombre del director debe tener al menos 5 caracteres';
    }

    if (!formData.clasificacion.trim()) {
      newErrors.clasificacion = 'La clasificación es obligatoria';
    }

    const nota = Number(formData.nota);
    if (!formData.nota) {
      newErrors.nota = 'La nota es obligatoria';
    } else if (isNaN(nota) || nota < 1 || nota > 10) {
      newErrors.nota = 'La nota debe ser un valor entre 1 y 10';
    }

    if (!formData.cartelera.trim()) {
      newErrors.cartelera = 'La URL de la cartelera es obligatoria';
    } else if (!formData.cartelera.startsWith('http://') && !formData.cartelera.startsWith('https://')) {
      newErrors.cartelera = 'La URL debe comenzar con http:// o https://';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Mueve el foco al primer campo con error
   */
  const focusFirstError = () => {
    if (errors.nombre && nombreRef.current) {
      nombreRef.current.focus();
    } else if (errors.director && directorRef.current) {
      directorRef.current.focus();
    } else if (errors.clasificacion && clasificacionRef.current) {
      clasificacionRef.current.focus();
    } else if (errors.nota && notaRef.current) {
      notaRef.current.focus();
    } else if (errors.cartelera && carteleraRef.current) {
      carteleraRef.current.focus();
    }
  };

  /**
   * Maneja el envío del formulario
   * @param {Event} e - Evento del formulario
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Crear objeto película con los datos
      const nuevaPelicula = {
        id: Date.now(), // ID temporal
        nombre: formData.nombre.trim(),
        director: formData.director.trim(),
        clasificacion: formData.clasificacion.trim(),
        recaudacion: formData.recaudacion.trim() || 'No disponible',
        nota: Number(formData.nota),
        cartelera: formData.cartelera.trim(),
        actores: [],
        resumen: ''
      };

      console.log('Nueva película añadida:', nuevaPelicula);

      // Resetear el formulario
      setFormData({
        nombre: '',
        director: '',
        clasificacion: '',
        recaudacion: '',
        nota: 5,
        cartelera: ''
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
      <h3 className="text-2xl font-bold mb-6">Añadir Película (Controlado)</h3>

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
        {/* Campo: Nombre */}
        <div className="mb-4">
          <label
            htmlFor="nombre"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Nombre de la película *
          </label>
          <input
            ref={nombreRef}
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            autoComplete="off"
            aria-invalid={!!errors.nombre}
            aria-describedby={errors.nombre ? "nombre-error" : undefined}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.nombre ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ejemplo: El sexto sentido"
          />
          {errors.nombre && (
            <p id="nombre-error" className="mt-1 text-sm text-red-600">
              {errors.nombre}
            </p>
          )}
        </div>

        {/* Campo: Director */}
        <div className="mb-4">
          <label
            htmlFor="director"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Director *
          </label>
          <input
            ref={directorRef}
            type="text"
            id="director"
            name="director"
            value={formData.director}
            onChange={handleChange}
            required
            autoComplete="off"
            aria-invalid={!!errors.director}
            aria-describedby={errors.director ? "director-error" : undefined}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.director ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ejemplo: M. Night Shyamalan"
          />
          {errors.director && (
            <p id="director-error" className="mt-1 text-sm text-red-600">
              {errors.director}
            </p>
          )}
        </div>

        {/* Campo: Clasificación */}
        <div className="mb-4">
          <label
            htmlFor="clasificacion"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Clasificación / Género *
          </label>
          <input
            ref={clasificacionRef}
            type="text"
            id="clasificacion"
            name="clasificacion"
            value={formData.clasificacion}
            onChange={handleChange}
            required
            autoComplete="off"
            aria-invalid={!!errors.clasificacion}
            aria-describedby={errors.clasificacion ? "clasificacion-error" : undefined}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.clasificacion ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ejemplo: Drama / Suspense"
          />
          {errors.clasificacion && (
            <p id="clasificacion-error" className="mt-1 text-sm text-red-600">
              {errors.clasificacion}
            </p>
          )}
        </div>

        {/* Campo: Recaudación */}
        <div className="mb-4">
          <label
            htmlFor="recaudacion"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Recaudación
          </label>
          <input
            type="text"
            id="recaudacion"
            name="recaudacion"
            value={formData.recaudacion}
            onChange={handleChange}
            autoComplete="off"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ejemplo: $672 millones"
          />
          <p className="mt-1 text-xs text-gray-500">Campo opcional</p>
        </div>

        {/* Campo: Nota */}
        <div className="mb-4">
          <label
            htmlFor="nota"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Nota (1-10) *
          </label>
          <input
            ref={notaRef}
            type="number"
            id="nota"
            name="nota"
            value={formData.nota}
            onChange={handleChange}
            required
            min="1"
            max="10"
            step="0.1"
            aria-invalid={!!errors.nota}
            aria-describedby={errors.nota ? "nota-error" : undefined}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.nota ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.nota && (
            <p id="nota-error" className="mt-1 text-sm text-red-600">
              {errors.nota}
            </p>
          )}
        </div>

        {/* Campo: Cartelera (URL) */}
        <div className="mb-6">
          <label
            htmlFor="cartelera"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            URL de la Cartelera *
          </label>
          <input
            ref={carteleraRef}
            type="url"
            id="cartelera"
            name="cartelera"
            value={formData.cartelera}
            onChange={handleChange}
            required
            autoComplete="url"
            aria-invalid={!!errors.cartelera}
            aria-describedby={errors.cartelera ? "cartelera-error" : undefined}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.cartelera ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="https://ejemplo.com/imagen.jpg"
          />
          {errors.cartelera && (
            <p id="cartelera-error" className="mt-1 text-sm text-red-600">
              {errors.cartelera}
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
          Añadir Película
        </button>
      </form>
    </div>
  );
}

export default FormularioPeliculaControlado;
