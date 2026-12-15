'use client';

import styled from 'styled-components';
import Link from '@/i18n/LocalizedLink';
import SecureImage from '@/components/SecureImage';
import { useTranslation } from '@/i18n/TranslationContext';
import { designCopy, designServices, type DesignServiceId } from '@/data/designServices';
import { designCategoryPath, designGalleryPath, designProjectPath, projectsForCategory, type DesignProject } from '@/data/designProjects';
import DesignNav from './DesignNav';
import DesignCaseStudy from './DesignCaseStudy';
import { SortableGallery } from '@/components/GallerySorting';
import { galleryFilename } from '@/utils/gallerySorting';

const Frame = styled.div<{ $category: DesignServiceId }>`
  min-height: 100vh;
  background: ${({ $category }) => $category === 'ux' ? '#0a0a0a' : $category === 'branding' ? '#faf6ed' : '#fff4ec'};
  color: ${({ $category }) => $category === 'ux' ? '#fafafa' : $category === 'branding' ? '#352147' : '#502a2f'};
  font: 400 1rem/1.7 var(--font-montserrat), sans-serif;
  letter-spacing: normal;
  a { color: inherit; text-underline-offset: 5px; }
  a:focus-visible { outline: 2px solid currentColor; outline-offset: 5px; }
  h1, h2, h3 { color: inherit; letter-spacing: -0.04em; text-transform: none; }
  h1 { font: 500 clamp(2.6rem, 6vw, 6rem)/1.08 ${({ $category }) => $category === 'branding' ? 'var(--font-cormorant), serif' : 'var(--font-montserrat), sans-serif'}; margin: 1rem 0; }
  h2 { font-size: clamp(1.8rem, 4vw, 3rem); line-height: 1.2; }
`;
const Inner = styled.div`
  width: min(1200px, calc(100% - 2.5rem));
  margin: auto;
  padding-block: clamp(3rem, 7vw, 6rem);
  header { margin-bottom: 3rem; }
  header p { max-width: 65ch; }
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.5rem, 4vw, 3rem);
  margin-top: 2rem;
  @media (max-width: 650px) { grid-template-columns: minmax(0, 1fr); }
`;
const Card = styled(Link)`
  display: block;
  text-decoration: none;
  border-bottom: 1px solid currentColor;
  padding-bottom: 1.5rem;
  .cover { position: relative; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 18px; background: #ddd; }
  h3 { font-size: clamp(1.4rem, 3vw, 2rem); margin: 1rem 0 .5rem; }
  p { font-size: .85rem; }
  .action { display: inline-flex; align-items: center; min-height: 44px; text-decoration: underline; }
  &:hover .action { text-decoration-thickness: 2px; }
`;
const Empty = styled.div`
  border: 1px dashed currentColor;
  border-radius: 24px;
  padding: clamp(1.5rem, 5vw, 4rem);
  margin-block: 2rem;
  max-width: 800px;
  h3 { font-size: clamp(1.5rem, 3vw, 2.2rem); line-height: 1.2; margin-top: 0; }
  p { max-width: 58ch; }
`;
const Gallery = styled.div`
  display: grid;
  gap: clamp(2rem, 5vw, 4rem);
  margin-block: 3rem;
  figure { margin: 0; }
  .image { position: relative; width: 100%; overflow: hidden; background: rgba(128,128,128,.1); border-radius: 12px; }
  figcaption { font-size: .85rem; margin-top: .75rem; max-width: 75ch; }
`;

export function DesignProjectCards({ category, limit, excludeSlugs = [] }: { category: DesignServiceId; limit?: number; excludeSlugs?: string[] }) {
  const { locale } = useTranslation();
  const copy = designCopy[locale];
  const projects = projectsForCategory(category).filter(project => !excludeSlugs.includes(project.slug)).slice(0, limit);
  if (!projects.length) return <Empty data-design-empty={category}><h3>{copy.emptyHeading}</h3><p>{copy.emptyText}</p></Empty>;
  return (
    <SortableGallery items={projects} dark={category === 'ux'} getMetadata={project => ({
      title: project.title[locale], date: project.date, location: project.location?.[locale],
    })}>{sorted => <Grid>
      {sorted.map(project => (
        <Card href={designProjectPath(project)} key={project.slug}>
          <div className="cover"><SecureImage src={project.cover.src} alt={project.cover.alt[locale]} fill
            sizes="(max-width: 650px) calc(100vw - 40px), (max-width: 1240px) 46vw, 580px" /></div>
          <h3>{project.title[locale]}</h3>
          <p>{project.description[locale]}</p>
          <span className="action">{copy.viewProject} <span aria-hidden="true">&nbsp;↗</span></span>
        </Card>
      ))}
    </Grid>}</SortableGallery>
  );
}

export function DesignProjectGallery({ category }: { category: DesignServiceId }) {
  const { locale } = useTranslation();
  const copy = designCopy[locale];
  const service = designServices.find(item => item.id === category)!;
  return (
    <Frame $category={category}>
      <DesignNav dark={category === 'ux'} />
      <Inner>
        <header>
          <Link href={designCategoryPath(category)}>← {service.title[locale]}</Link>
          <h1>{copy.projectGallery}</h1>
          <p>{copy.projectIntro}</p>
        </header>
        <DesignProjectCards category={category} />
      </Inner>
    </Frame>
  );
}

export function DesignProjectDetail({ project }: { project: DesignProject }) {
  const { locale } = useTranslation();
  const copy = designCopy[locale];
  return (
    <Frame $category={project.category}>
      <DesignNav dark={project.category === 'ux'} />
      <Inner>
        <header>
          <Link href={designGalleryPath(project.category)}>← {copy.backToProjects}</Link>
          <h1>{project.title[locale]}</h1>
          <p>{project.description[locale]}</p>
          {project.location && <p>{project.location[locale]}</p>}
          {project.date && <time dateTime={project.date}>{new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${project.date}T12:00:00Z`))}</time>}
        </header>
        <DesignCaseStudy caseStudy={project.caseStudy} locale={locale} />
        <SortableGallery items={project.photos} dark={project.category === 'ux'} getMetadata={photo => ({
          filename: galleryFilename(photo.src), caption: photo.caption?.[locale], width: photo.width, height: photo.height,
        })}>{photos => <Gallery>
          {photos.map((photo, index) => (
            <figure key={photo.src}>
              <div className="image" style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
                <SecureImage src={photo.src} alt={photo.alt[locale]} fill objectFit="contain" priority={index === 0}
                  sizes="(max-width: 1240px) calc(100vw - 40px), 1200px" />
              </div>
              {photo.caption && <figcaption>{photo.caption[locale]}</figcaption>}
            </figure>
          ))}
        </Gallery>}</SortableGallery>
        <Link href={designGalleryPath(project.category)}>← {copy.backToProjects}</Link>
      </Inner>
    </Frame>
  );
}
