import generated from './designProjects.generated.json';
import { uxuiProjects } from './uxuiProjects';
import { designServices, type DesignServiceId } from './designServices';
import type { DesignCaseStudy, DesignText } from './designCaseStudy';

export type { DesignText } from './designCaseStudy';
/** Source contract for each project.json; the generator validates every field. */
export interface DesignProjectSource {
  published: boolean;
  title: DesignText;
  description: DesignText;
  order: number;
  cover?: string;
  location?: DesignText;
  date?: string;
  photos?: Record<string, { alt: DesignText; caption?: DesignText }>;
  caseStudy?: DesignCaseStudy | null;
}
export interface DesignPhoto {
  src: string;
  alt: DesignText;
  width: number;
  height: number;
  caption: DesignText | null;
}
export interface DesignProject {
  category: DesignServiceId;
  slug: string;
  title: DesignText;
  description: DesignText;
  order: number;
  location: DesignText | null;
  date: string | null;
  cover: DesignPhoto;
  photos: DesignPhoto[];
  caseStudy?: DesignCaseStudy | null;
}

export const EMPTY_DESIGN_SLUG = '__empty';
const newProjects = generated.projects as DesignProject[];
const existingProjects: DesignProject[] = uxuiProjects.map((project, index) => {
  const images = generated.legacy.find(item => item.id === project.id);
  if (!images || images.photos.length !== project.imageCount) {
    throw new Error(`Regenerate design projects: missing or mismatched images for ${project.id}`);
  }
  return {
    category: 'ux', slug: project.id.toLowerCase(), title: { en: project.id, es: project.id },
    description: {
      en: project.descriptionEn || project.id,
      es: project.descriptionEs || project.id,
    },
    order: index, location: null, date: null, cover: images.cover, photos: images.photos,
    ...(project.caseStudy ? { caseStudy: project.caseStudy } : {}),
  };
});
export const designProjects: DesignProject[] = [...existingProjects, ...newProjects];
export const projectsForCategory = (category: DesignServiceId) => designProjects.filter(project => project.category === category);
export const designCategoryPath = (category: DesignServiceId) => designServices.find(service => service.id === category)!.href;
export const designGalleryPath = (category: DesignServiceId) => `${designCategoryPath(category)}projects/`;
export const designProjectPath = (project: DesignProject) => `${designGalleryPath(project.category)}${project.slug}/`;
export const findDesignProject = (category: DesignServiceId, slug: string) => projectsForCategory(category).find(project => project.slug === slug);
export const designStaticParams = (category: DesignServiceId) => {
  const projects = projectsForCategory(category);
  return projects.length ? projects.map(project => ({ slug: project.slug })) : [{ slug: EMPTY_DESIGN_SLUG }];
};
