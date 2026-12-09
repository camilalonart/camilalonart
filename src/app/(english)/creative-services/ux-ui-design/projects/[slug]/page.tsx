import { notFound } from 'next/navigation';
import { DesignProjectDetail } from '@/components/design/DesignProjects';
import { designStaticParams, findDesignProject, EMPTY_DESIGN_SLUG, projectsForCategory } from '@/data/designProjects';
import { designProjectMetadata } from '@/data/designProjectMetadata';

export const dynamicParams = false;
export function generateStaticParams() {
  return designStaticParams('ux');
}
export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = findDesignProject('ux', params.slug);
  if (!project && !(params.slug === EMPTY_DESIGN_SLUG && !projectsForCategory('ux').length)) notFound();
  return designProjectMetadata('en', 'ux', project);
}
export default function Page({ params }: { params: { slug: string } }) {
  const project = findDesignProject('ux', params.slug);
  if (!project) notFound();
  return <DesignProjectDetail project={project} />;
}
