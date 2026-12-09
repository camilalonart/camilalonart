import type { Locale } from '@/i18n/routing';
import { shopDestinations, shopPath, shopCountryPath } from './shopDestinations';

export const shopCopy = {
  en: {
    title: 'Prints & artful objects',
    description: 'Art for your everyday. Choose a destination to explore its shop.',
    action: 'Explore the shop',
    eyebrow: 'Camilalonart / The art shop',
    heroTitle: 'A little art.',
    heroEmphasis: 'In your everyday.',
    intro: 'Prints and objects inspired by my paintings. Start with where you would like them to go.',
    choose: 'Where are we sending your art?',
    chooseNote: 'Choose your delivery country. Each destination has its own shop.',
    ready: 'Explore store',
    soon: 'Coming soon',
    home: 'Back to the studio',
    countryNav: 'Choose a country',
    contact: 'Questions?',
    artwork: 'Carrying Home · original artwork by Camila Londoño',
    artworkNote: 'Artwork reference, not a product photograph.',
    countryEyebrow: 'Your destination',
    pendingTitle: 'Something lovely is on its way.',
    pendingText: 'This country’s shop is being prepared. There are no products available to purchase here yet.',
    readyTitle: 'Your next stop: the shop.',
    readyText: 'Continue to the external shop for this destination to see its available products and delivery options.',
    continue: 'Continue to shop',
    externalNote: 'You’ll leave camilalonart.com. Availability, final prices, payments, shipping and returns are handled by the external shop.',
    change: 'Choose another country',
    missing: 'Your country isn’t listed?',
    missingText: 'Send me a note. More destinations can be added as shops become available.',
    how: 'How does it work?',
    steps: [
      'Choose the country where you want your order delivered.',
      'Open its shop when it is available. The catalog may vary by destination.',
      'Review the provider’s delivery coverage, total price and policies before buying. No payments are taken on this website.',
    ],
    footer: 'Original art. New ways to enjoy it.',
    emailSubject: 'Art shop enquiry',
  },
  es: {
    title: 'Prints y objetos con arte',
    description: 'Arte para tu día a día. Elige un destino para explorar su tienda.',
    action: 'Explorar la tienda',
    eyebrow: 'Camilalonart / La tienda de arte',
    heroTitle: 'Un poco de arte.',
    heroEmphasis: 'En tu día a día.',
    intro: 'Prints y objetos inspirados en mis pinturas. Empecemos por el lugar al que quieres llevarlos.',
    choose: '¿A dónde llevamos tu arte?',
    chooseNote: 'Elige el país de entrega. Cada destino tiene su propia tienda.',
    ready: 'Explorar tienda',
    soon: 'Próximamente',
    home: 'Volver al inicio',
    countryNav: 'Elegir país',
    contact: '¿Tienes preguntas?',
    artwork: 'Carrying Home · obra original de Camila Londoño',
    artworkNote: 'Referencia de la obra, no una fotografía del producto.',
    countryEyebrow: 'Tu destino',
    pendingTitle: 'Algo bonito está por llegar.',
    pendingText: 'Estamos preparando la tienda para este país. Todavía no hay productos disponibles para comprar aquí.',
    readyTitle: 'Tu próxima parada: la tienda.',
    readyText: 'Continúa a la tienda externa de este destino para ver sus productos disponibles y opciones de entrega.',
    continue: 'Ir a la tienda',
    externalNote: 'Saldrás de camilalonart.com. La disponibilidad, los precios finales, los pagos, los envíos y las devoluciones se gestionan en la tienda externa.',
    change: 'Elegir otro país',
    missing: '¿Tu país no aparece?',
    missingText: 'Escríbeme. Podemos añadir más destinos a medida que estén disponibles sus tiendas.',
    how: '¿Cómo funciona?',
    steps: [
      'Elige el país donde quieres recibir tu pedido.',
      'Abre su tienda cuando esté disponible. El catálogo puede variar según el destino.',
      'Revisa la cobertura de entrega, el precio total y las políticas del proveedor antes de comprar. Esta web no recibe pagos.',
    ],
    footer: 'Arte original. Nuevas formas de disfrutarlo.',
    emailSubject: 'Consulta sobre la tienda de arte',
  },
};

export function shopSeoForPath(path: string, locale: Locale) {
  const copy = shopCopy[locale];
  if (path === shopPath) return { title: copy.title, description: copy.description };
  const country = shopDestinations.find(item => shopCountryPath(item.slug) === `${path}/`);
  if (country) return {
    title: `${copy.title} · ${country.name[locale]}`,
    description: `${country.name[locale]}. ${country.provider ? copy.readyText : copy.pendingText}`,
  };
  return undefined;
}
