import type { Locale } from '@/i18n/routing';

export type DesignServiceId = 'branding' | 'content' | 'ux';
type Localized<T> = Record<Locale, T>;

interface DesignService {
  id: DesignServiceId;
  href: string;
  number: string;
  title: Localized<string>;
  summary: Localized<string>;
  headline: Localized<string>;
  description: Localized<string>;
  deliverables: Localized<string[]>;
  prompts: Localized<string[]>;
}

export const designServices: DesignService[] = [
  {
    id: 'branding',
    href: '/creative-services/brand-identity/',
    number: '01',
    title: { en: 'Branding', es: 'Branding' },
    summary: { en: 'A visual identity that feels like your brand, everywhere it appears.', es: 'Una identidad visual que se sienta como tu marca, donde sea que aparezca.' },
    headline: { en: 'Make your brand feel like you.', es: 'Que tu marca se sienta como tú.' },
    description: {
      en: 'From a first idea to a visual language: let’s shape how your brand looks, feels and connects with people. A new identity or a thoughtful refresh, built around what makes your project different.',
      es: 'De una primera idea a un lenguaje visual: demos forma a cómo se ve, se siente y conecta tu marca. Una identidad nueva o una renovación pensada desde lo que hace diferente a tu proyecto.',
    },
    deliverables: {
      en: ['Visual direction and moodboards', 'Logo and visual identity', 'Colour palette and typography', 'Brand guidelines and everyday applications'],
      es: ['Dirección visual y moodboards', 'Logotipo e identidad visual', 'Paleta de color y tipografía', 'Guía de marca y aplicaciones para el día a día'],
    },
    prompts: {
      en: ['Your brand, audience and what makes it different', 'A new identity or a refresh of an existing brand', 'Where the identity will be used', 'Your timeline and references'],
      es: ['Tu marca, su público y lo que la hace diferente', 'Una identidad nueva o la renovación de una marca existente', 'Dónde vas a usar la identidad', 'Tus fechas y referencias'],
    },
  },
  {
    id: 'content',
    href: '/creative-services/brand-content/',
    number: '02',
    title: { en: 'Content for brands', es: 'Contenido para marcas' },
    summary: { en: 'Photography, visual stories and digital pieces with a shared point of view.', es: 'Fotografía, historias visuales y piezas digitales con una misma intención.' },
    headline: { en: 'Give your brand something to say.', es: 'Historias que se sienten como tu marca.' },
    description: {
      en: 'Turn your brand’s personality into content people can recognise. We can bring together creative direction, photography and designed pieces for your social channels, website or next launch.',
      es: 'Transforma la personalidad de tu marca en contenido reconocible. Podemos combinar dirección creativa, fotografía y piezas de diseño para tus redes, tu web o tu próximo lanzamiento.',
    },
    deliverables: {
      en: ['Creative concepts and visual direction', 'Brand and product photography', 'Social posts, carousels and reusable templates', 'Visual assets for websites and launches'],
      es: ['Conceptos creativos y dirección visual', 'Fotografía de marca y producto', 'Publicaciones, carruseles y plantillas reutilizables', 'Piezas visuales para sitios web y lanzamientos'],
    },
    prompts: {
      en: ['Your brand and the story you want to tell', 'Your audience, channels and preferred formats', 'The products, people or spaces to feature', 'Your timeline, location and visual references'],
      es: ['Tu marca y la historia que quieres contar', 'Tu público, canales y formatos preferidos', 'Los productos, personas o espacios que quieres mostrar', 'Tus fechas, ubicación y referencias visuales'],
    },
  },
  {
    id: 'ux',
    href: '/creative-services/ux-ui-design/',
    number: '03',
    title: { en: 'UX/UI design', es: 'Diseño UX/UI' },
    summary: { en: 'Digital experiences that connect thoughtful design with how people actually use them.', es: 'Experiencias digitales que conectan el diseño con la forma en que las personas las usan.' },
    headline: { en: 'Make every interaction count.', es: 'Que cada interacción tenga sentido.' },
    description: {
      en: 'Explore my product and interface design work, including projects for Alfred and Cleverlynk.',
      es: 'Explora mi trabajo de diseño de productos e interfaces, incluidos los proyectos para Alfred y Cleverlynk.',
    },
    deliverables: {
      en: ['User flows and information architecture', 'Wireframes and prototypes', 'Interface and product screen design', 'Visual systems for digital products'],
      es: ['Flujos de usuario y arquitectura de información', 'Wireframes y prototipos', 'Diseño de interfaces y pantallas de producto', 'Sistemas visuales para productos digitales'],
    },
    prompts: {
      en: ['Your product, audience and problem to solve', 'The current stage and the help you need', 'Your timeline and existing references'],
      es: ['Tu producto, público y el problema que quieres resolver', 'La etapa actual y la ayuda que necesitas', 'Tus fechas y referencias existentes'],
    },
  },
];

export const designCopy = {
  en: {
    title: 'Design',
    navigation: 'Design navigation',
    home: 'Home',
    allServices: 'All design services',
    eyebrow: 'Design by Camila Londoño',
    headline: 'An idea. A personality. A world of possibilities.',
    intro: 'An identity for your brand, content to tell its story, or a digital experience that brings it to life. Three ways we can create together.',
    explore: 'Find your direction',
    servicesHeading: 'What are we creating?',
    viewService: 'Explore this service',
    viewProjects: 'View UX/UI projects',
    browseProjects: 'Browse projects',
    projectCollection: 'Project collection',
    projectGallery: 'Projects, in detail.',
    projectIntro: 'A closer look at the ideas, images and details behind the work.',
    emptyHeading: 'A space for the work to come.',
    emptyText: 'There are no published projects in this collection yet. Photos and project details will appear here when they are ready.',
    backToProjects: 'Back to projects',
    viewProject: 'Explore project',
    permanentProject: 'Open project page',
    brandStudio: 'Distinct by design.',
    contentStudio: 'A little more colour. A lot more you.',
    includes: 'What we can create together',
    scopeNote: 'Each project is different. We will agree on deliverables, timing and scope before starting.',
    process: 'From a conversation to something tangible.',
    steps: [
      { title: 'Tell me about it', text: 'Your idea, your audience and what you want to communicate.' },
      { title: 'Find the direction', text: 'We define a visual approach and the pieces your project needs.' },
      { title: 'Create and refine', text: 'We develop the design, review it together and prepare the agreed deliverables.' },
    ],
    contactHeading: 'What do you have in mind?',
    contactIntro: 'You do not need a perfect brief. Tell me where you are starting and what you would like to create.',
    contactAction: 'Let’s talk about your project',
    contactSubject: 'A design project',
    emailNote: 'Opens a draft in your email app. Nothing is sent automatically.',
    prepare: 'Helpful things to include',
    related: 'More ways to bring your ideas to life.',
    brandingVisual: 'Identity',
    contentVisual: 'Your story, in focus.',
    visualNote: 'Visual concept',
    selectedWork: 'From identity to product',
    brandingProject: 'Cleverlynk',
    brandingProjectText: 'My work for Cleverlynk brought together logo design, branding, UX/UI and product screens. Explore the project in my UX/UI portfolio.',
  },
  es: {
    title: 'Diseño',
    navigation: 'Navegación de diseño',
    home: 'Inicio',
    allServices: 'Todos los servicios de diseño',
    eyebrow: 'Diseño por Camila Londoño',
    headline: 'Una idea. Una personalidad. Un mundo de posibilidades.',
    intro: 'Una identidad para tu marca, contenido para contar su historia o una experiencia digital que le dé vida. Tres formas de crear juntos.',
    explore: 'Encuentra tu dirección',
    servicesHeading: '¿Qué vamos a crear?',
    viewService: 'Explorar este servicio',
    viewProjects: 'Ver proyectos de UX/UI',
    browseProjects: 'Explorar proyectos',
    projectCollection: 'Colección de proyectos',
    projectGallery: 'Los proyectos, de cerca.',
    projectIntro: 'Una mirada a las ideas, las imágenes y los detalles detrás del trabajo.',
    emptyHeading: 'Un espacio para lo que viene.',
    emptyText: 'Todavía no hay proyectos publicados en esta colección. Las fotos y los detalles aparecerán aquí cuando estén listos.',
    backToProjects: 'Volver a los proyectos',
    viewProject: 'Explorar proyecto',
    permanentProject: 'Abrir página del proyecto',
    brandStudio: 'Diferente por diseño.',
    contentStudio: 'Un poco más de color. Mucho más de ti.',
    includes: 'Lo que podemos crear juntos',
    scopeNote: 'Cada proyecto es diferente. Definiremos los entregables, las fechas y el alcance antes de empezar.',
    process: 'De una conversación a algo tangible.',
    steps: [
      { title: 'Cuéntame tu idea', text: 'Tu proyecto, tu público y lo que quieres comunicar.' },
      { title: 'Encontramos la dirección', text: 'Definimos un enfoque visual y las piezas que necesita tu proyecto.' },
      { title: 'Creamos y refinamos', text: 'Desarrollamos el diseño, lo revisamos juntos y preparamos los entregables acordados.' },
    ],
    contactHeading: '¿Qué tienes en mente?',
    contactIntro: 'No necesitas un brief perfecto. Cuéntame desde dónde partes y qué te gustaría crear.',
    contactAction: 'Hablemos de tu proyecto',
    contactSubject: 'Un proyecto de diseño',
    emailNote: 'Abre un borrador en tu aplicación de correo. No se envía nada automáticamente.',
    prepare: 'Información útil para tu mensaje',
    related: 'Más formas de darle vida a tus ideas.',
    brandingVisual: 'Identidad',
    contentVisual: 'Tu historia, en foco.',
    visualNote: 'Concepto visual',
    selectedWork: 'De la identidad al producto',
    brandingProject: 'Cleverlynk',
    brandingProjectText: 'Mi trabajo para Cleverlynk combinó logotipo, branding, UX/UI y pantallas de producto. Explora el proyecto en mi portafolio de UX/UI.',
  },
};
