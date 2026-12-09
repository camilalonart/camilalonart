'use client';

import styled from 'styled-components';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import { designCopy, designServices, type DesignServiceId } from '@/data/designServices';
import { SITE_CONFIG } from '@/lib/seo';
import DesignNav from './DesignNav';
import ServiceVisual from './DesignVisual';
import { DesignProjectCards } from './DesignProjects';
import { designGalleryPath } from '@/data/designProjects';
import PhotographyContactFooter from '@/components/photography/PhotographyContactFooter';

const Page = styled.div`
  min-height: 100vh;
  background: #f4f4f0;
  color: #171717;
  font: 400 1rem/1.75 var(--font-montserrat), sans-serif;
  letter-spacing: normal;
  h1, h2, h3 { color: inherit; margin: 0; text-transform: none; letter-spacing: -0.04em; }
  h1 { font: 500 clamp(2.6rem, 5.8vw, 5.5rem)/1.06 var(--font-montserrat), sans-serif; letter-spacing: -0.055em; }
  h2 { font: 500 clamp(2rem, 4vw, 3.5rem)/1.12 var(--font-montserrat), sans-serif; }
  h3 { font: 500 clamp(1.4rem, 2.4vw, 2rem)/1.2 var(--font-montserrat), sans-serif; }
  p { margin: 1rem 0; font-weight: 400; }
  a { color: inherit; }
  :where(a, button):focus-visible { outline: 2px solid currentColor; outline-offset: 5px; }
  [id] { scroll-margin-top: 1.5rem; }
`;

const Inner = styled.div`
  width: min(1280px, calc(100% - 2.5rem));
  margin-inline: auto;
`;

const DirectoryPage = styled(Page)`
  display: flow-root;
`;

const DirectoryFooter = styled(PhotographyContactFooter)`
  background: #e4b9a9;
  color: #171717;
  border-top: 1px solid #c59b8c;
  padding-block: 2rem;
  ul { width: min(1280px, calc(100% - 2.5rem)); margin: 0 auto; padding: 0; }
  a { color: #493b34; font-size: 0.8rem; }
  a:hover { color: #171717; }
`;

const Hero = styled.header`
  padding-block: clamp(3rem, 8vw, 7rem);
  max-width: 1050px;
  h1 em { font-style: normal; color: #7543bd; }
  > p:not(:first-child) { max-width: 64ch; color: #575751; margin-block: 1.75rem; }
`;

const Eyebrow = styled.p`
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin: 0 0 1.25rem !important;
`;

const Action = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 48px;
  font-size: 0.85rem;
  font-weight: 500;
  border-bottom: 1px solid currentColor;
  padding-block: 0.65rem;
  text-decoration: none;
  &:hover { color: #575751; }
`;

const Section = styled.section`
  padding-block: clamp(2.5rem, 6vw, 5rem);
  border-top: 1px solid #cfcfc8;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;
  margin-top: 2.5rem;
  > * { min-width: 0; }
  @media (max-width: 800px) { grid-template-columns: minmax(0, 1fr); gap: 3rem; }
`;

const Card = styled.article`
  h3 { margin-top: 1.5rem; }
  p { color: #575751; font-size: 0.9rem; }
  > a:first-child { display: block; }
`;

const RelatedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.5rem, 4vw, 3rem);
  max-width: 1000px;
  margin-block: 2rem;
  > a { display: block; min-width: 0; text-decoration: none; }
  h3 { display: flex; justify-content: space-between; gap: 1rem; margin-top: 1.25rem; }
  h3 span { font: 400 1.25rem var(--font-montserrat), sans-serif; }
  p { color: #575751; font-size: 0.9rem; max-width: 45ch; }
  a:hover h3, a:focus-visible h3 { text-decoration: underline; text-underline-offset: 6px; }
  @media (max-width: 700px) { grid-template-columns: minmax(0, 1fr); }
`;

const Split = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 6vw, 5rem);
  align-items: center;
  ul { padding-left: 1.25rem; }
  li { padding-block: 0.5rem; }
  @media (max-width: 800px) { grid-template-columns: minmax(0, 1fr); }
`;

const Note = styled.p`
  font-size: 0.8rem;
  color: #575751;
`;

const Contact = styled.section`
  padding: clamp(2rem, 6vw, 5rem);
  margin-block: 2rem 4rem;
  background: #171717;
  border-radius: 28px;
  color: #f4f4f0;
  > p { max-width: 60ch; color: #d3d3cb; }
  .email-action {
    display: inline-flex;
    align-items: center;
    min-height: 48px;
    padding: 0.8rem 1.25rem;
    margin-block: 1rem;
    background: #c8f135;
    color: #171717;
    font-size: 0.85rem;
    font-weight: 500;
  }
  .email-action:hover { background: #d7f76f; }
  .email-address { display: inline-block; min-height: 44px; overflow-wrap: anywhere; font-size: 0.85rem; text-decoration: underline; }
  small { display: block; color: #d3d3cb; font-size: 0.75rem; }
`;

const DirectoryContact = styled(Contact)`
  background: #d9e3cb;
  color: #171717;
  border-radius: 0;
  > p, small { color: #41483b; }
  .email-action {
    max-width: 100%;
    background: #171717;
    color: #f4f4f0;
    border: 1px solid #171717;
    text-decoration: none;
    line-height: 1.5;
  }
  .email-action:hover { background: #41483b; border-color: #41483b; }
  .email-address { text-underline-offset: 5px; }
`;

const Studio = styled(Page)<{ $content: boolean }>`
  background: ${({ $content }) => $content ? '#f5f4ed' : '#faf6ed'};
  color: ${({ $content }) => $content ? '#203d37' : '#352147'};
  h1, h2 { font-family: ${({ $content }) => $content ? 'var(--font-poppins), sans-serif' : 'var(--font-cormorant), serif'}; }
  h1 { font-size: clamp(3.25rem, 7vw, 7rem); }
  h2 { font-size: clamp(2.3rem, 4.5vw, 4rem); }
  section { border-color: ${({ $content }) => $content ? '#c6d0c4' : '#cfc3d5'}; }
  #design-contact {
    background: ${({ $content }) => $content ? '#203d37' : '#3f2368'};
    color: #fff;
    .email-action { background: ${({ $content }) => $content ? '#dfd7f0' : '#eadbff'}; }
    .email-action:hover { background: ${({ $content }) => $content ? '#f0ebf9' : '#d7f76f'}; }
  }
`;
const ContentFooter = styled(PhotographyContactFooter)`
  background: #e2e8de;
  border-top: 1px solid #c6d0c4;
  padding-block: 2rem;
  ul { width: min(1280px, calc(100% - 2.5rem)); margin: 0 auto; padding: 0; }
  a { color: #203d37; font-size: .8rem; }
  a:hover { color: #416258; }
`;
const BrandHero = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);
  padding-block: clamp(3rem, 7vw, 6rem);
  header { padding: 0; }
  > div:last-child { transform: rotate(-3deg); margin: 1rem; }
  @media (max-width: 800px) { grid-template-columns: minmax(0, 1fr); > div:last-child { max-width: 560px; width: calc(100% - 2rem); } }
`;
const ContentHero = styled.div`
  background: #dce5d8;
  border-radius: 0 0 44px 44px;
  padding: clamp(2rem, 6vw, 5rem);
  margin-bottom: 3rem;
  header { text-align: center; padding-top: 1rem; margin: auto; max-width: 1000px; }
  header > p { margin-inline: auto; color: #203d37 !important; }
  h1 { font-weight: 600; font-size: clamp(2.7rem, 6.5vw, 6rem); line-height: 1.12; }
  .content-study { width: min(480px, 100%); margin: -1rem auto 0; transform: rotate(3deg); }
  .content-study [data-design-visual="content"] { background: #dfd7f0; color: #203d37; }
  .content-study .frame { border-color: #203d37; }
`;
const ServiceList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 2rem;
  > div { border-radius: 24px; padding: 2rem; background: #e2e8de; }
  > div:nth-child(2), > div:nth-child(3) { background: #e6dff0; }
  h3 { font-family: var(--font-poppins), sans-serif; font-size: clamp(1.2rem, 2vw, 1.65rem); }
  @media (max-width: 650px) { grid-template-columns: minmax(0, 1fr); }
`;
const ColourNotes = styled.div`
  display: flex;
  gap: .5rem;
  margin-top: 1.75rem;
  i { display: block; width: 28px; height: 28px; border-radius: 50%; background: #ad8fe4; }
  i:nth-child(2) { background: #ff967e; }
  i:nth-child(3) { background: #8fe1cf; }
  i:nth-child(4) { background: #91b9fc; }
`;

function DesignContact({ serviceId }: { serviceId?: DesignServiceId }) {
  const { locale } = useTranslation();
  const copy = designCopy[locale];
  const service = designServices.find(item => item.id === serviceId);
  const subject = service?.title[locale] ?? copy.contactSubject;
  const body = service?.prompts[locale].map(prompt => `${prompt}:\n`).join('\n') ?? '';
  const ContactCard = serviceId ? Contact : DirectoryContact;
  return (
    <ContactCard id="design-contact" aria-labelledby="design-contact-heading">
      <h2 id="design-contact-heading">{copy.contactHeading}</h2>
      <p>{copy.contactIntro}</p>
      <a className="email-action" href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>{copy.contactAction}</a>
      <small>{copy.emailNote}</small>
      <a className="email-address" href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a>
    </ContactCard>
  );
}

export function DesignDirectory() {
  const { locale } = useTranslation();
  const copy = designCopy[locale];
  return (
    <DirectoryPage>
      <DesignNav />
      <Inner>
        <Hero>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1>{copy.headline}</h1>
          <ColourNotes aria-hidden="true"><i /><i /><i /><i /></ColourNotes>
          <p>{copy.intro}</p>
          <Action href="#design-services">{copy.explore}<span aria-hidden="true">&darr;</span></Action>
        </Hero>
        <Section id="design-services" aria-labelledby="design-services-heading">
          <h2 id="design-services-heading">{copy.servicesHeading}</h2>
          <Grid>
            {designServices.map(service => (
              <Card key={service.id} data-design-service={service.id}>
                <Link href={service.href} aria-label={service.title[locale]}><ServiceVisual id={service.id} /></Link>
                <Eyebrow>{service.number}</Eyebrow>
                <h3><Link href={service.href}>{service.title[locale]}</Link></h3>
                <p>{service.summary[locale]}</p>
                <Action href={service.href}>{service.id === 'ux' ? copy.viewProjects : copy.viewService}<span aria-hidden="true">&rarr;</span></Action>
              </Card>
            ))}
          </Grid>
        </Section>
        <DesignContact />
      </Inner>
      <DirectoryFooter />
    </DirectoryPage>
  );
}

export function DesignServicePage({ serviceId }: { serviceId: 'branding' | 'content' }) {
  const { locale } = useTranslation();
  const copy = designCopy[locale];
  const service = designServices.find(item => item.id === serviceId);
  if (!service) throw new RangeError(`Unknown design service: ${serviceId}`);
  const intro = (
    <Hero>
      <Eyebrow><Link href="/creative-services/">{copy.title}</Link> / {service.title[locale]}</Eyebrow>
      <h1>{service.headline[locale]}</h1>
      <p>{service.description[locale]}</p>
      <Action href={designGalleryPath(serviceId)}>{copy.browseProjects}<span aria-hidden="true">↗</span></Action>
    </Hero>
  );
  return (
    <Studio $content={serviceId === 'content'}>
      <DesignNav />
      <Inner>
        {serviceId === 'branding' ? (
          <BrandHero>{intro}<div><ServiceVisual id="branding" /></div></BrandHero>
        ) : (
          <ContentHero>{intro}<div className="content-study"><ServiceVisual id="content" /></div></ContentHero>
        )}
        <Section id="design-projects" aria-labelledby="design-projects-heading">
          <Eyebrow>{copy.projectCollection}</Eyebrow>
          <h2 id="design-projects-heading">{serviceId === 'branding' ? copy.brandStudio : copy.contentStudio}</h2>
          <DesignProjectCards category={serviceId} limit={4} />
          <Action href={designGalleryPath(serviceId)}>{copy.browseProjects}<span aria-hidden="true">↗</span></Action>
        </Section>
        <Section aria-labelledby="design-deliverables-heading">
          {serviceId === 'branding' ? (
          <Split>
            <div><Eyebrow>01 — {service.title[locale]}</Eyebrow><h2 id="design-deliverables-heading">{copy.includes}</h2></div>
            <div>
              <ul>{service.deliverables[locale].map(item => <li key={item}>{item}</li>)}</ul>
              <Note>{copy.scopeNote}</Note>
            </div>
          </Split>
          ) : (
            <>
              <h2 id="design-deliverables-heading">{copy.includes}</h2>
              <ServiceList>{service.deliverables[locale].map((item, index) => <div key={item}><Eyebrow>0{index + 1}</Eyebrow><h3>{item}</h3></div>)}</ServiceList>
              <Note>{copy.scopeNote}</Note>
            </>
          )}
        </Section>
        {serviceId === 'branding' && (
          <Section aria-labelledby="branding-project-heading">
            <Eyebrow>{copy.selectedWork}</Eyebrow>
            <h2 id="branding-project-heading">{copy.brandingProject}</h2>
            <p>{copy.brandingProjectText}</p>
            <Action href="/creative-services/ux-ui-design/projects/cleverlynk/">{copy.viewProject}<span aria-hidden="true">&rarr;</span></Action>
          </Section>
        )}
        <Section aria-labelledby="design-process-heading">
          <h2 id="design-process-heading">{copy.process}</h2>
          <Grid>{copy.steps.map((step, index) => (
            <div key={step.title}><Eyebrow>0{index + 1}</Eyebrow><h3>{step.title}</h3><p>{step.text}</p></div>
          ))}</Grid>
        </Section>
        <Section aria-labelledby="design-prepare-heading">
          <h2 id="design-prepare-heading">{copy.prepare}</h2>
          <ul>{service.prompts[locale].map(prompt => <li key={prompt}>{prompt}</li>)}</ul>
        </Section>
        <DesignContact serviceId={service.id} />
        <Section aria-labelledby="design-related-heading" data-design-related>
          <h2 id="design-related-heading">{copy.related}</h2>
          <RelatedGrid>{designServices.filter(item => item.id !== serviceId).map(item => (
            <Link key={item.id} href={item.href} aria-labelledby={`related-${item.id}`}>
              <ServiceVisual id={item.id} />
              <h3 id={`related-${item.id}`}>{item.title[locale]}<span aria-hidden="true">&rarr;</span></h3>
              <p>{item.summary[locale]}</p>
            </Link>
          ))}</RelatedGrid>
          <Action href="/creative-services/">{copy.allServices}</Action>
        </Section>
      </Inner>
      {serviceId === 'content' && <ContentFooter />}
    </Studio>
  );
}
