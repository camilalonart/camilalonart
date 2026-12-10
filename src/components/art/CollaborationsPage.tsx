'use client';

import { useState } from 'react';
import styled from 'styled-components';
import data from '@/data/artPortfolio';
import { collaborationPainting, validateArtCollaborations } from '@/lib/artCollaborations';
import ArtNav from './ArtNav';
import SecureImage from '@/components/SecureImage';
import ImageModal from '@/components/ImageModal';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';

const Site = styled.div`
  min-height: 100vh;
  background: #080808;
  color: #f0ede8;
  font: 400 0.9rem/1.8 var(--font-montserrat), sans-serif;
  letter-spacing: normal;
  position: relative;
  isolation: isolate;
  h1, h2, h3 { font-family: var(--font-cormorant), serif; font-weight: 400; text-transform: none; letter-spacing: -0.02em; }
  a { color: inherit; }
  a:focus-visible, button:focus-visible { outline: 2px solid #c8a87a; outline-offset: 6px; }
  section[id] { scroll-margin-top: 6rem; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; } }

  &::before {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    background:
      radial-gradient(50rem 26rem at 10% -10%, rgba(200, 168, 122, 0.16), transparent 60%),
      radial-gradient(40rem 24rem at 92% 18%, rgba(200, 168, 122, 0.1), transparent 62%);
    z-index: -1;
  }
`;

const Content = styled.div`
  width: min(1180px, calc(100% - 8rem));
  margin-inline: auto;
  padding-top: clamp(7rem, 12vw, 11rem);
  padding-bottom: 5rem;
  @media (max-width: 760px) { width: calc(100% - 3rem); }
`;

const Eyebrow = styled.p`
  margin: 0;
  color: #c8a87a;
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

const Hero = styled.header`
  max-width: 980px;
  padding: clamp(1.4rem, 3vw, 2rem);
  border: 1px solid #3b3126;
  background: linear-gradient(150deg, rgba(28, 22, 16, 0.92), rgba(11, 11, 11, 0.9));
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.45);
  margin-bottom: clamp(2.4rem, 5vw, 4rem);
  h1 { margin: 1rem 0 1.35rem; font-size: clamp(2.8rem, 7.2vw, 6.2rem); line-height: 0.96; }
  h1 em { display: block; color: #c8a87a; font-weight: 300; }
  > p:last-child { max-width: 60ch; color: #cbc3b8; font-size: clamp(0.9rem, 1.5vw, 1.05rem); }
`;

const Category = styled.section`
  border: 1px solid #2f2921;
  background: linear-gradient(160deg, rgba(18, 18, 18, 0.96), rgba(11, 11, 11, 0.94));
  padding: clamp(1.4rem, 2.8vw, 2rem);
  > header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1rem 2rem;
    margin-bottom: 1.1rem;
  }
  h2 { margin: 0; font-size: clamp(1.7rem, 3.3vw, 2.7rem); line-height: 1.15; }
  .status { color: #b7b0a5; font-size: 0.7rem; }
  @media (max-width: 760px) { > header { flex-direction: column; gap: 0.5rem; } }
`;

const TypeTag = styled.span`
  display: inline-flex;
  align-items: center;
  border: 1px solid #6f5c43;
  color: #c8a87a;
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.25rem 0.55rem;
  margin-bottom: 0.9rem;
  background: rgba(200, 168, 122, 0.09);
`;

const Empty = styled.div`
  border-left: 2px solid #6f5c43;
  padding: 0.5rem 0 0.5rem 1.25rem;
  max-width: 62ch;
  p { margin: 0; color: #b7b0a5; font-size: 0.85rem; }
  p + p { margin-top: 0.35rem; font-size: 0.75rem; color: #9a958d; }
`;

const Project = styled.article<{ $hasImages: boolean }>`
  display: grid;
  grid-template-columns: ${({ $hasImages }) => $hasImages ? 'minmax(0, 1fr) minmax(0, 1fr)' : 'minmax(0, 1fr)'};
  align-items: start;
  gap: clamp(1.35rem, 2.6vw, 2.1rem);
  padding: clamp(1.2rem, 2.4vw, 1.9rem);
  border: 1px solid #30291f;
  background: linear-gradient(160deg, #15120f 0%, #111111 100%);
  box-shadow: 0 20px 55px rgba(0, 0, 0, 0.35);
  transition: transform 220ms ease, border-color 220ms ease;
  & + & { margin-top: 1.25rem; }
  &:hover { transform: translateY(-2px); border-color: #5a4833; }
  h3 { font-size: clamp(1.75rem, 3vw, 2.5rem); line-height: 1.12; margin: 0 0 0.8rem; }
  p { color: #c2b9ae; font-size: 0.86rem; margin: 0 0 0.95rem; white-space: pre-line; }
  dl { margin: 1.25rem 0; }
  dl > div { padding-block: 0.7rem; border-top: 1px solid #2c251b; }
  dt { color: #c8a87a; font-size: 0.7rem; }
  dd { margin: 0.2rem 0 0; font-size: 0.84rem; color: #ece5dc; }
  blockquote {
    margin: 1.3rem 0;
    padding: 0.7rem 0 0.7rem 1rem;
    border-left: 1px solid #c8a87a;
    background: rgba(200, 168, 122, 0.06);
    white-space: pre-line;
    font: italic 1.25rem/1.45 var(--font-cormorant), serif;
  }
  @media (max-width: 760px) { grid-template-columns: minmax(0, 1fr); }
`;

const Images = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 0.8rem;
  align-items: start;
`;

const ImageButton = styled.button`
  display: block;
  position: relative;
  width: 100%;
  min-width: 0;
  padding: 0;
  border: 1px solid #2f271d;
  background: #101010;
  box-shadow: inset 0 0 0 1px rgba(200, 168, 122, 0.07);
  cursor: zoom-in;
`;

const TextLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 44px;
  font-size: 0.8rem;
  text-decoration: underline;
  text-underline-offset: 5px;
  &:hover { color: #c8a87a; }
`;

const Contact = styled.footer`
  padding: clamp(2.2rem, 5vw, 4rem) 0 0;
  border-top: 1px solid #383027;
  margin-top: 1.5rem;
  h2 { font-size: clamp(2rem, 4vw, 3rem); max-width: 22ch; line-height: 1.15; margin: 0 0 1rem; }
  p { color: #b7b0a5; margin-bottom: 1.5rem; }
  .contact-links { display: flex; flex-wrap: wrap; gap: 1rem 2rem; }
  .primary { padding: 0.6rem 1.2rem; border: 1px solid #c8a87a; color: #c8a87a; text-decoration: none; }
  .primary:hover { background: #211b14; }
`;

export default function CollaborationsPage() {
  const { t, locale } = useTranslation();
  const [selected, setSelected] = useState<{ projectId: string; index: number } | null>(null);
  const collections = [...data.collections, ...data.earlyFirstPaintings];
  validateArtCollaborations(data.collaborations, collections);
  const activeProject = data.collaborations.find(project => project.id === selected?.projectId);
  const activeImage = selected ? activeProject?.images[selected.index] : undefined;
  const move = (direction: number) => setSelected(current => {
    const project = data.collaborations.find(item => item.id === current?.projectId);
    if (!current || !project?.images.length) throw new Error('Art collaborations: no active image to navigate.');
    return { ...current, index: (current.index + direction + project.images.length) % project.images.length };
  });

  return (
    <Site data-art-collaborations>
      <ArtNav />
      <Content>
        <Hero>
          <Eyebrow>{t('artContent.collaborations.eyebrow')}</Eyebrow>
          <h1>{t('artContent.collaborations.title')}<em>{t('artContent.collaborations.titleAccent')}</em></h1>
          <p>{t('artContent.collaborations.intro')}</p>
        </Hero>
        <Category id="collaborations-list" aria-labelledby="collaborations-list-heading">
          <header>
            <h2 id="collaborations-list-heading">{t('artContent.collaborations.browse')}</h2>
            {!data.collaborations.length && <span className="status">{t('artContent.collaborations.preparing')}</span>}
          </header>
          {!data.collaborations.length && <Empty>
            <p>{t('artContent.collaborations.emptyNote')}</p>
          </Empty>}
          {data.collaborations.map(project => {
            const original = collaborationPainting(project, collections);
            return (
              <Project key={project.id} data-collaboration={project.id} $hasImages={project.images.length > 0}>
                {project.images.length > 0 && <Images>
                  {project.images.map((image, index) => (
                    <ImageButton key={image.src} type="button" aria-haspopup="dialog"
                      aria-label={`${t('artContent.collaborations.enlarge')}: ${image.alt[locale]}`}
                      style={{ aspectRatio: `${image.width} / ${image.height}` }}
                      onClick={() => setSelected({ projectId: project.id, index })}>
                      <SecureImage src={image.src} alt={image.alt[locale]} fill objectFit="contain"
                        sizes="(max-width: 760px) 90vw, 50vw" />
                    </ImageButton>
                  ))}
                </Images>}
                <div>
                  <TypeTag>{t(`artContent.collaborations.${project.type}.title`)}</TypeTag>
                  <h3>{project.title[locale]}</h3>
                  <p>{project.description[locale]}</p>
                  {project.excerpt && <blockquote>{project.excerpt[locale]}</blockquote>}
                  {(project.credits?.length || project.publication || project.year) && <dl>
                    {project.credits?.map((credit, index) => <div key={`${credit.name}-${index}`}>
                      <dt>{credit.role[locale]}</dt><dd>{credit.name}</dd>
                    </div>)}
                    {project.publication && <div><dt>{t('artContent.collaborations.publication')}</dt><dd>{project.publication}</dd></div>}
                    {project.year && <div><dt>{t('artContent.collaborations.year')}</dt><dd>{project.year}</dd></div>}
                  </dl>}
                  {original && <p><TextLink href={original.href}>
                    {t('artContent.collaborations.original')}: {original.painting.title}<span aria-hidden="true">↗</span>
                  </TextLink></p>}
                  {project.externalUrl && <TextLink href={project.externalUrl} target="_blank" rel="noopener noreferrer"
                    aria-label={`${t(`artContent.collaborations.${project.type}.action`)} (${t('artContent.collaborations.newTab')})`}>
                    {t(`artContent.collaborations.${project.type}.action`)}<span aria-hidden="true">↗</span>
                  </TextLink>}
                </div>
              </Project>
            );
          })}
        </Category>
        <Contact>
          <h2>{t('artContent.collaborations.contactTitle')}</h2>
          <p>{t('artContent.collaborations.contactText')}</p>
          <div className="contact-links">
            <TextLink className="primary" href="/art/contact/">{t('artContent.collaborations.contactAction')}<span aria-hidden="true">↗</span></TextLink>
            <TextLink href="/art/">{t('artContent.collaborations.back')}</TextLink>
          </div>
        </Contact>
      </Content>
      {activeImage && activeProject && <ImageModal isOpen src={activeImage.src} alt={activeImage.alt[locale]}
        onClose={() => setSelected(null)}
        onPrevious={activeProject.images.length > 1 ? () => move(-1) : undefined}
        onNext={activeProject.images.length > 1 ? () => move(1) : undefined} />}
    </Site>
  );
}
