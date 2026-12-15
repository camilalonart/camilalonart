import { routeKey, type Locale } from '@/i18n/routing';

type SectionAvailability = {
  comingSoon: boolean;
  title: Record<Locale, string>;
  entryPath: string;
  paths: readonly { path: string; exact?: boolean }[];
};

// Edit only comingSoon to restore an original section. No content is deleted.
export const sectionAvailability = {
  eventPhotography: {
    comingSoon: true,
    title: { en: 'Event photography', es: 'Fotografía de eventos' },
    entryPath: '/photography/events/',
    paths: [{ path: '/photography/events' }],
  },
  artCollaborations: {
    comingSoon: true,
    title: { en: 'Art collaborations', es: 'Colaboraciones artísticas' },
    entryPath: '/art/collaborations/',
    paths: [{ path: '/art/collaborations' }],
  },
  uxUi: {
    comingSoon: true,
    title: { en: 'UX/UI design', es: 'Diseño UX/UI' },
    entryPath: '/creative-services/ux-ui-design/',
    paths: [{ path: '/creative-services/ux-ui-design' }],
  },
  tech: {
    comingSoon: true,
    title: { en: 'Tech & engineering', es: 'Tecnología e ingeniería' },
    entryPath: '/tech/engineering/',
    paths: [{ path: '/tech' }],
  },
  graphicRecording: {
    comingSoon: true,
    title: { en: 'Graphic recording', es: 'Relatoría gráfica' },
    entryPath: '/creative-services/graphic-recording/',
    paths: [{ path: '/creative-services/graphic-recording' }],
  },
  illustratedBooks: {
    comingSoon: true,
    title: { en: 'Illustrated books', es: 'Libros ilustrados' },
    entryPath: '/my-art/childrens-book-illustrations/',
    paths: [{ path: '/my-art/childrens-book-illustrations' }],
  },
  branding: {
    comingSoon: true,
    title: { en: 'Branding', es: 'Identidad de marca' },
    entryPath: '/creative-services/brand-identity/',
    paths: [{ path: '/creative-services/brand-identity' }],
  },
  design: {
    comingSoon: true,
    title: { en: 'Design', es: 'Diseño' },
    entryPath: '/creative-services/',
    // The directory and content-for-brands only; other services reopen independently.
    paths: [{ path: '/creative-services', exact: true }, { path: '/creative-services/brand-content' }],
  },
} satisfies Record<string, SectionAvailability>;

export type SectionId = keyof typeof sectionAvailability;

export const comingSoonCopy = {
  en: {
    heading: 'Coming soon',
    description: 'This space is taking shape. Thank you for being here while I prepare it.',
    home: 'Back to home',
    homeLabel: 'Camilalonart home',
    contact: 'Get in touch',
  },
  es: {
    heading: 'Próximamente',
    description: 'Este espacio está tomando forma. Gracias por estar aquí mientras lo preparo.',
    home: 'Volver al inicio',
    homeLabel: 'Inicio de Camilalonart',
    contact: 'Conversemos',
  },
} satisfies Record<Locale, Record<string, string>>;

export function getComingSoonSection(pathname: string): SectionId | undefined {
  const path = routeKey(pathname);
  return (Object.keys(sectionAvailability) as SectionId[]).find(id => {
    const section: SectionAvailability = sectionAvailability[id];
    return section.comingSoon && section.paths.some(route =>
      path === route.path || (!route.exact && path.startsWith(`${route.path}/`)));
  });
}

export function comingSoonMetadata(path: string, locale: Locale) {
  const section = getComingSoonSection(path);
  if (!section) return undefined;
  return {
    title: `${sectionAvailability[section].title[locale]}: ${comingSoonCopy[locale].heading}`,
    description: comingSoonCopy[locale].description,
  };
}
