'use client';

import { useTranslation } from '@/i18n/TranslationContext';
import { techPortfolio } from '@/data/techPortfolio';
import { SITE_CONFIG } from '@/lib/seo';
import TechShell from './TechShell';
import {
  Badge, Destination, Diagram, DocumentArt, Eyebrow, Grid, Hero, HeroGrid, Intro,
  NextLink, Note, Panel, Section, SectionIntro, Split, TextLink, Timeline,
} from './styles';

export function EngineeringHome() {
  const { t } = useTranslation();
  return (
    <TechShell current="engineering">
      <Hero>
        <HeroGrid>
          <div>
            <Eyebrow>{t('techContent.hub.eyebrow')}</Eyebrow>
            <h1>{t('techContent.hub.title')}<span>{t('techContent.hub.accent')}</span></h1>
            <Intro>{t('techContent.hub.intro')}</Intro>
          </div>
          <Diagram aria-hidden="true">
            <div className="node">{t('techContent.hub.diagram.think')}</div>
            <div className="node">{t('techContent.hub.diagram.build')}</div>
            <div className="node">{t('techContent.hub.diagram.learn')}</div>
            <span className="caption">{t('techContent.hub.diagram.caption')}</span>
          </Diagram>
        </HeroGrid>
      </Hero>
      <Section aria-labelledby="tech-index">
        <h2 id="tech-index">{t('techContent.hub.index')}</h2>
        <SectionIntro>{t('techContent.hub.indexText')}</SectionIntro>
        <Grid>
          <Destination href={SITE_CONFIG.social.linkedin}>
            <span className="number" aria-hidden="true">01 /</span>
            <h3>{t('techContent.nav.experience')}</h3>
            <p>{t('techContent.hub.experienceText')}</p>
            <span className="action">{t('techContent.open')} <span aria-hidden="true">↗</span></span>
          </Destination>
          <Destination href={SITE_CONFIG.social.linkedin}>
            <span className="number" aria-hidden="true">02 /</span>
            <h3>{t('techContent.nav.courses')}</h3>
            <p>{t('techContent.hub.coursesText')}</p>
            <span className="action">{t('techContent.open')} <span aria-hidden="true">↗</span></span>
          </Destination>
        </Grid>
        <Note>
          <strong>{t('techContent.hub.noteTitle')}</strong>
          <p>{t('techContent.hub.note')}</p>
        </Note>
      </Section>
    </TechShell>
  );
}

export function ExperiencePage() {
  const { t, locale } = useTranslation();
  const resume = techPortfolio.resumePaths[locale];
  return (
    <TechShell current="experience">
      <Hero>
        <Eyebrow>{t('techContent.experience.eyebrow')}</Eyebrow>
        <h1>{t('techContent.experience.title')}<span>{t('techContent.experience.accent')}</span></h1>
        <Intro>{t('techContent.experience.intro')}</Intro>
      </Hero>
      <Section aria-labelledby="tech-profile">
        <Split>
          <div>
            <Eyebrow>{t('techContent.identity')}</Eyebrow>
            <h2 id="tech-profile">{t('techContent.experience.profile')}</h2>
            <SectionIntro>{t('techContent.experience.bio')}</SectionIntro>
            <TextLink href={SITE_CONFIG.social.linkedin}>
              {t('techContent.experience.linkedin')} <span aria-hidden="true">↗</span>
            </TextLink>
          </div>
          <Panel>
            <DocumentArt aria-hidden="true"><span /><span /><span /><span /></DocumentArt>
            <h2>{t('techContent.experience.resume')}</h2>
            <SectionIntro>{t('techContent.experience.resumeText')}</SectionIntro>
            {resume
              ? <TextLink href={resume} download>{t('techContent.experience.download')} <span aria-hidden="true">↓</span></TextLink>
              : <p><Badge>{t('techContent.experience.resumePending')}</Badge></p>}
          </Panel>
        </Split>
      </Section>
      <Section aria-labelledby="tech-timeline">
        <h2 id="tech-timeline">{t('techContent.experience.timeline')}</h2>
        {techPortfolio.experiences.length > 0 ? (
          <Timeline>
            {techPortfolio.experiences.map(experience => (
              <li key={experience.id}>
                <span className="period">{experience.period[locale]}</span>
                <h3>{experience.role[locale]}</h3>
                <p className="organization">{experience.organization}</p>
                <SectionIntro>{experience.summary[locale]}</SectionIntro>
              </li>
            ))}
          </Timeline>
        ) : (
          <Note>
            <strong>{t('techContent.experience.pendingTitle')}</strong>
            <p>{t('techContent.experience.pendingText')}</p>
          </Note>
        )}
      </Section>
      <NextLink href={SITE_CONFIG.social.linkedin}>
        <span><span className="label">{t('techContent.experience.next')}</span><strong>{t('techContent.experience.nextText')}</strong></span>
        <span className="arrow" aria-hidden="true">↗</span>
      </NextLink>
    </TechShell>
  );
}

export function CoursesPage() {
  const { t, locale } = useTranslation();
  return (
    <TechShell current="courses">
      <Hero>
        <HeroGrid>
          <div>
            <Eyebrow>{t('techContent.courses.eyebrow')}</Eyebrow>
            <h1>{t('techContent.courses.title')}<span>{t('techContent.courses.accent')}</span></h1>
            <Intro>{t('techContent.courses.intro')}</Intro>
          </div>
          <Note>
            <strong>{t('techContent.courses.noteTitle')}</strong>
            <p>{t('techContent.courses.note')}</p>
          </Note>
        </HeroGrid>
      </Hero>
      <Section aria-labelledby="tech-catalog">
        <h2 id="tech-catalog">{t('techContent.courses.catalog')}</h2>
        <SectionIntro>{t('techContent.courses.catalogText')}</SectionIntro>
        {techPortfolio.courses.length > 0 ? (
          <Grid>
            {techPortfolio.courses.map(course => (
              <Panel as="article" key={course.id}>
                <Eyebrow>{course.format[locale]}</Eyebrow>
                <h3>{course.title[locale]}</h3>
                <SectionIntro>{course.description[locale]}</SectionIntro>
                <TextLink href={course.href}>{t('techContent.courses.openCourse')} <span aria-hidden="true">↗</span></TextLink>
              </Panel>
            ))}
          </Grid>
        ) : (
          <Grid>
            <Panel>
              <Badge>{t('techContent.courses.pendingLabel')}</Badge>
              <Intro as="div">
                <h3>{t('techContent.courses.pendingTitle')}</h3>
                <SectionIntro>{t('techContent.courses.pendingText')}</SectionIntro>
              </Intro>
            </Panel>
            <Diagram aria-hidden="true">
              <div className="node">{t('techContent.hub.diagram.learn')}</div>
              <div className="node">{t('techContent.hub.diagram.think')}</div>
              <div className="node">{t('techContent.hub.diagram.build')}</div>
              <span className="caption">{t('techContent.hub.diagram.caption')}</span>
            </Diagram>
          </Grid>
        )}
      </Section>
      <NextLink href={SITE_CONFIG.social.linkedin}>
        <span><span className="label">{t('techContent.courses.next')}</span><strong>{t('techContent.courses.nextText')}</strong></span>
        <span className="arrow" aria-hidden="true">↗</span>
      </NextLink>
    </TechShell>
  );
}
