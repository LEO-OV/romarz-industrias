interface TimelineEntry {
  year: number;
  projects: readonly string[];
}

// Selección del listado cronológico de las páginas 7–8 del portafolio.
export const timeline: readonly TimelineEntry[] = [
  { year: 2019, projects: ['BMW Asociación', 'SAP', 'Perkins & Will', 'IEnova'] },
  { year: 2020, projects: ['EY Antara', 'DuPont', "L'Oréal", 'Givaudan'] },
  { year: 2021, projects: ['Hornbeck', 'Torre Médica Tlaxcala', 'Central de Mezclas Cuidarte', 'Penthouse Bioparque'] },
  { year: 2022, projects: ['HKS', "Il'Canto", 'FSL Abogados', 'CF Actinver Villahermosa'] },
  { year: 2023, projects: ['BOA Arcos Bosques', 'CF Actinver Tuxtla Gutiérrez', 'Physio Alive WTC', 'Tec de Monterrey Santa Fe'] },
  { year: 2024, projects: ['KL Abogados Arcos Bosques', 'Palacio Municipal Hueyapan', 'Woodside Tamaulipas', 'CF Actinver Guadalajara'] },
  { year: 2025, projects: ['Woodside Antara', 'Novartis Torre Aleph', 'CF Actinver Tlaquepaque', 'CA Actinver Puebla'] },
  { year: 2026, projects: ['Ampliación CF Actinver Montes Urales', 'Vertiv Academy', 'Vertiv Kanzas', 'Residencial del Nogal'] },
];
