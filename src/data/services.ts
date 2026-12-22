interface Service {
  id: string;
  title: string;
  description: string;
}

export const services: readonly Service[] = [
  {
    id: 'llave-en-mano',
    title: 'Proyecto llave en mano',
    description: 'Del anteproyecto y los planos ejecutivos a las pruebas finales de instalaciones, la capacitación del personal y la entrega del proyecto completo.',
  },
  {
    id: 'obra-civil',
    title: 'Obra civil',
    description: 'Diseño y construcción de naves industriales, cimentaciones, estructuras de concreto y metal, oficinas, remodelaciones y acabados.',
  },
  {
    id: 'instalaciones',
    title: 'Instalaciones',
    description: 'Sistemas eléctricos de media y baja tensión, tableros, circuitos de fuerza y alumbrado, sistemas de aire, protección contra incendios y redes hidráulicas y de condensados.',
  },
  {
    id: 'interiores',
    title: 'Diseño de interiores',
    description: 'Planificación técnica, organización y decoración de espacios que combinan funcionalidad, confort y estética según las necesidades de sus usuarios.',
  },
];
