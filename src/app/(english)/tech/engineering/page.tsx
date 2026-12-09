import { EngineeringHome } from '@/components/tech/TechPages';
import { generateMetadata } from '@/lib/seo';

export const metadata = generateMetadata({
  title: 'Engineering — Camila Londoño',
  description: 'The engineering space of Camila Londoño: professional experience, resume and online tech courses.',
  path: '/tech/engineering/',
  noIndex: true,
});

export default EngineeringHome;
