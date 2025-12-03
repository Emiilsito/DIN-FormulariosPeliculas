/**
 * Panel de administración (Admin).
 *
 * Componente funcional que renderiza un encabezado y una descripción
 * indicando el lugar donde se mostrarían las herramientas de administración.
 *
 * @component
 * @returns {JSX.Element} Fragmento que contiene el título y el texto descriptivo del panel de administración.
 */
function Admin() {
  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Panel de Administración</h2>
      <p>Aquí irían las herramientas de administración.</p>
    </>
  );
}
export default Admin;