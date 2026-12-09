import { ExperiencePage } from '@/components/tech/TechPages';
import { generateMetadata } from '@/lib/seo';

export const metadata = generateMetadata({
  title: 'Experience & Resume — Camila Londoño',
  description: 'The professional profile and resume space of Camila Londoño, engineer and artist.',
  path: '/tech/experience/',
  noIndex: true,
});

export default ExperiencePage;
