import { generateMetadata, SEO_IMAGES } from '@/lib/seo';

export const metadata = generateMetadata({
  title: 'Wildlife Photography',
  description: 'Explore Camila Londoño’s personal wildlife gallery by collection: birds, insects, mammals and other encounters. Open photographs to see available animal, location, camera and lens details.',
  path: '/my-art/wildlife-photography/',
  images: [{ url: SEO_IMAGES.wildlife, alt: 'Wildlife photography by Camila Londoño' }],
});
