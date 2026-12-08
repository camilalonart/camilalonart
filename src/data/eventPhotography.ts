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
  hero: samplePhotos[0],
  featuredCount: 3,
  directory: {
    en: {
      title: 'Events',
      category: 'The people. The energy. The whole story.',
      description: 'A room full of ideas, a reason to celebrate, a community coming together. Event photographs that keep the atmosphere alive long after the last goodbye.',
      imageAlt: 'Creative gathering photograph previewing event photography',
    },
    es: {
      title: 'Eventos',
      category: 'La gente. La energía. Toda la historia.',
      description: 'Un lugar lleno de ideas, un motivo para celebrar, una comunidad que se encuentra. Fotografías que conservan la energía del evento mucho después de la despedida.',
      imageAlt: 'Fotografía de un encuentro creativo como muestra de fotografía de eventos',
    },
  },
  seo: {
    en: {
      title: 'Event Photography in Vancouver',
      description: 'Event photography with Camila Londoño in Vancouver: celebrations, brand gatherings and community events. Explore stories and plan your coverage.',
      galleryTitle: 'Event Photography Stories & Galleries',
      galleryDescription: 'Explore event stories and photo galleries by Camila Londoño. Celebrations, creative gatherings and the moments in between.',
    },
    es: {
      title: 'Fotografía de eventos en Vancouver',
      description: 'Fotografía de eventos con Camila Londoño en Vancouver: celebraciones, encuentros de marca y comunidad. Explora las historias y planea la cobertura.',
      galleryTitle: 'Historias y galerías de eventos',
      galleryDescription: 'Explora historias y galerías de eventos de Camila Londoño: celebraciones, encuentros creativos y los momentos entre uno y otro.',
    },
  },
  copy: {
    en: {
      eyebrow: 'Event photography · Vancouver, BC',
      heroTitle: 'You live the moment.',
      heroAccent: 'I’ll keep the feeling.',
      introduction: 'The room before everyone arrives. The conversations that become connections. The joy that never makes it onto the schedule. I photograph the story you planned and the one that unfolds.',
      explore: 'Explore the stories',
      coverageTitle: 'For whatever brings you together.',
      coverageIntro: 'Different occasions, the same attention to people, atmosphere and the details that make it yours.',
      storiesTitle: 'Not just a highlight. A whole story.',
      storiesIntro: 'Step inside each gathering, from its smallest details to the moments everyone remembers.',
      allCategories: 'All events',
      openStory: 'Inside the event',
      allStories: 'Explore all stories',
      sample: 'Sample story',
      sampleNote: 'Galleries labelled “Sample story” use existing creative-gathering photographs to preview the layout. Those examples are not completed client-event case studies.',
      processTitle: 'A little planning. Room for the unexpected.',
      steps: [
        { title: 'Tell me the occasion', text: 'Share the date, venue, approximate guest count and what the gathering means to you.' },
        { title: 'Make a thoughtful plan', text: 'We’ll discuss coverage, the run of show, key people and how you want to use the photographs. Scope and delivery are agreed before booking.' },
        { title: 'Be part of your own event', text: 'Enjoy the people you brought together. My focus is the atmosphere, the connections and the moments on your must-have list.' },
      ],
      faqTitle: 'A few things you might be wondering.',
      faqs: [
        { question: 'What kinds of events can we talk about?', answer: 'Private celebrations, launches, team gatherings, workshops and community events. Tell me the size, setting and schedule so we can work out whether the coverage is a good fit.' },
        { question: 'How does pricing work?', answer: 'Each event has a different rhythm. Share the date, location, coverage hours and intended image use, and we can discuss a tailored quote. An inquiry does not reserve your date.' },
        { question: 'Can you capture candid moments and group photographs?', answer: 'We can plan for both. Flag the people and group combinations that matter, along with a good moment in the schedule for getting everyone together.' },
        { question: 'When will the photographs be ready?', answer: 'We agree on the selection, delivery format and timeline before booking. If you have a press or social-media deadline, mention it in your first message.' },
        { question: 'What about guest privacy and image permissions?', answer: 'Please share any photography restrictions, guest-consent requirements and intended publication channels. Portfolio use and any commercial usage should be agreed, not assumed.' },
      ],
      contactTitle: 'Something worth bringing people together for?',
      contactIntro: 'Tell me what’s happening. A date and a few details are enough to start planning the photographs.',
      contactAction: 'Let’s talk about your event',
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
      emptyTitle: 'The next story is still to come.',
      emptyText: 'There are no galleries in this selection yet. Explore another category or tell me about your event.',
      reset: 'Show all events',
    },
    es: {
      eyebrow: 'Fotografía de eventos · Vancouver, BC',
      heroTitle: 'Tú vives el momento.',
      heroAccent: 'Yo guardo lo que se siente.',
      introduction: 'El lugar antes de que llegue la gente. Las conversaciones que se vuelven conexiones. La alegría que no aparece en el programa. Fotografío la historia que planeaste y la que sucede por sorpresa.',
      explore: 'Explora las historias',
      coverageTitle: 'Para eso que nos reúne.',
      coverageIntro: 'Distintas ocasiones, la misma atención a las personas, al ambiente y a los detalles que hacen único tu encuentro.',
      storiesTitle: 'No solo lo mejor. La historia completa.',
      storiesIntro: 'Entra en cada encuentro: desde sus pequeños detalles hasta esos momentos que todos recuerdan.',
      allCategories: 'Todos los eventos',
      openStory: 'Dentro del evento',
      allStories: 'Explora todas las historias',
      sample: 'Historia de ejemplo',
      sampleNote: 'Las galerías identificadas como “Historia de ejemplo” usan fotografías de encuentros creativos del sitio para mostrar el diseño. Esos ejemplos no representan trabajos realizados para clientes de eventos.',
      processTitle: 'Un poco de preparación. Espacio para lo inesperado.',
      steps: [
        { title: 'Cuéntame qué los reúne', text: 'Comparte la fecha, el lugar, cuántas personas esperas y lo que significa este encuentro para ti.' },
        { title: 'Planeemos lo importante', text: 'Hablamos de la cobertura, el programa, las personas clave y el uso de las fotos. El alcance y la entrega se acuerdan antes de reservar.' },
        { title: 'Vive tu propio evento', text: 'Disfruta a las personas que reuniste. Yo me concentro en el ambiente, las conexiones y esos momentos que no quieres dejar pasar.' },
      ],
      faqTitle: 'Quizás te estés preguntando…',
      faqs: [
        { question: '¿Qué tipo de eventos podemos planear?', answer: 'Celebraciones privadas, lanzamientos, encuentros de equipo, talleres y eventos de comunidad. Cuéntame el tamaño, el lugar y el programa para saber si la cobertura encaja con lo que necesitas.' },
        { question: '¿Cómo se define el precio?', answer: 'Cada evento tiene su ritmo. Comparte la fecha, el lugar, las horas de cobertura y el uso que tendrán las fotos para conversar sobre una cotización a tu medida. Una consulta no reserva la fecha.' },
        { question: '¿Podemos tener fotos espontáneas y de grupo?', answer: 'Podemos planear ambas. Cuéntame qué personas y grupos son importantes, y busquemos un momento del programa para reunirlos sin interrumpir la celebración.' },
        { question: '¿Cuándo estarán listas las fotografías?', answer: 'La selección, el formato y el plazo de entrega se acuerdan antes de reservar. Si tienes una fecha límite de prensa o redes, menciónala desde el primer mensaje.' },
        { question: '¿Cómo manejamos la privacidad y los permisos?', answer: 'Cuéntame si hay restricciones de fotografía, requisitos de consentimiento o canales de publicación previstos. El uso en portafolio y los usos comerciales se conversan; no se dan por hechos.' },
      ],
      contactTitle: '¿Tienes un buen motivo para reunirlos?',
      contactIntro: 'Cuéntame qué estás preparando. Una fecha y unos cuantos detalles bastan para empezar a imaginar las fotografías.',
      contactAction: 'Hablemos de tu evento',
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
      emptyTitle: 'La próxima historia está por llegar.',
      emptyText: 'Todavía no hay galerías en esta selección. Explora otra categoría o cuéntame sobre tu evento.',
      reset: 'Ver todos los eventos',
    },
  },
  categories: [
    { id: 'celebrations', title: { en: 'Celebrations', es: 'Celebraciones' }, description: { en: 'Milestones, birthdays and the simple joy of having your favourite people in one place.', es: 'Cumpleaños, nuevas etapas y la alegría de tener a tus personas favoritas en un mismo lugar.' } },
    { id: 'brand-community', title: { en: 'Brands & community', es: 'Marcas y comunidad' }, description: { en: 'Launches, team gatherings and shared ideas. The people behind the purpose, not just the logo.', es: 'Lanzamientos, encuentros de equipo e ideas compartidas. Las personas detrás del propósito, no solo el logo.' } },
    { id: 'creative', title: { en: 'Creative gatherings', es: 'Encuentros creativos' }, description: { en: 'Workshops, exhibitions and spaces where people make something together.', es: 'Talleres, exposiciones y espacios donde las personas crean algo juntas.' } },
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
