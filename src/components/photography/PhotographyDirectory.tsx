'use client';

import styled from 'styled-components';
import PhotographyNav from '@/components/PhotographyNav';
import PhotographyEmail from './PhotographyEmail';
import PhotographyContactFooter from './PhotographyContactFooter';
import SecureImage from '@/components/SecureImage';
import {
  photographyDirectoryCopy,
  photographyDirectoryHero,
  photographyDirectoryServices,
} from '@/data/photographyDirectory';
import LocalizedLink from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';

const Page = styled.div`
  --directory-paper: #f6f3eb;
  --directory-ink: #23372f;
  --directory-muted: #526259;
  --directory-line: #ccd4c4;
  --directory-accent: #d8ed95;
  background: var(--directory-paper);
  color: var(--directory-ink);
  font: 400 1rem/1.7 var(--font-montserrat), sans-serif;
  letter-spacing: 0;

  h1, h2, h3 {
    margin: 0;
    text-transform: none;
    letter-spacing: -0.025em;
    line-height: 1.1;
  }

  a:focus-visible, button:focus-visible {
    outline: 3px solid currentColor;
    outline-offset: 5px;
    box-shadow: 0 0 0 7px var(--directory-paper);
  }
`;

const Inner = styled.div`
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: clamp(1.25rem, 5vw, 4rem);
`;

const Hero = styled.header`
  display: grid;
  gap: 2.5rem;
  padding-block: clamp(2.75rem, 7vw, 6rem);
  align-items: center;
  position: relative;
  border-bottom: 1px solid var(--directory-line);

  @media (min-width: 800px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
    gap: clamp(2rem, 5vw, 5rem);
  }
`;

const Eyebrow = styled.p`
  margin: 0 0 1.25rem;
  font-size: 0.72rem;
  line-height: 1.7;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--directory-muted);
`;

const HeroCopy = styled.div`
  min-width: 0;

  h1 {
    max-width: 11ch;
    font: 500 clamp(3.3rem, 6.5vw, 5.8rem)/0.98 var(--font-cormorant), serif;
    letter-spacing: -0.045em;
  }

  > p:not(:first-child) {
    max-width: 43ch;
    margin: 1.75rem 0;
    color: var(--directory-muted);
    font-size: clamp(0.95rem, 1.25vw, 1.05rem);
  }
`;

const ExploreLink = styled(LocalizedLink)`
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  min-height: 48px;
  padding: 0.8rem 1.3rem;
  border: 1px solid var(--directory-ink);
  border-radius: 100px;
  background: var(--directory-accent);
  color: var(--directory-ink);
  font-size: 0.85rem;
  font-weight: 600;

  &:hover { color: var(--directory-paper); background: var(--directory-ink); }
  span { font-size: 1.2rem; }
`;

const HeroFigure = styled.figure`
  min-width: 0;
  margin: 0;
  position: relative;

  > div {
    position: relative;
    aspect-ratio: 4 / 5;
    max-height: 610px;
    overflow: hidden;
    border-radius: 48% 48% 4px 4px;
    background: var(--directory-line);
  }

  figcaption {
    margin-top: 0.85rem;
    color: var(--directory-muted);
    font-size: 0.75rem;
    font-weight: 500;
    text-align: right;
  }

  @media (max-width: 799px) {
    > div { aspect-ratio: 5 / 4; border-radius: 2px; }
  }
`;

const ServiceSection = styled.section`
  padding-block: clamp(2.5rem, 6vw, 5rem);
  scroll-margin-top: 1.5rem;
`;

const SectionHeader = styled.div`
  max-width: 700px;
  margin-bottom: clamp(2.5rem, 6vw, 4.5rem);

  h2 {
    font: 500 clamp(2.3rem, 4.4vw, 3.65rem)/1.05 var(--font-cormorant), serif;
    letter-spacing: -0.035em;
  }

  > p { margin-top: 1rem; color: var(--directory-muted); font-size: 0.95rem; }
`;

const Grid = styled.div`
  display: grid;
  gap: clamp(1.5rem, 4vw, 3rem);
`;

const ServiceCard = styled.article<{ $accent: string }>`
  --service-accent: ${({ $accent }) => $accent};
  min-width: 0;
  display: grid;
  align-items: center;
  gap: 1.75rem;
  scroll-margin-top: 1.5rem;
  padding: clamp(1rem, 3vw, 2.5rem);
  border: 1px solid var(--directory-line);
  border-radius: 4px 32px 4px 4px;
  background: #edf0e4;
  &:nth-child(2n) { background: #f0e7df; border-radius: 32px 4px 4px 4px; }
  &:nth-child(3n) { background: #e4ebee; }

  h3 {
    font: 500 clamp(2.3rem, 4vw, 3.5rem)/1.05 var(--font-cormorant), serif;
    color: var(--directory-ink);
  }

  @media (min-width: 800px) {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: clamp(2.5rem, 6vw, 5rem);

    &:nth-child(even) {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
    }

    &:nth-child(even) > a { order: 2; }
  }
`;

const CardImage = styled(LocalizedLink)`
  display: block;
  position: relative;
  aspect-ratio: 4 / 3;
  background: var(--directory-line);
  overflow: hidden;
  border-radius: 3px;

  img { filter: grayscale(1); transition: transform 0.6s ease; }
  &:hover img { transform: scale(1.025); }
`;

const CardBody = styled.div`
  min-width: 0;
  padding-block: 0.5rem;

  > p:first-child {
    display: flex;
    align-items: baseline;
    gap: 1rem;
    margin: 0 0 1.25rem;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.09em;
    font-weight: 600;
    color: var(--service-accent);

    span:first-child {
      font: italic 400 1.35rem/1 var(--font-cormorant), serif;
      letter-spacing: 0;
    }
  }

  > p:not(:first-child) {
    margin: 1rem 0 1.5rem;
    max-width: 43ch;
    color: var(--directory-muted);
    font-size: 0.9rem;
    line-height: 1.8;
  }

  h3 a:hover { color: var(--service-accent); }
`;

const CardActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  align-items: center;

  a {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.65rem 1rem;
    color: var(--service-accent);
    font-size: 0.8rem;
    font-weight: 600;
    border: 1px solid currentColor;
    border-radius: 100px;
  }

  a:last-child { color: var(--directory-muted); border-color: transparent; font-weight: 400; }
  a:hover { color: var(--directory-paper); background: var(--directory-ink); border-color: var(--directory-ink); }
`;

const Contact = styled.section`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem 3rem;
  padding-block: clamp(2.5rem, 6vw, 4rem);
  border-top: 1px solid var(--directory-line);
  scroll-margin-top: 2rem;

  > div:first-child { max-width: 580px; }
  > div:first-child > h2 { font: 500 clamp(2rem, 4vw, 3rem)/1.15 var(--font-cormorant), serif; }
  > div:first-child > p { margin-top: 1rem; color: var(--directory-muted); font-size: 0.95rem; }
  > button {
    border: 1px solid var(--directory-ink);
    border-radius: 100px;
    background: var(--directory-ink);
    color: var(--directory-paper);
  }
  > button:hover { background: var(--directory-accent); color: var(--directory-ink); }
`;

export default function PhotographyDirectory() {
  const { locale } = useTranslation();
  const copy = photographyDirectoryCopy[locale];

  return (
    <Page data-photography-directory>
      <PhotographyNav appearance="minimal" />
      <Inner>
        <Hero>
          <HeroCopy>
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <h1>{copy.title}</h1>
            <p>{copy.introduction}</p>
            <ExploreLink href="#photography-services">
              {copy.explore}<span aria-hidden="true">↓</span>
            </ExploreLink>
          </HeroCopy>
          <HeroFigure>
            <div>
              <SecureImage
                src={photographyDirectoryHero}
                alt={copy.heroAlt}
                fill
                priority
                sizes="(max-width: 799px) 90vw, (max-width: 1280px) 44vw, 550px"
              />
            </div>
            <figcaption>{copy.heroCaption}</figcaption>
          </HeroFigure>
        </Hero>

        <ServiceSection id="photography-services" aria-labelledby="photography-services-title">
          <SectionHeader>
            <h2 id="photography-services-title">{copy.servicesTitle}</h2>
            <p>{copy.servicesIntro}</p>
          </SectionHeader>
          <Grid>
            {photographyDirectoryServices.map((service, index) => {
              const content = copy.services[service.id];
              const href = `/photography/${service.id}`;
              return (
                <ServiceCard
                  key={service.id}
                  id={service.id}
                  aria-labelledby={`${service.id}-title`}
                  $accent={service.accent}
                >
                  <CardImage href={`${href}/gallery/`} aria-label={`${copy.galleryAction}: ${content.title}`} data-photography-tile>
                    <SecureImage
                      src={service.image}
                      alt={content.imageAlt}
                      fill
                      sizes="(max-width: 799px) 90vw, (max-width: 1280px) 46vw, 550px"
                      style={{ objectPosition: service.imagePosition }}
                    />
                  </CardImage>
                  <CardBody>
                    <p><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span>{content.category}</span></p>
                    <h3 id={`${service.id}-title`}><LocalizedLink href={href}>{content.title}</LocalizedLink></h3>
                    <p>{content.description}</p>
                    <CardActions>
                      <LocalizedLink href={href} aria-label={`${copy.serviceAction}: ${content.title}`}>
                        {copy.serviceAction}<span aria-hidden="true">↗</span>
                      </LocalizedLink>
                      <LocalizedLink href={`${href}/gallery`} aria-label={`${copy.galleryAction}: ${content.title}`}>
                        {copy.galleryAction}
                      </LocalizedLink>
                    </CardActions>
                  </CardBody>
                </ServiceCard>
              );
            })}
          </Grid>
        </ServiceSection>

        <Contact id="photography-contact" aria-labelledby="photography-contact-title">
          <div>
            <h2 id="photography-contact-title">{copy.contactTitle}</h2>
            <p>{copy.contactDescription}</p>
          </div>
          <PhotographyEmail />
        </Contact>
        <PhotographyContactFooter />
      </Inner>
    </Page>
  );
}
