import { generateMetadata } from '@/lib/seo';
import { localizedPath, type Locale } from '@/i18n/routing';
import { designServices, type DesignServiceId } from './designServices';
import { designGalleryPath, designProjectPath, projectsForCategory, findDesignProject, EMPTY_DESIGN_SLUG, type DesignProject } from './designProjects';

export function designProjectText(locale: Locale, category: DesignServiceId, project?: DesignProject) {
  const service = designServices.find(item => item.id === category)!;
  return {
    title: project?.title[locale] ?? `${service.title[locale]}: ${locale === 'es' ? 'Proyectos' : 'Projects'}`,
    description: project?.description[locale] ?? service.summary[locale],
  };
}

/** For the shared locale metadata registry; accepts an unprefixed route key. */
export function designProjectSeoForPath(path: string, locale: Locale) {
  const key = path.replace(/\/$/, '');
  for (const service of designServices) {
    const gallery = designGalleryPath(service.id).replace(/\/$/, '');
    if (key === gallery) return designProjectText(locale, service.id);
    if (key.startsWith(`${gallery}/`)) {
      const slug = key.slice(gallery.length + 1);
      const project = findDesignProject(service.id, slug);
      if (project || (slug === EMPTY_DESIGN_SLUG && !projectsForCategory(service.id).length)) {
        return designProjectText(locale, service.id, project);
      }
    }
  }
  return undefined;
}

export function designProjectMetadata(locale: Locale, category: DesignServiceId, project?: DesignProject) {
  const projects = projectsForCategory(category);
  const cover = project?.cover ?? projects[0]?.cover;
  return generateMetadata({
    ...designProjectText(locale, category, project),
    path: localizedPath(project ? designProjectPath(project) : designGalleryPath(category), locale),
    locale,
    noIndex: !project && projects.length === 0,
    ...(cover ? { images: [{ url: cover.src, alt: cover.alt[locale] }] } : {}),
  });
}
