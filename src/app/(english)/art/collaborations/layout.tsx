import React from 'react';
import { generateMetadata, SEO_IMAGES } from '@/lib/seo';
import data from '@/data/artPortfolio';

export const metadata = generateMetadata({
  title: 'Art Collaborations | Camila Londoño',
  description: 'Book covers, music covers, magazine features and writing inspired by paintings by Camila Londoño.',
  path: '/art/collaborations/',
  images: [{ url: SEO_IMAGES.art, alt: 'Artwork by Camila Londoño' }],
  noIndex: data.collaborations.length === 0,
});

export default function CollaborationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>
      {children}
    </div>
  );
}
