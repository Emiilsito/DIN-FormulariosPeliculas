
/**
 * List component — renders an accessible card for a performer.
 *
 * @param {Object} props - Component props.
 * @param {string} props.foto - URL of the performer's image.
 * @param {string} props.nombre - Performer name; used in the heading and aria-label.
 * @param {boolean} [props.esNota10=false] - When true, highlights the performer as featured and appends a descriptor to the aria-label.
 * @param {import('react').ReactNode} [props.children] - Description or biography content rendered in the visible paragraph and mirrored in a visually-hidden figcaption for assistive technology.
 * @returns {JSX.Element} An accessible article element (keyboard-focusable) containing a figure with image and figcaption, a header with a heading, and a descriptive paragraph.
 *
 * Accessibility notes:
 * - The article uses tabIndex="0" to be keyboard-focusable.
 * - aria-label is derived from `nombre` and `esNota10`.
 * - The image includes descriptive alt text and lazy loading.
 * - A visually-hidden figcaption (`sr-only`) provides the same content for screen readers.
 *
 * Example:
 * <List foto="/path/to.jpg" nombre="Actor Name" esNota10>
 *   Short biography or description here.
 * </List>
 */

function List(props) {
    const { foto, nombre, esNota10 } = props;
    return (
        <article
            tabIndex={0} /* Permite navegar con Tab */
            className="flex flex-col items-start gap-3 p-4 rounded-lg bg-[linear-gradient(0deg,rgba(247,247,247,1)_0%,rgba(247,247,247,1)_100%)] shadow-md hover:shadow-lg transition-shadow duration-300"
            aria-label={`${nombre}${esNota10 ? ', intérprete en película destacada' : ''}`}
        >
            {/* Imagen del intérprete con figcaption oculto para lectores de pantalla */}
            <figure className="w-full aspect-square rounded-lg bg-gray-100 overflow-hidden">
                <img
                    src={foto}
                    alt={`Foto de ${nombre}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                />
                <figcaption className="sr-only">{props.children}</figcaption>
            </figure>

            <header>
                <h2
                    className={`text-(--heading-h5-font-size) font-(--heading-h5-font-weight) leading-(--heading-h5-line-height) ${
                    esNota10 ? "text-red-600" : "text-gray-800"
                    }`}
                >
                    {/* Nombre del intérprete */}
                    <strong>{nombre}</strong>
                    {esNota10 && <em> – Intérprete en película destacada</em>}
                </h2>
            </header>
            {/* Biografía o descripción */}
            <p className="text-(--body-text-font-size) leading-(--body-text-line-height)">
                {props.children}
            </p>
        </article>

    );
}

export default List;


