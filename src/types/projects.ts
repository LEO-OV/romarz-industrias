import type { ImageMetadata } from 'astro';

export type ProjectCategory = 'Corporativo' | 'Comercial' | 'Residencial' | 'Médico';

export interface Project {
  slug: string;
  title: string;
  client?: string;
  category: ProjectCategory;
  year?: number;
  location?: string;
  areaM2?: number;
  description?: string;
  cover?: ImageMetadata;
  gallery?: readonly { image: ImageMetadata; alt: string }[];
  featuredOrder?: number;
}
