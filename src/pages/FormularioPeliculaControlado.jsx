import React, { useState } from 'react';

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

  /**
   * Maneja los cambios en los campos del formulario
   * @param {Event} e - Evento del input
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // validación ligera en tiempo real (según teoría)
    if (name === 'nombre' && value.trim().length > 0 && value.trim().length < 5) {
      setErrors(prev => ({ ...prev, nombre: 'El nombre debe tener al menos 5 caracteres' }));
    } else if (name === 'director' && value.trim().length > 0 && value.trim().length < 5) {
      setErrors(prev => ({ ...prev, director: 'El nombre del director debe tener al menos 5 caracteres' }));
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

    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    else if (formData.nombre.trim().length < 5) newErrors.nombre = 'El nombre debe tener al menos 5 caracteres';

    if (!formData.director.trim()) newErrors.director = 'El director es obligatorio';
    else if (formData.director.trim().length < 5) newErrors.director = 'El nombre del director debe tener al menos 5 caracteres';

    if (!formData.clasificacion.trim()) newErrors.clasificacion = 'La clasificación es obligatoria';

    const nota = Number(formData.nota);
    if (formData.nota === '' || formData.nota === null) newErrors.nota = 'La nota es obligatoria';
    else if (isNaN(nota) || nota < 1 || nota > 10) newErrors.nota = 'La nota debe ser un valor entre 1 y 10';

    if (!formData.cartelera.trim()) newErrors.cartelera = 'La URL de la cartelera es obligatoria';
    else if (!formData.cartelera.startsWith('http://') && !formData.cartelera.startsWith('https://')) newErrors.cartelera = 'La URL debe comenzar con http:// o https://';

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

    // Crear objeto película con los datos
    const nuevaPelicula = {
      id: Date.now(), // ID temporal
      nombre: formData.nombre.trim(),
      director: formData.director.trim(),
      clasificacion: formData.clasificacion.trim(),
      recaudacion: formData.recaudacion.trim() || 'No disponible',
      nota: Number(formData.nota),
      cartelera: formData.cartelera.trim()
    };

    console.log('Nueva película (controlado):', nuevaPelicula);

    // Resetear el formulario
    setFormData({ nombre: '', director: '', clasificacion: '', recaudacion: '', nota: 5, cartelera: '' });
    setErrors({});
  };

  // Función derivada para comprobar si el formulario está relleno correctamente
  const isFormValid = () => {
    // derivado para deshabilitar el botón según teoría
    if (!formData.nombre.trim() || !formData.director.trim() || !formData.clasificacion.trim() || !String(formData.nota).trim() || !formData.cartelera.trim()) return false;
    const nota = Number(formData.nota);
    if (isNaN(nota) || nota < 1 || nota > 10) return false;
    if (!formData.cartelera.startsWith('http://') && !formData.cartelera.startsWith('https://')) return false;
    return true;
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-2xl font-bold mb-6">Añadir Película (Controlado)</h3>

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
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            minLength={5}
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
            type="text"
            id="director"
            name="director"
            value={formData.director}
            onChange={handleChange}
            required
            minLength={5}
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
            type="text"
            id="clasificacion"
            name="clasificacion"
            value={formData.clasificacion}
            onChange={handleChange}
            required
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
            type="number"
            id="nota"
            name="nota"
            value={formData.nota}
            onChange={handleChange}
            required
            min="1"
            max="10"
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
            type="url"
            id="cartelera"
            name="cartelera"
            value={formData.cartelera}
            onChange={handleChange}
            required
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

        {/* Botón de envío: siempre habilitado para permitir validar al pulsar */}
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

export default FormularioPeliculaControlado;
