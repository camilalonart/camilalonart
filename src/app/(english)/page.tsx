'use client';

import React from 'react';
import Link from '@/i18n/LocalizedLink';
import styled from 'styled-components';
import SecureImage from "@/components/SecureImage";
import { visibleSections, type Section } from "@/config/sections";
import { useTranslation } from "@/i18n/TranslationContext";
import { SITE_CONFIG, SEO_IMAGES } from "@/lib/seo";
import InquiryPlanner from '@/components/InquiryPlanner';
import PhotographyContactFooter from '@/components/photography/PhotographyContactFooter';
import { eventPhotography } from '@/data/eventPhotography';
import { everydayCollections } from '@/data/everydayPhotography';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import MobileMenuToggle from '@/components/MobileMenuToggle';
import { useMobileNavigation } from '@/hooks/useMobileNavigation';
import HomePaletteSelector, { useHomePalette } from '@/components/home/HomePaletteSelector';
import { homeAppearance, homePaletteStyle } from '@/data/homePalettes';
import { designServices } from '@/data/designServices';
import DesignVisual from '@/components/design/DesignVisual';
import { shopCopy } from '@/data/shopCopy';
import { sectionAvailability, comingSoonCopy } from '@/config/sectionAvailability';

const previews: Record<string, { src: string; position?: string }> = {
  wedding: { src: '/images/wedding/A7T00021.webp', position: 'center 40%' },
  pets: { src: '/images/pets/A7T02360.webp', position: 'center 38%' },
  family: { src: '/images/family/baby/A7T02099-2.webp' },
  headshots: { src: '/images/headshots/A7T07477.webp', position: 'center 28%' },
  events: { src: eventPhotography.hero.src, position: eventPhotography.hero.position },
  'art-experiences': { src: SEO_IMAGES.experiences },
  art: { src: '/images/art/traditionalArt/Carrying Home/CarryingHome.webp', position: 'center 35%' },
  wildlife: { src: '/images/wildlife/wildlife-landing.webp' },
  everyday: { src: everydayCollections[0]?.cover.src ?? '/images/everyday/A7T04551.webp' },
};

const translationKeys: Record<string, string> = {
  wedding: 'weddingCouples',
  pets: 'petPhotography',
  family: 'familyMaternity',
  headshots: 'headshots',
  'art-experiences': 'artExperiences',
  'ux-ui': 'uxUiDesign',
  art: 'art',
  wildlife: 'wildlifePhotography',
  everyday: 'everydayPhotography',
  'brand-identity': 'brandIdentity',
  'graphic-recording': 'graphicRecording',
  tech: 'softwareEngineering',
};

const personalWorkIds = new Set(['art', 'wildlife', 'everyday']);
const artIds = ['art', 'art-experiences', 'wildlife', 'everyday'];

const illustrationCard = {
  en: {
    title: 'Children’s book illustration',
    description: 'Portfolio in preparation.',
    imageAlt: 'Adventurous, from Camila Londoño’s Dear Inner Child collection, used as a navigation image; not a children’s book project',
    action: 'Explore illustration',
  },
  es: {
    title: 'Ilustración de libros infantiles',
    description: 'Portafolio en preparación.',
    imageAlt: 'Adventurous, de la colección Dear Inner Child de Camila Londoño, como imagen de navegación; no es un proyecto de libro infantil',
    action: 'Explorar ilustración',
  },
};

const Page = styled.div`
  --section-accent: var(--accent);
  min-height: 100vh;
  background: var(--background);
  color: var(--ink);
  font-family: var(--font-montserrat), sans-serif;
  font-weight: 400;
  letter-spacing: 0;

  h1, h2, h3 {
    margin: 0;
    font-family: var(--font-cormorant), serif;
    text-transform: none;
    letter-spacing: -0.025em;
    font-weight: 400;
  }

  p { margin: 0; font-weight: 400; }
  a { color: inherit; }
  a:focus-visible, button:focus-visible, summary:focus-visible, select:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 5px;
  }
  [id] { scroll-margin-top: 2rem; }
  #art-portfolio, #personal-work { --section-accent: var(--secondary); }
  #work-with-me, #design { --section-accent: var(--tertiary); }
  && .planner-primary {
    color: var(--on-accent);
    background: var(--action, var(--accent));
  }
  && .planner-primary:hover { background: var(--action-hover, var(--accent-hover)); }

  @media (prefers-reduced-motion: reduce) {
    &, *, *::before, *::after {
      animation: none !important;
      transition: none !important;
      scroll-behavior: auto !important;
    }
  }
`;

const Container = styled.div`
  width: min(1160px, calc(100% - 10rem));
  margin-inline: auto;

  @media (min-width: 1400px) {
    width: min(1160px, calc(100% - 16rem));
  }

  @media (max-width: 760px) {
    width: calc(100% - 3rem);
  }
`;

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
  padding-block: 1.35rem;
  border-bottom: 1px solid var(--line);

  @media (max-width: 1200px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 0;
    padding-block: 1rem;
  }
`;

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--accent) !important;
  font-family: var(--font-cormorant), serif;
  font-size: 1.65rem;
  letter-spacing: 0.025em;
`;

const Navigation = styled.nav<{ $open: boolean }>`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.35rem 1.25rem;
  margin-left: auto;
  font-size: 0.875rem;

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    border-bottom: 1px solid transparent;
  }
  a:hover { color: var(--accent); border-color: var(--accent); }

  @media (max-width: 1200px) {
    display: ${({ $open }) => $open ? 'flex' : 'none'};
    grid-column: 1 / -1;
    grid-row: 2;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    margin: 1rem 0 0;
    padding-top: 0.5rem;
    border-top: 1px solid var(--line);
    gap: 0;
    a { padding: 0.65rem 0; }
  }
`;

const HeaderControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
`;

const MobileLanguageControl = styled.div`
  display: none;
  button { color: var(--ink); }
  button:hover, button[aria-expanded='true'], button[aria-pressed='true'] {
    background: var(--surface);
    color: var(--accent);
  }
  > div > div { background: var(--background); border-color: var(--field-border); }
  @media (max-width: 1200px) { display: block; }
`;

const Languages = styled.div`
  display: flex;
  gap: 0.15rem;
  button {
    min-width: 44px;
    min-height: 44px;
    color: var(--muted);
    font-size: 0.875rem;
    letter-spacing: 0.04em;
    border: 1px solid transparent;
  }
  button[aria-pressed='true'] { color: var(--accent); border-bottom-color: var(--accent); }
  button:hover { color: var(--ink); }
  @media (max-width: 1200px) { display: none; }
`;

const Hero = styled.section`
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: clamp(2rem, 4vw, 4rem);
  max-width: 1280px;
  margin-inline: auto;
  padding: clamp(3rem, 6vw, 6rem) 0;

  .hero-copy { position: relative; z-index: 1; min-width: 0; }

  h1 {
    margin: 0 0 1.8rem;
    line-height: 0.9;
  }
  .hero-greeting {
    display: block;
    margin-bottom: 0.8rem;
    font-size: clamp(1.7rem, 2.5vw, 2.5rem);
    letter-spacing: -0.02em;
    color: var(--ink);
  }
  h1 em {
    display: block;
    width: fit-content;
    color: var(--accent);
    font-size: clamp(6rem, 12vw, 11rem);
    font-weight: 400;
    letter-spacing: -0.065em;
  }
  .hero-actions {
    gap: 1rem 1.75rem;
    margin-top: 2rem;
  }
  .hero-actions > a:first-child {
    border-radius: 100px;
    padding: 0.85rem 1.5rem;
  }

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.7fr);
    align-items: start;
    gap: 0;
    padding-block: 2.5rem 3rem;
    .hero-copy { display: contents; }
    h1 { grid-column: 1; grid-row: 1; align-self: center; z-index: 1; margin: 0; }
    h1 em { font-size: clamp(4.5rem, 15vw, 7rem); }
    .hero-greeting { font-size: 1.5rem; }
    .hero-facets { grid-column: 1 / -1; margin-top: 2rem !important; }
    .hero-intro, .hero-actions { grid-column: 1 / -1; }
    .hero-actions { margin-top: 1.5rem; }
  }

  @media (max-width: 380px) {
    h1 em { font-size: 4.1rem; }
    .hero-actions { gap: 0.5rem 1rem; }
  }
`;

const Eyebrow = styled.p`
  color: var(--section-accent);
  font-size: 0.8rem;
  line-height: 1.7;
  letter-spacing: 0.18em;
  text-transform: uppercase;
`;

const Intro = styled.p`
  max-width: 48ch;
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.8;
`;

const Facets = styled.p`
  margin: 0 0 1rem !important;
  max-width: 40ch;
  font-size: 0.875rem;
  font-weight: 500 !important;
  line-height: 1.8;
  color: var(--accent);
`;

const Portrait = styled.div`
  position: relative;
  width: min(100%, 380px);
  justify-self: center;
  margin: 1.5rem 0;
  min-width: 0;
  &::before {
    content: '';
    position: absolute;
    inset: -1rem 0.7rem;
    border: 1px solid var(--secondary);
    border-radius: 50% 50% 45% 45%;
    transform: rotate(12deg);
    opacity: 0.65;
    pointer-events: none;
  }
  &::after {
    content: '';
    position: absolute;
    right: -0.35rem;
    top: 14%;
    width: clamp(1.5rem, 3vw, 2.75rem);
    aspect-ratio: 1;
    background: var(--secondary);
    clip-path: polygon(50% 0, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0 50%, 40% 40%);
    pointer-events: none;
  }
  .portrait-image {
    position: relative;
    aspect-ratio: 4 / 5;
    overflow: hidden;
    border-radius: 50% 50% 45% 45%;
    transform: rotate(-4deg);
    background: var(--surface);
  }
  img { filter: grayscale(1); transform: rotate(4deg) scale(1.1); }

  @media (max-width: 760px) {
    grid-column: 2;
    grid-row: 1;
    width: 100%;
    max-width: 230px;
    margin: 0.75rem 0;
    &::before { inset: -0.5rem 0.25rem; }
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.8rem 1.5rem;
  margin-top: 2rem;
`;

const PrimaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  min-height: 48px;
  padding: 0.75rem 1.1rem;
  border: 1px solid var(--action, var(--accent));
  background: var(--action, var(--accent));
  color: var(--on-accent) !important;
  font-size: 0.875rem;
  font-weight: 500;
  &:hover {
    background: var(--action-hover, var(--accent-hover));
    border-color: var(--action-hover, var(--accent-hover));
  }
`;

const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  min-height: 48px;
  font-size: 0.875rem;
  text-decoration: underline;
  text-underline-offset: 0.35em;
  &:hover { color: var(--accent); }
`;

const ImageTile = styled(Link)`
  position: relative;
  isolation: isolate;
  display: grid;
  align-items: end;
  min-width: 0;
  width: 100%;
  min-height: 280px;
  background: #171717;
  color: #fff;
  text-decoration: none;

  .tile-image {
    position: absolute;
    inset: 0;
    z-index: -2;
    overflow: hidden;
  }
  .tile-image img { filter: grayscale(1); transition: transform 450ms ease; }
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background: linear-gradient(180deg, transparent 10%, rgb(8 8 8 / 8%) 30%, rgb(8 8 8 / 74%) 65%, rgb(8 8 8 / 94%));
  }
  .tile-copy { padding: clamp(1.25rem, 2vw, 2rem); }
  .tile-copy h2, .tile-copy h3, .tile-copy p { color: #fff; }
  .tile-action {
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.25rem;
    min-height: 44px;
    margin-top: 0.85rem;
    border-bottom: 1px solid #fff;
    color: #fff;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.6;
  }
  &:hover .tile-action, &:focus-visible .tile-action {
    text-decoration: underline;
    text-underline-offset: 0.3em;
  }
  @media (prefers-reduced-motion: no-preference) {
    &:hover .tile-image img, &:focus-visible .tile-image img { transform: scale(1.035); }
  }
`;

const SectionBlock = styled.section`
  padding-block: clamp(3rem, 6vw, 5rem);
  border-top: 1px solid var(--line);
`;

const PortfolioFeature = styled(ImageTile)`
  min-height: clamp(420px, 54vw, 640px);
  .tile-copy { padding: clamp(1.5rem, 5vw, 4rem); }
  .tile-copy h2 {
    max-width: 12ch;
    font-size: clamp(3rem, 6vw, 5.8rem);
    line-height: 1;
    margin-bottom: 1rem;
  }
  .tile-copy p { max-width: 42ch; font-size: 0.9375rem; line-height: 1.8; }
  .tile-action { margin-top: 1.5rem; }
`;

const SectionHeading = styled.div`
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1.5rem 3rem;
  margin-bottom: 2rem;
  h2 { margin-top: 0.7rem; font-size: clamp(2.4rem, 4vw, 3.5rem); line-height: 1.1; }
  > p { max-width: 38ch; color: var(--muted); font-size: 0.9375rem; line-height: 1.8; }
  @media (max-width: 760px) { flex-direction: column; align-items: start; gap: 1rem; }
`;

const CardGrid = styled.div<{ $art?: boolean }>`
  display: grid;
  grid-template-columns: repeat(${props => props.$art ? 4 : 6}, minmax(0, 1fr));
  gap: 1.25rem;
  > a { grid-column: span 2; }
  ${props => !props.$art && `
    > a:nth-child(-n + 2) { grid-column: span 3; min-height: 370px; }
  `}
  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    > a, > a:nth-child(-n + 2) { grid-column: auto; min-height: 340px; }
    > a:last-child:nth-child(odd) { grid-column: 1 / -1; }
  }
  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
    > a, > a:nth-child(-n + 2) { min-height: 360px; }
  }
`;

const Card = styled(ImageTile)`
  min-height: 370px;
  h3 { font-size: clamp(1.85rem, 2.6vw, 2.5rem); line-height: 1.12; margin-bottom: 0.65rem; }
  .description { font-size: 0.8125rem; line-height: 1.7; max-width: 38ch; }
  &[data-discipline='pets'], &[data-discipline='art-experiences'] {
    h3 { font-family: var(--font-poppins), sans-serif; font-size: 1.5rem; letter-spacing: -0.02em; }
  }
  &[data-discipline='headshots'], &[data-discipline='events'] {
    h3 { font-family: var(--font-montserrat), sans-serif; font-size: 1.5rem; letter-spacing: -0.02em; }
  }
`;

const DesignLinks = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;
  margin-bottom: 0.75rem;
  > a { display: block; min-width: 0; color: var(--ink); text-decoration: none; }
  .design-label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    min-height: 48px;
    margin-top: 0.75rem;
    font-size: 0.95rem;
    line-height: 1.5;
  }
  a:hover .design-label, a:focus-visible .design-label {
    color: var(--section-accent);
    text-decoration: underline;
    text-underline-offset: 0.3em;
  }
  @media (max-width: 760px) { grid-template-columns: minmax(0, 1fr); gap: 1.5rem; }
`;

const HomeContactFooter = styled(PhotographyContactFooter)`
  border-color: var(--line);
  color: var(--ink);
  a { color: inherit; font-size: 0.8125rem; }
  a:hover { color: var(--accent); }
`;

const FooterCredits = styled.div`
  padding-block: 1.5rem 2rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem 2rem;
  color: var(--muted);
  font-size: 0.8125rem;
  line-height: 1.7;
`;

export default function HomePage() {
  const { t, locale, setLocale } = useTranslation();
  const { palette, choosePalette } = useHomePalette();
  const illustration = illustrationCard[locale];
  const mobileNavigation = useMobileNavigation(1200);
  const services = visibleSections.filter(section => section.category === 'photography' && !personalWorkIds.has(section.id));
  const artWork = artIds.flatMap(id => visibleSections.filter(section => section.id === id));
  const design = visibleSections.find(section => section.id === 'design');

  const titleFor = (section: Section) => section.id === 'events'
    ? eventPhotography.directory[locale].title
    : translationKeys[section.id]
      ? t(`home.${translationKeys[section.id]}.title`)
      : section.title;

  const renderCard = (section: Section) => {
    const preview = previews[section.id];
    if (!preview) return null;
    const title = titleFor(section);
    return (
      <Card
        key={section.id}
        href={section.href}
        data-discipline={section.id}
      >
        <div className="preview tile-image">
          <SecureImage
            src={preview.src}
            alt={section.id === 'events' ? eventPhotography.directory[locale].imageAlt
              : section.id === 'everyday' && everydayCollections.length ? everydayCollections[0].cover.alt[locale]
              : t(`homepage.images.${section.id}`)}
            fill
            objectFit="cover"
            style={{ objectPosition: preview.position }}
            showWatermark={false}
            sizes={section.id === 'wedding' || section.id === 'pets' || artIds.includes(section.id)
              ? '(max-width: 560px) calc(100vw - 40px), (max-width: 1200px) 46vw, calc(50vw - 82px)'
              : '(max-width: 560px) calc(100vw - 40px), (max-width: 1000px) 90vw, (max-width: 1200px) 30vw, calc(33.333vw - 61.333px)'}
          />
        </div>
        <div className="tile-copy">
          <h3>{title}</h3>
          <p className="description">
            {section.id === 'events'
              ? eventPhotography.directory[locale].description
              : t(`homepage.cards.${section.id}`)}
          </p>
          <span className="card-action tile-action">
            {t(section.id === 'everyday' && !everydayCollections.length ? 'homepage.collectionComingSoon' : section.id === 'art-experiences'
              ? 'homepage.worlds.art-experiences.action'
              : personalWorkIds.has(section.id) ? 'homepage.exploreCollection' : 'homepage.viewService')}
            <span aria-hidden="true">↗</span>
          </span>
        </div>
      </Card>
    );
  };

  return (
    <Page style={homePaletteStyle(palette)} data-home-palette={palette}>
      <Container>
        <Header {...mobileNavigation.containerProps}>
          <Brand href="/" aria-label={t('homepage.homeLabel')}>camilalonart<span aria-hidden="true">.</span></Brand>
          <Navigation id="home-navigation-links" $open={mobileNavigation.open}
            aria-label={t('homepage.navigation')} onClick={mobileNavigation.close}>
            <a href={`mailto:${SITE_CONFIG.contact.email}`}>{t('nav.contact')}</a>
            <Link href="/art/">{t('homepage.artPortfolioAction')}</Link>
            <Link href="/photography/">{t('homepage.servicesNav')}</Link>
            <Link href="/art-experiences/">{t('homepage.workNav')}</Link>
            <Link href={sectionAvailability.tech.comingSoon ? sectionAvailability.tech.entryPath : SITE_CONFIG.social.linkedin}>{t('homepage.engineeringNav')}</Link>
            <Link href="/creative-services/">{t('homepage.designNav')}</Link>
          </Navigation>
          <HeaderControls>
            <Languages role="group" aria-label={t('homepage.language')}>
              <button type="button" lang="en" aria-label="English" aria-pressed={locale === 'en'} onClick={() => setLocale('en')}>EN</button>
              <button type="button" lang="es" aria-label="Español" aria-pressed={locale === 'es'} onClick={() => setLocale('es')}>ES</button>
            </Languages>
            <MobileLanguageControl><LanguageSwitcher /></MobileLanguageControl>
            <MobileMenuToggle ref={mobileNavigation.buttonRef} open={mobileNavigation.open}
              controls="home-navigation-links" breakpoint={1200} onClick={mobileNavigation.toggle} />
          </HeaderControls>
        </Header>

        {homeAppearance.showPaletteSelector && <HomePaletteSelector palette={palette} onChange={choosePalette} />}

        <Hero aria-labelledby="home-heading">
          <div className="hero-copy">
            <h1 id="home-heading"><span className="hero-greeting">{t('homepage.heroTitle')}</span> <em>{t('homepage.heroEmphasis')}</em></h1>
            <Facets className="hero-facets">{t('homepage.facets')}</Facets>
            <Intro className="hero-intro">{t('homepage.studioIntro')}</Intro>
            <Actions className="hero-actions">
              <PrimaryLink href="#contact">{t('homepage.workWithMe')} <span aria-hidden="true">↓</span></PrimaryLink>
              <TextLink href="#art-portfolio">{t('homepage.exploreMyWork')} <span aria-hidden="true">↓</span></TextLink>
            </Actions>
          </div>
          <Portrait>
            <div className="portrait-image">
              <SecureImage
                src={SEO_IMAGES.artist}
                alt={t('homepage.images.portrait')}
                fill
                priority
                objectFit="cover"
                style={{ objectPosition: 'center 35%' }}
                showWatermark={false}
                sizes="(max-width: 760px) 40vw, (max-width: 1100px) 35vw, 380px"
              />
            </div>
          </Portrait>
        </Hero>

        <SectionBlock id="contact" aria-labelledby="contact-heading">
          <SectionHeading>
            <div><Eyebrow>{t('homepage.processEyebrow')}</Eyebrow><h2 id="contact-heading">{t('homepage.processTitle')}</h2></div>
            <p>{t('homepage.processIntro')}</p>
          </SectionHeading>
          <InquiryPlanner />
        </SectionBlock>

        <SectionBlock id="art-portfolio" aria-labelledby="art-portfolio-heading">
          <Eyebrow>{t('homepage.artPortfolioEyebrow')}</Eyebrow>
          <PortfolioFeature href="/art/" aria-labelledby="art-portfolio-heading">
            <div className="tile-image">
              <SecureImage
                src={previews.art.src}
                alt={t('homepage.images.art')}
                fill
                objectFit="cover"
                style={{ objectPosition: previews.art.position }}
                showWatermark={false}
                sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1200px) calc(100vw - 96px), calc(100vw - 144px)"
              />
            </div>
            <div className="tile-copy">
              <h2 id="art-portfolio-heading">{t('homepage.artPortfolioAction')}</h2>
              <p>{t('homepage.cards.art')}</p>
              <span className="tile-action">{t('homepage.artPortfolioExplore')} <span aria-hidden="true">↗</span></span>
            </div>
          </PortfolioFeature>
        </SectionBlock>

        {services.length > 0 && (
          <SectionBlock id="work-with-me" aria-labelledby="services-heading">
            <SectionHeading>
              <div><Eyebrow>{t('homepage.servicesEyebrow')}</Eyebrow><h2 id="services-heading">{t('homepage.servicesTitle')}</h2></div>
              <p>{t('homepage.servicesIntro')}</p>
            </SectionHeading>
            <CardGrid>{services.map(renderCard)}</CardGrid>
            <TextLink as={Link} href="/photography/">{t('homepage.compareSessions')} <span aria-hidden="true">↗</span></TextLink>
          </SectionBlock>
        )}

        {artWork.length > 0 && (
          <SectionBlock id="personal-work" aria-labelledby="work-heading">
            <SectionHeading>
              <div><Eyebrow>{t('homepage.workEyebrow')}</Eyebrow><h2 id="work-heading">{t('homepage.workTitle')}</h2></div>
              <p>{t('homepage.workIntro')}</p>
            </SectionHeading>
            <CardGrid $art>
              {artWork.map(renderCard)}
              <Card href="/my-art/childrens-book-illustrations/" data-discipline="illustration">
                <div className="tile-image">
                  <SecureImage
                    src="/images/art/traditionalArt/Dear Inner Child/Adventurous.webp"
                    alt={illustration.imageAlt}
                    fill
                    objectFit="cover"
                    showWatermark={false}
                    sizes="(max-width: 560px) calc(100vw - 40px), (max-width: 1000px) 90vw, (max-width: 1200px) 46vw, calc(50vw - 82px)"
                  />
                </div>
                <div className="tile-copy">
                  <h3>{illustration.title}</h3>
                  <p className="description">{illustration.description}</p>
                  <span className="tile-action">{illustration.action} <span aria-hidden="true">↗</span></span>
                </div>
              </Card>
              <Card href="/shop/" data-discipline="shop">
                <div className="tile-image">
                  <SecureImage
                    src={previews.art.src}
                    alt={shopCopy[locale].artwork}
                    fill
                    objectFit="cover"
                    showWatermark={false}
                    sizes="(max-width: 560px) calc(100vw - 40px), (max-width: 1200px) 46vw, calc(50vw - 82px)"
                  />
                </div>
                <div className="tile-copy">
                  <h3>{shopCopy[locale].title}</h3>
                  <p className="description">{shopCopy[locale].description}</p>
                  <span className="tile-action">{shopCopy[locale].action} <span aria-hidden="true">↗</span></span>
                </div>
              </Card>
            </CardGrid>
          </SectionBlock>
        )}

        <SectionBlock id="engineering" aria-labelledby="engineering-heading">
          <SectionHeading>
            <div><Eyebrow>{t('homepage.engineeringEyebrow')}</Eyebrow><h2 id="engineering-heading">{t('homepage.engineeringTitle')}</h2></div>
          </SectionHeading>
          <TextLink as={Link} href={sectionAvailability.tech.comingSoon ? sectionAvailability.tech.entryPath : SITE_CONFIG.social.linkedin}>
            {sectionAvailability.tech.comingSoon ? comingSoonCopy[locale].heading : t('homepage.linkedinLink')} <span aria-hidden="true">↗</span>
          </TextLink>
        </SectionBlock>

        <SectionBlock id="design" aria-labelledby="design-heading">
          <SectionHeading>
            <div><Eyebrow>{t('homepage.designEyebrow')}</Eyebrow><h2 id="design-heading">{t('homepage.designTitle')}</h2></div>
            <p>{t('homepage.designIntro')}</p>
          </SectionHeading>
          <DesignLinks>
            {designServices.map(service => (
              <Link key={service.id} href={service.href}>
                <DesignVisual id={service.id} />
                <span className="design-label">{service.title[locale]} <span aria-hidden="true">↗</span></span>
              </Link>
            ))}
          </DesignLinks>
          <TextLink as={Link} href={design?.href ?? '/creative-services/'}>{t('homepage.designLink')} <span aria-hidden="true">↗</span></TextLink>
        </SectionBlock>

        <HomeContactFooter />
        <FooterCredits><span>© Camilalonart · {t('home.title')}</span><span>{t('homepage.footer')}</span></FooterCredits>
      </Container>
    </Page>
  );
}
