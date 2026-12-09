import type { Locale } from '@/i18n/routing';
import { eventPhotography } from './eventPhotography';

export type PhotographyServiceId = 'wedding-couples' | 'pets' | 'family-maternity' | 'headshots' | 'events';

interface ServiceCopy {
  title: string;
  category: string;
  description: string;
  imageAlt: string;
}

interface DirectoryCopy {
  navigation: string;
  home: string;
  allPhotography: string;
  photography: string;
  contactNav: string;
  menu: string;
  eyebrow: string;
  title: string;
  introduction: string;
  explore: string;
  heroAlt: string;
  heroCaption: string;
  servicesLabel: string;
  servicesTitle: string;
  servicesIntro: string;
  serviceAction: string;
  galleryAction: string;
  contactTitle: string;
  contactDescription: string;
  contactAction: string;
  email: {
    title: string;
    description: string;
    subject: string;
    app: string;
    gmail: string;
    copy: string;
    copied: string;
    copyFailed: string;
    newTab: string;
    close: string;
  };
  services: Record<PhotographyServiceId, ServiceCopy>;
}

export const photographyDirectoryCopy: Record<Locale, DirectoryCopy> = {
  en: {
    navigation: 'Photography navigation',
    home: 'Home',
    allPhotography: 'All photography',
    photography: 'Photography',
    contactNav: 'Get in touch',
    menu: 'Menu',
    eyebrow: 'Photography by Camila Londoño · Vancouver, BC',
    title: 'More than a photograph.',
    introduction: 'The way you hold each other. That wonderfully unruly pet. A new chapter, or simply you. I bring an artist’s eye to the things that make your life yours.',
    explore: 'Discover your session',
    heroAlt: 'Wedding photography by Camila Londoño',
    heroCaption: 'Weddings & couples',
    servicesLabel: 'Photography services',
    servicesTitle: 'Every connection, a different story.',
    servicesIntro: 'Some moments call for celebration. Others deserve to be noticed. Find a session that feels like you.',
    serviceAction: 'Discover the session',
    galleryAction: 'See the photographs',
    contactTitle: 'It starts with a conversation.',
    contactDescription: 'A date, a place, someone you love, or an idea you’re still finding words for. Tell me a little about it, and we’ll figure out the photographs together.',
    contactAction: 'Email Camila',
    email: {
      title: 'Tell me what you have in mind.',
      description: 'Choose where to write, or copy my address. Share your idea, your location and a date if you have one.',
      subject: 'Let’s plan a photography session',
      app: 'Open my email app',
      gmail: 'Write in Gmail',
      copy: 'Copy email address',
      copied: 'Email address copied.',
      copyFailed: 'Copying isn’t available in this browser. Select the address above and copy it manually.',
      newTab: 'opens in a new tab',
      close: 'Close',
    },
    services: {
      'wedding-couples': {
        title: 'Weddings & couples',
        category: 'For the way you love',
        description: 'The big yes, the nervous laugh, the hand you reach for without thinking. Wedding and couple photographs that hold on to what it felt like to be there.',
        imageAlt: 'A photograph from the weddings and couples collection',
      },
      pets: {
        title: 'Pets',
        category: 'Very loved. Entirely themselves.',
        description: 'The head tilt. The happy chaos. Your favourite little shadow. At home or out exploring, we follow their lead and make room for you in the frame, too.',
        imageAlt: 'Pet portrait by Camila Londoño',
      },
      'family-maternity': {
        title: 'Family & maternity',
        category: 'Before this chapter becomes the next',
        description: 'Waiting for someone new. Tiny fingers wrapped around yours. The beautiful tangle of being a family. A little space to slow down and be in the picture together.',
        imageAlt: 'Baby photograph from the family and maternity collection',
      },
      headshots: {
        title: 'Headshots',
        category: 'A first impression that feels like you',
        description: 'For the work you do and the places you’re going. Thoughtful portraits for your profile, your business or your next step: polished, personal, unmistakably you.',
        imageAlt: 'Professional headshot by Camila Londoño',
      },
      events: eventPhotography.directory.en,
    },
  },
  es: {
    navigation: 'Navegación de fotografía',
    home: 'Inicio',
    allPhotography: 'Toda la fotografía',
    photography: 'Fotografía',
    contactNav: 'Hablemos',
    menu: 'Menú',
    eyebrow: 'Fotografía por Camila Londoño · Vancouver, BC',
    title: 'Más que una fotografía.',
    introduction: 'Su forma de abrazarse. Esa mascota que siempre te hace reír. Una nueva etapa, o simplemente tú. Miro con ojos de artista eso que hace que tu vida sea tan tuya.',
    explore: 'Descubre tu sesión',
    heroAlt: 'Fotografía de bodas de Camila Londoño',
    heroCaption: 'Bodas y parejas',
    servicesLabel: 'Servicios de fotografía',
    servicesTitle: 'Cada vínculo tiene su historia.',
    servicesIntro: 'Hay momentos para celebrar y otros que merecen una pausa. Encuentra una sesión que tenga algo de ti.',
    serviceAction: 'Conoce la sesión',
    galleryAction: 'Mira las fotografías',
    contactTitle: 'Todo empieza por una conversación.',
    contactDescription: 'Una fecha, un lugar, alguien que quieres… o una idea que todavía no sabes cómo explicar. Cuéntame un poquito y le damos forma juntos.',
    contactAction: 'Escribir a Camila',
    email: {
      title: 'Cuéntame qué tienes en mente.',
      description: 'Elige desde dónde escribir o copia mi correo. Cuéntame tu idea, dónde sería la sesión y una fecha si ya la tienes.',
      subject: 'Planeemos una sesión de fotografía',
      app: 'Abrir mi aplicación de correo',
      gmail: 'Escribir desde Gmail',
      copy: 'Copiar correo',
      copied: 'Correo copiado.',
      copyFailed: 'Este navegador no permite copiar el correo automáticamente. Selecciona la dirección de arriba y cópiala manualmente.',
      newTab: 'se abre en una pestaña nueva',
      close: 'Cerrar',
    },
    services: {
      'wedding-couples': {
        title: 'Bodas y parejas',
        category: 'Por esa forma de quererse',
        description: 'El gran sí, la risa nerviosa, esa mano que buscas sin pensarlo. Fotografías de bodas y parejas para recordar no solo cómo se veía ese día, sino cómo se sentía.',
        imageAlt: 'Una fotografía de la colección de bodas y parejas',
      },
      pets: {
        title: 'Mascotas',
        category: 'Tan queridos. Tan ellos.',
        description: 'La cabeza de lado. La felicidad sin filtro. Esa sombra que te sigue a todas partes. En casa o de paseo, seguimos su ritmo; tú también tienes un lugar en la foto.',
        imageAlt: 'Retrato de una mascota por Camila Londoño',
      },
      'family-maternity': {
        title: 'Familia y maternidad',
        category: 'Antes de que esta etapa sea otra',
        description: 'Esperar a alguien nuevo. Sus deditos alrededor de los tuyos. El hermoso enredo de ser familia. Un ratito para bajar el ritmo y salir juntos en la foto.',
        imageAlt: 'Fotografía de un bebé de la colección de familia y maternidad',
      },
      headshots: {
        title: 'Retratos profesionales',
        category: 'Que tu primera impresión hable de ti',
        description: 'Para lo que haces y lo que viene. Retratos para tu perfil, tu negocio o tu próximo paso: una imagen cuidada en la que sigas reconociéndote.',
        imageAlt: 'Retrato profesional por Camila Londoño',
      },
      events: eventPhotography.directory.es,
    },
  },
};

export interface PhotographyDirectoryService {
  id: PhotographyServiceId;
  image: string;
  imagePosition: string;
  accent: string;
}

export const photographyDirectoryServices: readonly PhotographyDirectoryService[] = [
  {
    id: 'wedding-couples',
    image: '/images/wedding/A7T00021.webp',
    imagePosition: 'center',
    accent: '#663744',
  },
  {
    id: 'pets',
    image: '/images/pets/A7T05223-horizontal.webp',
    imagePosition: 'center',
    accent: '#914C32',
  },
  {
    id: 'family-maternity',
    image: '/images/family/baby/A7T03164.webp',
    imagePosition: 'center',
    accent: '#695747',
  },
  {
    id: 'headshots',
    image: '/images/headshots/A7T01707.webp',
    imagePosition: 'center 25%',
    accent: '#292D31',
  },
  {
    id: 'events',
    image: eventPhotography.hero.src,
    imagePosition: eventPhotography.hero.position ?? 'center',
    accent: '#683d5c',
  },
];

export const photographyDirectoryHero = '/images/wedding/A7T09955-2.webp';
