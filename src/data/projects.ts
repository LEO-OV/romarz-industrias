import lorealCover from '../assets/images/proyecto_1.jpg';
import eyCover from '../assets/images/proyecto_2.jpg';
import actinverCover from '../assets/images/proyecto_3.jpg';
import type { Project, ProjectCategory } from '../types/projects';

export const projectCategories: readonly ProjectCategory[] = [
  'Corporativo', 'Comercial', 'Residencial', 'Médico',
];

// Agrupación editorial provisional por uso del espacio.
export const categoryLabels: Record<ProjectCategory, string> = {
  Corporativo: 'Oficinas',
  Comercial: 'Comercio',
  Residencial: 'Vivienda',
  Médico: 'Salud',
};

// Los datos técnicos siguen las fichas. La cronología del portafolio
// organiza algunas obras bajo años distintos y se conserva en timeline.ts.
export const projects: readonly Project[] = [
  { slug: 'sap', title: 'SAP', category: 'Corporativo', year: 2019, location: 'Monterrey', areaM2: 1650 },
  { slug: 'ienova', title: 'IEnova', category: 'Corporativo', year: 2019, location: 'CDMX', areaM2: 4900 },
  { slug: 'ey-antara', title: 'EY Antara', client: 'EY', category: 'Corporativo', year: 2020, location: 'CDMX', areaM2: 4101, featuredOrder: 2, cover: eyCover },
  { slug: 'loreal-torre-mitika', title: "L'Oréal — Torre Mitika", client: "L'Oréal", category: 'Corporativo', year: 2021, location: 'CDMX', areaM2: 6454.55, featuredOrder: 1, cover: lorealCover },
  { slug: 'end-to-end', title: 'End to End', category: 'Corporativo', year: 2021, location: 'CDMX', areaM2: 501.43 },
  { slug: 'hornbeck-miyana', title: 'Hornbeck Miyana', category: 'Corporativo', year: 2021, location: 'CDMX', areaM2: 204 },
  { slug: 'hks', title: 'HKS', category: 'Corporativo', year: 2022, location: 'CDMX', areaM2: 250 },
  { slug: 'il-canto', title: "Il'Canto", category: 'Comercial', year: 2022, location: 'CDMX', areaM2: 310 },
  { slug: 'fsl-abogados', title: 'FSL Abogados', category: 'Corporativo', year: 2022, location: 'CDMX', areaM2: 150 },
  { slug: 'cf-actinver-villahermosa', title: 'CF Actinver Villahermosa', category: 'Corporativo', year: 2023, location: 'Tabasco', areaM2: 130 },
  { slug: 'boa-arcos', title: 'BOA Arcos', category: 'Comercial', year: 2022, location: 'CDMX', areaM2: 120 },
  { slug: 'lk-abogados', title: 'LK Abogados', category: 'Corporativo', year: 2024, location: 'CDMX', areaM2: 100 },
  { slug: 'cf-actinver-tuxtla', title: 'CF Actinver Tuxtla', category: 'Corporativo', year: 2024, location: 'Chiapas', areaM2: 320 },
  { slug: 'cf-actinver-plaza-patria', title: 'CF Actinver Plaza Patria', category: 'Corporativo', year: 2024, location: 'Guadalajara', areaM2: 613.34 },
  { slug: 'ca-actinver-santa-catarina', title: 'CA Actinver Santa Catarina', category: 'Corporativo', year: 2025, location: 'Monterrey', areaM2: 102 },
  { slug: 'cf-actinver-tlaquepaque', title: 'CF Actinver Tlaquepaque', category: 'Corporativo', year: 2025, location: 'Guadalajara', areaM2: 217.21 },
  { slug: 'ca-actinver-plaza-punta', title: 'CA Actinver Plaza Punta', category: 'Corporativo', year: 2025, location: 'Puebla', areaM2: 221.62 },
  { slug: 'ampliacion-cf-actinver-montes-urales', title: 'Ampliación CF Actinver Montes Urales', client: 'Actinver', category: 'Corporativo', year: 2026, location: 'CDMX', areaM2: 1319, featuredOrder: 3, cover: actinverCover },
  { slug: 'vertiv-kansas', title: 'Vertiv Kansas', category: 'Corporativo', year: 2026, location: 'CDMX', areaM2: 1275.59 },
  { slug: 'penthouse-bioparque', title: 'Penthouse Bioparque', category: 'Residencial', featuredOrder: 4 },
  { slug: 'torre-medica-tlaxcala', title: 'Torre Médica Tlaxcala', category: 'Médico', year: 2022, location: 'Hipódromo, CDMX', areaM2: 250, featuredOrder: 5 },
  { slug: 'proyecto-cuidarte-central-de-mezclas', title: 'Proyecto Cuidarte Central de Mezclas', category: 'Médico', year: 2022, location: 'Guanajuato', areaM2: 200 },
];

export const catalogProjects = [...projects].sort((a, b) =>
  (b.year ?? 0) - (a.year ?? 0) || (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (b.featuredOrder ?? Number.MAX_SAFE_INTEGER)
);

export const featuredProjects = projects
  .filter((project): project is Project & { featuredOrder: number } => project.featuredOrder !== undefined)
  .sort((first, second) => first.featuredOrder - second.featuredOrder);

const areaFormatter = new Intl.NumberFormat('es-MX');

export function formatProjectArea(areaM2: number) {
  return `${areaFormatter.format(areaM2)} m²`;
}
