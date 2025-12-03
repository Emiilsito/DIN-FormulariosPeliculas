

import List from '../components/List';

export default {
  title: 'Components/List',
  component: List,
  // tags: ['autodocs'],

};

export const Default = {  args: {
    foto: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Jodie_Foster-8667.jpg/500px-Jodie_Foster-8667.jpg',
    nombre: 'Nombre del Intérprete',
    esNota10: false,
    children: 'Breve biografía o descripción del intérprete.',
    //onClick: fn(),
  },
};

export const Destacado = {
  args: {
    foto: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Jodie_Foster-8667.jpg/500px-Jodie_Foster-8667.jpg',
    nombre: 'Nombre del Intérprete',
    esNota10: true,
    nombre: 'Intérprete Destacado',
  },
};

export const LargaDescripcion = {
  args: {
    foto: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Jodie_Foster-8667.jpg/500px-Jodie_Foster-8667.jpg',
    nombre: 'Nombre del Intérprete',
    esNota10: false,
    children:
      'Esta es una descripción más larga que permite ver cómo se comporta el componente cuando el contenido ocupa varias líneas. Contiene detalles, años de carrera y créditos importantes.',
  },
};

export const SinFoto = {
  args: {
    nombre: 'Nombre del Intérprete',
    foto: '',
    esNota10: false,
    children: 'Breve biografía o descripción del intérprete.',
  }
}
