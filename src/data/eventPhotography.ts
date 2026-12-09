import type { Locale } from '@/i18n/routing';

type LocalizedText = Record<Locale, string>;

export interface EventPhoto {
  src: string;
  alt: LocalizedText;
  position?: string;
}

export interface EventStory {
  /** Unique URL segment. Keep it stable after sharing a gallery; "gallery" is reserved. */
  slug: string;
  category: string;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  location?: LocalizedText;
  /** Optional YYYY-MM-DD. Leave out unknown dates rather than inventing one. */
  date?: string;
  cover: EventPhoto;
  photos: EventPhoto[];
  /** Samples are labelled, excluded from the sitemap and marked noindex. */
  isSample: boolean;
}

interface EventCategory {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

interface EventCopy {
  eyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroCaption: string;
  introduction: string;
  explore: string;
  coverageTitle: string;
  coverageIntro: string;
  storiesTitle: string;
  storiesIntro: string;
  allCategories: string;
  openStory: string;
  allStories: string;
  sample: string;
  sampleNote: string;
  samplePreview: string;
  planningTitle: string;
  processTitle: string;
  steps: { title: string; text: string }[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  contactTitle: string;
  contactIntro: string;
  contactAction: string;
  contactSubject: string;
  contactPrompts: string[];
  back: string;
  allPhotography: string;
  nextStory: string;
  date: string;
  location: string;
  photograph: string;
  photographs: string;
  event: string;
  events: string;
  enlarge: string;
  emptyTitle: string;
  emptyText: string;
  reset: string;
}

interface EventPhotographyContent {
  hero: EventPhoto;
  /** How many stories appear on the service page; the gallery always shows all. */
  featuredCount: number;
  directory: Record<Locale, { title: string; category: string; description: string; imageAlt: string }>;
  seo: Record<Locale, { title: string; description: string; galleryTitle: string; galleryDescription: string }>;
  copy: Record<Locale, EventCopy>;
  categories: EventCategory[];
  events: EventStory[];
}

/*
 * EDIT THIS FILE to maintain the entire event-photography section.
 *
 * 1. Put WebP photos in public/images/events/<your-event>/.
 * 2. Replace a sample below, or copy an event object and give it a unique slug.
 * 3. Edit its EN/ES title, descriptions, optional date/location, cover and photos.
 * 4. Set isSample: false only for your real, ready-to-publish event.
 * 5. Add/remove/reorder objects freely. Pages, gallery filters and SEO follow the data.
 * 6. Run npm run build and npm run check:site before publishing.
 *
 * No component edits or image-list scripts are needed. Images below are temporary
 * examples from the site's existing creative gatherings, not corporate-client work.
 * Dates, client names, prices and turnaround promises are intentionally not invented.
 */
const samplePhotoRoot = '/images/artExperiences/CreativeCorner/Events/Paint&Sip13June20262PM/photos';
const samplePhotos: EventPhoto[] = [
  { src: `${samplePhotoRoot}/A7T03069.webp`, alt: { en: 'Photograph from a creative gathering, used as a layout example', es: 'Fotografía de un encuentro creativo, usada como ejemplo de diseño' } },
  { src: `${samplePhotoRoot}/A7T03108.webp`, alt: { en: 'A moment at a creative gathering, used as a layout example', es: 'Un momento de un encuentro creativo, usado como ejemplo de diseño' } },
  { src: `${samplePhotoRoot}/A7T03173.webp`, alt: { en: 'Creative gathering photograph for this sample gallery', es: 'Fotografía de un encuentro creativo para esta galería de ejemplo' } },
  { src: `${samplePhotoRoot}/A7T03241.webp`, alt: { en: 'Another view of a creative gathering, used as a layout example', es: 'Otra mirada a un encuentro creativo, usada como ejemplo de diseño' } },
  { src: `${samplePhotoRoot}/A7T03256.webp`, alt: { en: 'Photograph from a painting gathering, used as a layout example', es: 'Fotografía de un encuentro de pintura, usada como ejemplo de diseño' } },
  { src: `${samplePhotoRoot}/IMG_7801.webp`, alt: { en: 'A photograph from a creative event, used as a layout example', es: 'Una fotografía de un evento creativo, usada como ejemplo de diseño' } },
];

export const eventPhotography: EventPhotographyContent = {
  hero: {
    ...samplePhotos[2],
    position: 'center 45%',
    alt: {
      en: 'People gathered around tables during a creative event',
      es: 'Personas reunidas alrededor de mesas durante un encuentro creativo',
    },
  },
  featuredCount: 3,
  directory: {
    en: {
      title: 'Events',
      category: 'Talks, celebrations & gatherings',
      description: 'Conferences and conversations. Celebrations and community. Photography of the people, the setting and what happens in between.',
      imageAlt: 'Creative gathering photograph previewing event photography',
    },
    es: {
      title: 'Eventos',
      category: 'Charlas, celebraciones y encuentros',
      description: 'Conferencias y conversaciones. Celebraciones y comunidad. Fotografías de las personas, el ambiente y lo que sucede entre un momento y otro.',
      imageAlt: 'Fotografía de un encuentro creativo como muestra de fotografía de eventos',
    },
  },
  seo: {
    en: {
      title: 'Event Photography in Vancouver',
      description: 'Photography for talks, conferences, celebrations and gatherings in Vancouver with Camila Londoño. Explore event galleries and discuss coverage.',
      galleryTitle: 'Event Photo Galleries',
      galleryDescription: 'Event photo galleries by Camila Londoño: talks and conferences, celebrations, community gatherings, art and culture.',
    },
    es: {
      title: 'Fotografía de eventos en Vancouver',
      description: 'Fotografía para charlas, conferencias, celebraciones y encuentros en Vancouver con Camila Londoño. Explora las galerías y consulta la cobertura.',
      galleryTitle: 'Galerías de fotografía de eventos',
      galleryDescription: 'Galerías de eventos de Camila Londoño: charlas y conferencias, celebraciones, encuentros de comunidad, arte y cultura.',
    },
  },
  copy: {
    en: {
      eyebrow: 'Event photography · Vancouver, BC',
      heroTitle: 'Events.',
      heroAccent: 'Ideas. People. Moments.',
      heroCaption: 'A creative gathering, photographed by Camila Londoño.',
      introduction: 'Photography for talks, conferences, celebrations and gatherings. The people, the atmosphere and the moments that define each event.',
      explore: 'Explore the galleries',
      coverageTitle: 'Different reasons to come together.',
      coverageIntro: 'A stage, a shared table, a room full of people. Coverage shaped around your event.',
      storiesTitle: 'An event. A gallery.',
      storiesIntro: 'Each event has its own collection. Find the occasion and explore its photographs.',
      allCategories: 'All events',
      openStory: 'View gallery',
      allStories: 'All galleries',
      sample: 'Sample story',
      sampleNote: 'Galleries labelled “Sample story” use existing creative-gathering photographs to preview the layout. Those examples are not completed client-event case studies.',
      samplePreview: 'Preview an event gallery',
      planningTitle: 'Planning the coverage',
      processTitle: 'Before, during and after.',
      steps: [
        { title: 'The brief', text: 'Date, venue, schedule and guest count. Tell me about the speakers, groups and moments you need covered.' },
        { title: 'The coverage', text: 'We plan the key moments, portraits, audience, atmosphere and details around your run of show.' },
        { title: 'The photographs', text: 'Selection, delivery times and usage are agreed before booking, including any press or social-media deadlines.' },
      ],
      faqTitle: 'A few things you might be wondering.',
      faqs: [
        { question: 'What kinds of events can we talk about?', answer: 'Talks, conferences, panels, launches, celebrations, team gatherings, cultural and community events. Share the venue, schedule and size so we can discuss the coverage you need.' },
        { question: 'How does pricing work?', answer: 'Each event has a different rhythm. Share the date, location, coverage hours and intended image use, and we can discuss a tailored quote. An inquiry does not reserve your date.' },
        { question: 'Can you capture candid moments and group photographs?', answer: 'We can plan for both. Flag the people and group combinations that matter, along with a good moment in the schedule for getting everyone together.' },
        { question: 'When will the photographs be ready?', answer: 'We agree on the selection, delivery format and timeline before booking. If you have a press or social-media deadline, mention it in your first message.' },
        { question: 'What about guest privacy and image permissions?', answer: 'Please share any photography restrictions, guest-consent requirements and intended publication channels. Portfolio use and any commercial usage should be agreed, not assumed.' },
      ],
      contactTitle: 'Organising an event?',
      contactIntro: 'Share the date, venue and what you have in mind. We can discuss the coverage from there.',
      contactAction: 'Ask about coverage',
      contactSubject: 'Event photography inquiry',
      contactPrompts: ['Event / occasion:', 'Date and coverage hours:', 'Venue / location:', 'Approximate guest count:', 'Key moments / photography restrictions:', 'Image use and delivery needs:'],
      back: 'Back to event photography',
      allPhotography: 'All photography',
      nextStory: 'Next story',
      date: 'Date',
      location: 'Location',
      photograph: 'photograph',
      photographs: 'photographs',
      event: 'event',
      events: 'events',
      enlarge: 'View photograph',
      emptyTitle: 'New galleries will appear here.',
      emptyText: 'There are no published events in this selection yet.',
      reset: 'Show all events',
    },
    es: {
      eyebrow: 'Fotografía de eventos · Vancouver, BC',
      heroTitle: 'Eventos.',
      heroAccent: 'Ideas. Personas. Momentos.',
      heroCaption: 'Un encuentro creativo, fotografiado por Camila Londoño.',
      introduction: 'Fotografía de charlas, conferencias, celebraciones y encuentros. Las personas, el ambiente y los momentos que definen cada evento.',
      explore: 'Explorar las galerías',
      coverageTitle: 'Distintas razones para reunirnos.',
      coverageIntro: 'Un escenario, una mesa compartida, un lugar lleno de gente. La cobertura se adapta a tu evento.',
      storiesTitle: 'Un evento. Una galería.',
      storiesIntro: 'Cada evento tiene su propia colección. Encuentra la ocasión y explora sus fotografías.',
      allCategories: 'Todos los eventos',
      openStory: 'Ver galería',
      allStories: 'Todas las galerías',
      sample: 'Historia de ejemplo',
      sampleNote: 'Las galerías identificadas como “Historia de ejemplo” usan fotografías de encuentros creativos del sitio para mostrar el diseño. Esos ejemplos no representan trabajos realizados para clientes de eventos.',
      samplePreview: 'Ver cómo se verá una galería de evento',
      planningTitle: 'Para organizar la cobertura',
      processTitle: 'Antes, durante y después.',
      steps: [
        { title: 'El contexto', text: 'Fecha, lugar, programa y número de personas. Cuéntame qué ponentes, grupos y momentos necesitas registrar.' },
        { title: 'La cobertura', text: 'Planeamos los momentos clave, retratos, público, ambiente y detalles alrededor del programa del evento.' },
        { title: 'Las fotografías', text: 'Acordamos selección, plazos y usos antes de reservar, incluyendo cualquier fecha límite de prensa o redes.' },
      ],
      faqTitle: 'Quizás te estés preguntando…',
      faqs: [
        { question: '¿Qué tipo de eventos podemos planear?', answer: 'Charlas, conferencias, paneles, lanzamientos, celebraciones, encuentros de equipo, eventos culturales y de comunidad. Comparte el lugar, el programa y el tamaño para conversar sobre la cobertura que necesitas.' },
        { question: '¿Cómo se define el precio?', answer: 'Cada evento tiene su ritmo. Comparte la fecha, el lugar, las horas de cobertura y el uso que tendrán las fotos para conversar sobre una cotización a tu medida. Una consulta no reserva la fecha.' },
        { question: '¿Podemos tener fotos espontáneas y de grupo?', answer: 'Podemos planear ambas. Cuéntame qué personas y grupos son importantes, y busquemos un momento del programa para reunirlos sin interrumpir la celebración.' },
        { question: '¿Cuándo estarán listas las fotografías?', answer: 'La selección, el formato y el plazo de entrega se acuerdan antes de reservar. Si tienes una fecha límite de prensa o redes, menciónala desde el primer mensaje.' },
        { question: '¿Cómo manejamos la privacidad y los permisos?', answer: 'Cuéntame si hay restricciones de fotografía, requisitos de consentimiento o canales de publicación previstos. El uso en portafolio y los usos comerciales se conversan; no se dan por hechos.' },
      ],
      contactTitle: '¿Estás organizando un evento?',
      contactIntro: 'Cuéntame la fecha, el lugar y lo que tienes en mente. A partir de ahí, hablamos de la cobertura.',
      contactAction: 'Consultar cobertura',
      contactSubject: 'Consulta de fotografía de eventos',
      contactPrompts: ['Evento / ocasión:', 'Fecha y horas de cobertura:', 'Lugar / ubicación:', 'Número aproximado de invitados:', 'Momentos clave / restricciones de fotografía:', 'Uso de las fotos y necesidades de entrega:'],
      back: 'Volver a fotografía de eventos',
      allPhotography: 'Toda la fotografía',
      nextStory: 'Siguiente historia',
      date: 'Fecha',
      location: 'Lugar',
      photograph: 'fotografía',
      photographs: 'fotografías',
      event: 'evento',
      events: 'eventos',
      enlarge: 'Ampliar fotografía',
      emptyTitle: 'Las próximas galerías irán aquí.',
      emptyText: 'Todavía no hay eventos publicados en esta selección.',
      reset: 'Ver todos los eventos',
    },
  },
  categories: [
    { id: 'conferences', title: { en: 'Talks & conferences', es: 'Charlas y conferencias' }, description: { en: 'Speakers, panels, audiences and the conversations beyond the stage.', es: 'Ponentes, paneles, público y las conversaciones que siguen fuera del escenario.' } },
    { id: 'celebrations', title: { en: 'Celebrations', es: 'Celebraciones' }, description: { en: 'Birthdays, anniversaries, milestones and time with your people.', es: 'Cumpleaños, aniversarios, nuevas etapas y tiempo con tu gente.' } },
    { id: 'brand-community', title: { en: 'Gatherings & community', es: 'Encuentros y comunidad' }, description: { en: 'Launches, team events, networking and occasions that bring people together.', es: 'Lanzamientos, eventos de equipo, networking y ocasiones para encontrarse.' } },
    { id: 'creative', title: { en: 'Art & culture', es: 'Arte y cultura' }, description: { en: 'Exhibitions, workshops and cultural gatherings, from the work to the people around it.', es: 'Exposiciones, talleres y encuentros culturales: las obras y las personas a su alrededor.' } },
  ],
  events: [
    {
      slug: 'sample-creative-gathering',
      category: 'creative',
      isSample: true,
      title: { en: 'An afternoon of making things', es: 'Una tarde para crear' },
      summary: { en: 'Shared tables, new ideas and all the moments between brushstrokes.', es: 'Mesas compartidas, nuevas ideas y todos esos momentos entre pinceladas.' },
      description: { en: 'A sample story showing how a creative gathering can unfold in photographs. Replace this text and the images with the atmosphere, people and details of your own event.', es: 'Una historia de ejemplo para mostrar cómo se cuenta un encuentro creativo en fotografías. Reemplaza el texto y las imágenes con el ambiente, las personas y los detalles de tu evento.' },
      cover: samplePhotos[0],
      photos: samplePhotos.slice(0, 4),
    },
    {
      slug: 'sample-celebration',
      category: 'celebrations',
      isSample: true,
      title: { en: 'A reason to be together', es: 'Un motivo para encontrarse' },
      summary: { en: 'The little details, familiar faces and the energy of a shared occasion.', es: 'Los pequeños detalles, las caras conocidas y la energía de una ocasión compartida.' },
      description: { en: 'A sample celebration layout, illustrated with creative-gathering photos. Add your event’s story here: what brought everyone together and what you want the photographs to remember.', es: 'Un diseño de ejemplo para celebraciones, ilustrado con fotos de encuentros creativos. Añade aquí la historia de tu evento: qué los reunió y qué quieres recordar a través de las fotografías.' },
      cover: samplePhotos[4],
      photos: [samplePhotos[4], samplePhotos[2], samplePhotos[1]],
    },
    {
      slug: 'sample-community-gathering',
      category: 'brand-community',
      isSample: true,
      title: { en: 'Good ideas start with people', es: 'Las buenas ideas empiezan con personas' },
      summary: { en: 'A space for conversation, connection and a shared sense of purpose.', es: 'Un espacio para conversar, conectar y construir un propósito en común.' },
      description: { en: 'A sample brand-and-community story using creative-gathering photographs, not client brand work. Replace it with your event’s purpose, setting and photographs when your collection is ready.', es: 'Una historia de ejemplo de marcas y comunidad con fotografías de encuentros creativos, no de trabajos para marcas. Reemplázala con el propósito, el lugar y las fotografías de tu evento cuando la colección esté lista.' },
      cover: samplePhotos[5],
      photos: [samplePhotos[5], samplePhotos[3], samplePhotos[0]],
    },
  ],
};

export const hasPublishedEventStories = () => eventPhotography.events.some(event => !event.isSample);

export function getEventCategory(id: string): EventCategory {
  const category = eventPhotography.categories.find(item => item.id === id);
  if (!category) throw new Error(`Unknown event-photography category: ${id}`);
  return category;
}
