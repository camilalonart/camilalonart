import type { Locale } from '@/i18n/routing';

interface EverydayCopy {
  seoTitle: string;
  seoDescription: string;
  title: string;
  titleFirst: string;
  titleSecond: string;
  eyebrow: string;
  introduction: string;
  home: string;
  navigation: string;
  skipToContent: string;
  explore: string;
  collections: string;
  collectionIntro: string;
  viewCollection: string;
  backToCollections: string;
  emptyTitle: string;
  emptyDescription: string;
  fallbackAlt: string;
  photograph: string;
  photographs: string;
  openPhoto: string;
  close: string;
  previousPhoto: string;
  nextPhoto: string;
  previousCollection: string;
  nextCollection: string;
  gallery: string;
  of: string;
}

export const everydayCopy: Record<Locale, EverydayCopy> = {
  en: {
    seoTitle: 'Everyday Photography | Camila Londoño',
    seoDescription: 'Explore personal photography collections by Camila Londoño. A closer look at the light, textures and small details of everyday life.',
    title: 'Everyday photography',
    titleFirst: 'Everyday',
    titleSecond: 'photography',
    eyebrow: 'A personal photographic journal',
    introduction: 'A pause, a little light, something worth noticing. Photographs of the everyday, seen a little closer.',
    home: 'Home',
    navigation: 'Everyday photography navigation',
    skipToContent: 'Skip to content',
    explore: 'Explore the collections',
    collections: 'Collections',
    collectionIntro: 'Small stories, one photograph at a time.',
    viewCollection: 'View collection',
    backToCollections: 'All collections',
    emptyTitle: 'A little pause.',
    emptyDescription: 'New photographs will find a home here soon. Thank you for stopping by.',
    fallbackAlt: 'A purple wildflower among green leaves and blades of grass.',
    photograph: 'photograph',
    photographs: 'photographs',
    openPhoto: 'View photograph',
    close: 'Close photograph',
    previousPhoto: 'Previous photograph',
    nextPhoto: 'Next photograph',
    previousCollection: 'Previous collection',
    nextCollection: 'Next collection',
    gallery: 'Photographs',
    of: 'of',
  },
  es: {
    seoTitle: 'Fotografía cotidiana | Camila Londoño',
    seoDescription: 'Explora las colecciones personales de fotografía de Camila Londoño. Una mirada cercana a la luz, las texturas y los pequeños detalles de lo cotidiano.',
    title: 'Fotografía cotidiana',
    titleFirst: 'Fotografía',
    titleSecond: 'cotidiana',
    eyebrow: 'Un diario fotográfico personal',
    introduction: 'Una pausa, un poco de luz, algo que merece una mirada. Fotografías de lo cotidiano, vistas un poco más de cerca.',
    home: 'Inicio',
    navigation: 'Navegación de fotografía cotidiana',
    skipToContent: 'Saltar al contenido',
    explore: 'Explorar las colecciones',
    collections: 'Colecciones',
    collectionIntro: 'Pequeñas historias, una fotografía a la vez.',
    viewCollection: 'Ver colección',
    backToCollections: 'Todas las colecciones',
    emptyTitle: 'Una pequeña pausa.',
    emptyDescription: 'Pronto habrá nuevas fotografías por aquí. Gracias por pasar.',
    fallbackAlt: 'Una flor silvestre morada entre hojas verdes y briznas de hierba.',
    photograph: 'fotografía',
    photographs: 'fotografías',
    openPhoto: 'Ver fotografía',
    close: 'Cerrar fotografía',
    previousPhoto: 'Fotografía anterior',
    nextPhoto: 'Fotografía siguiente',
    previousCollection: 'Colección anterior',
    nextCollection: 'Colección siguiente',
    gallery: 'Fotografías',
    of: 'de',
  },
};
