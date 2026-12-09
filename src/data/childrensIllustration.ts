import type { Locale } from '@/i18n/routing';
import { illustrationBooks } from './illustrationBooks';
import { buildIllustrationProjects } from './illustrationCatalog';
export type { IllustrationProject, IllustrationImage } from './illustrationCatalog';
export const illustrationProjects = buildIllustrationProjects(illustrationBooks);

export const illustrationPath = '/my-art/childrens-book-illustrations';
export const EMPTY_ILLUSTRATION_SLUG = '__empty';
export const illustrationProjectPath = (id: string) => `${illustrationPath}/${id}/`;

export function illustrationSeoForPath(path: string, locale: Locale) {
  const clean = path.replace(/\/$/, '');
  if (clean === illustrationPath || (clean === `${illustrationPath}/${EMPTY_ILLUSTRATION_SLUG}` && !illustrationProjects.length)) return illustrationSeo[locale];
  const project = illustrationProjects.find(book => clean === `${illustrationPath}/${book.id}`);
  return project ? { title: `${project.title[locale]} | Camila Londoño`, description: project.description[locale] } : undefined;
}

export const illustrationSeo: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'Children’s Book Illustrations | Camila Londoño',
    description: 'Children’s book illustration by Camila Londoño: picture books, illustrated stories and character design. Explore each project and discuss a new story.',
  },
  es: {
    title: 'Ilustración de libros infantiles | Camila Londoño',
    description: 'Ilustración infantil de Camila Londoño: libros álbum, historias ilustradas y diseño de personajes. Explora cada proyecto y conversemos sobre una nueva historia.',
  },
};

export const illustrationCopy = {
  en: {
    navigation: 'Illustration navigation',
    home: 'Back to home',
    studio: 'Camila Londoño',
    studioLabel: 'Illustration',
    work: 'The portfolio',
    contact: 'Let’s talk',
    eyebrow: 'Children’s book illustrations',
    title: 'Small pages.',
    titleAccent: 'Big possibilities.',
    intro: 'A place for curious characters, little discoveries, and stories that grow beyond the page.',
    invitation: 'Have a story in mind? Let’s imagine its world together.',
    explore: 'Explore this chapter',
    decoration: 'A little paper world',
    decorationNote: 'Decorative design, not a book project.',
    chapter: '01 / The story so far',
    projectsTitle: 'Stories in pictures',
    projectsIntro: 'Illustration projects and personal explorations, with a closer look at the images and the story behind each one.',
    emptyLabel: 'Portfolio in preparation',
    emptyTitle: 'A new chapter is taking shape.',
    emptyText: 'There are no children’s book projects published here yet. This space is being prepared for illustrations, character studies, and the stories behind them.',
    emptyNote: 'Come back for the first pages, or get in touch about a project.',
    personal: 'Personal exploration',
    commissioned: 'Commissioned project',
    role: 'Role',
    credits: 'Credits',
    year: 'Year',
    contactChapter: '04 / Your next story',
    contactTitle: 'It starts with a little “what if?”',
    contactText: 'For a picture book, a character, or an idea still finding its shape: tell me what you’re imagining, who it’s for, and your timeline.',
    emailLabel: 'Tell me about your story',
    emailSubject: 'Children’s book illustration inquiry',
    footer: 'Art, imagination, and a little curiosity.',
  },
  es: {
    navigation: 'Navegación de ilustración',
    home: 'Volver al inicio',
    studio: 'Camila Londoño',
    studioLabel: 'Ilustración',
    work: 'El portafolio',
    contact: 'Conversemos',
    eyebrow: 'Ilustración de libros infantiles',
    title: 'Pequeñas páginas.',
    titleAccent: 'Grandes posibilidades.',
    intro: 'Un lugar para personajes curiosos, pequeños descubrimientos e historias que crecen más allá de la página.',
    invitation: '¿Tienes una historia en mente? Imaginemos su mundo juntos.',
    explore: 'Explora este capítulo',
    decoration: 'Un pequeño mundo de papel',
    decorationNote: 'Diseño decorativo, no un proyecto de libro.',
    chapter: '01 / La historia hasta ahora',
    projectsTitle: 'Historias en imágenes',
    projectsIntro: 'Proyectos de ilustración y exploraciones personales, con una mirada a las imágenes y a la historia detrás de cada uno.',
    emptyLabel: 'Portafolio en preparación',
    emptyTitle: 'Un nuevo capítulo está tomando forma.',
    emptyText: 'Todavía no hay proyectos de libros infantiles publicados aquí. Este espacio se está preparando para ilustraciones, estudios de personajes y las historias que los acompañan.',
    emptyNote: 'Vuelve para descubrir las primeras páginas o escríbeme sobre un proyecto.',
    personal: 'Exploración personal',
    commissioned: 'Proyecto por encargo',
    role: 'Rol',
    credits: 'Créditos',
    year: 'Año',
    contactChapter: '04 / Tu próxima historia',
    contactTitle: 'Todo empieza con un pequeño «¿y si…?»',
    contactText: 'Para un libro álbum, un personaje o una idea que apenas toma forma: cuéntame qué imaginas, para quién es y qué plazos tienes en mente.',
    emailLabel: 'Cuéntame tu historia',
    emailSubject: 'Consulta sobre ilustración de libros infantiles',
    footer: 'Arte, imaginación y un poquito de curiosidad.',
  },
} satisfies Record<Locale, Record<string, string>>;
