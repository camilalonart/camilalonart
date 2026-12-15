'use client';

import styled from 'styled-components';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import DesignNav from './DesignNav';
import { uxuiProjects, type UXUIProject } from '@/data/uxuiProjects';
import { designServices, designCopy } from '@/data/designServices';
import { serviceGuides } from '@/data/serviceGuides';
import { SITE_CONFIG } from '@/lib/seo';

export const uxPalette = {
  ink: '#182b46',
  paper: '#f6f7f2',
  blue: '#244fc4',
  paleBlue: '#dce6fa',
  muted: '#506078',
  line: '#cbd3df',
};

const copy = {
  en: {
    eyebrow: 'Camila Londoño / Digital product design',
    title: 'Good design.',
    emphasis: 'Clear next steps.',
    intro: 'Turn a complex idea into an experience that feels simple. I design thoughtful flows, expressive interfaces and visual systems that bring your product together.',
    work: 'Explore the work',
    talk: 'Let’s talk about your product',
    featured: 'Real client case / Alfred',
    featuredText: 'Product screen design · Colombia',
    featuredTags: ['UX/UI', 'Product screens', 'Interaction patterns', 'Client project'],
    preview: 'Open case',
    approach: ['Understand the journey', 'Shape the experience', 'Connect the details'],
    trajectoryLabel: '01 / Trajectory',
    trajectoryTitle: 'Real client work, from flow to final screens.',
    trajectoryIntro: 'A compact view of the projects and scope behind this practice.',
    trajectoryCards: [
      {
        title: 'Alfred',
        subtitle: 'Colombia · Product screen design',
        text: 'Design work focused on product screens and interaction clarity for a real client case.',
      },
      {
        title: 'Cleverlynk',
        subtitle: 'Colombia · End-to-end design',
        text: 'Logo, branding, UX/UI and product screens. The startup was later acquired by Rappi.',
      },
      {
        title: 'Delivery scope',
        subtitle: 'From strategy to interface',
        text: 'User flows, information architecture, wireframes, interactive prototypes and UI visual systems.',
      },
    ],
    servicesLabel: '02 / How I can help',
    servicesTitle: 'From the first flow to the final detail.',
    servicesIntro: 'A new product, a confusing journey or an interface ready for a refresh. We can focus on the part that needs attention, or connect the pieces from end to end.',
    services: [
      { title: 'Give the journey a direction.', text: 'Organise what people need to do and how they move through your product.', output: 'User flows · Information architecture' },
      { title: 'Make the idea tangible.', text: 'Explore structure and interactions before committing to polished screens.', output: 'Wireframes · Interactive prototypes' },
      { title: 'Bring the interface to life.', text: 'Build a visual language with clear hierarchy, considered typography and consistent components.', output: 'UI design · Product screens · Visual systems' },
    ],
    processLabel: '03 / Working together',
    processTitle: 'A clear process. Room to explore.',
    steps: [
      { title: 'Understand', text: 'We discuss the audience, the key journey and what already exists. Together we define the scope, constraints and priorities.' },
      { title: 'Explore', text: 'Flows and wireframes make the direction visible. We review the structure and interactions before refining the visual design.' },
      { title: 'Refine & deliver', text: 'We develop the agreed screens and visual system, review the details and prepare the design files and handoff materials in scope.' },
    ],
    faqLabel: '04 / Before we begin',
    faqTitle: 'A few useful answers.',
    extraQuestions: [
      { title: 'Can we improve an existing product?', text: 'Yes. Share the current experience and the journey you want to improve. The scope can focus on that journey rather than redesigning everything.' },
      { title: 'What about timing and pricing?', text: 'These depend on the product, deliverables and review needs. Send a little context and your target date so we can discuss a realistic scope before committing.' },
    ],
    email: 'Prefer email? Start with a few prompts.',
  },
  es: {
    eyebrow: 'Camila Londoño / Diseño de productos digitales',
    title: 'Buen diseño.',
    emphasis: 'Un camino claro.',
    intro: 'Transforma una idea compleja en una experiencia que se sienta simple. Diseño flujos intuitivos, interfaces con personalidad y sistemas visuales que conectan tu producto.',
    work: 'Explora los proyectos',
    talk: 'Hablemos de tu producto',
    featured: 'Caso real / Alfred',
    featuredText: 'Diseño de pantallas de producto · Colombia',
    featuredTags: ['UX/UI', 'Pantallas de producto', 'Patrones de interacción', 'Proyecto de cliente'],
    preview: 'Abrir caso',
    approach: ['Entender el recorrido', 'Dar forma a la experiencia', 'Conectar los detalles'],
    trajectoryLabel: '01 / Trayectoria',
    trajectoryTitle: 'Trabajo real con clientes, del flujo a las pantallas finales.',
    trajectoryIntro: 'Una vista compacta de los proyectos y el alcance detrás de esta práctica.',
    trajectoryCards: [
      {
        title: 'Alfred',
        subtitle: 'Colombia · Diseño de pantallas de producto',
        text: 'Trabajo centrado en pantallas de producto y claridad de interacción para un caso real.',
      },
      {
        title: 'Cleverlynk',
        subtitle: 'Colombia · Diseño end-to-end',
        text: 'Logotipo, branding, UX/UI y pantallas de producto. La startup fue adquirida por Rappi.',
      },
      {
        title: 'Alcance de entrega',
        subtitle: 'De estrategia a interfaz',
        text: 'Flujos de usuario, arquitectura de información, wireframes, prototipos interactivos y sistemas visuales de UI.',
      },
    ],
    servicesLabel: '02 / Cómo puedo ayudarte',
    servicesTitle: 'Del primer flujo al último detalle.',
    servicesIntro: 'Un producto nuevo, un recorrido confuso o una interfaz que necesita renovarse. Podemos enfocarnos en lo que necesita atención o conectar las piezas de principio a fin.',
    services: [
      { title: 'Dale dirección al recorrido.', text: 'Organizamos lo que las personas necesitan hacer y cómo se mueven por tu producto.', output: 'Flujos de usuario · Arquitectura de información' },
      { title: 'Haz tangible la idea.', text: 'Exploramos la estructura y las interacciones antes de pasar a las pantallas finales.', output: 'Wireframes · Prototipos interactivos' },
      { title: 'Dale vida a la interfaz.', text: 'Construimos un lenguaje visual con jerarquía clara, tipografía cuidada y componentes consistentes.', output: 'Diseño UI · Pantallas de producto · Sistemas visuales' },
    ],
    processLabel: '03 / Trabajemos juntos',
    processTitle: 'Un proceso claro. Espacio para explorar.',
    steps: [
      { title: 'Entender', text: 'Conversamos sobre el público, el recorrido principal y lo que ya existe. Definimos juntos el alcance, las restricciones y las prioridades.' },
      { title: 'Explorar', text: 'Los flujos y wireframes hacen visible la dirección. Revisamos la estructura y las interacciones antes de afinar el diseño visual.' },
      { title: 'Refinar y entregar', text: 'Desarrollamos las pantallas y el sistema visual acordados, revisamos los detalles y preparamos los archivos y materiales de entrega incluidos en el alcance.' },
    ],
    faqLabel: '04 / Antes de empezar',
    faqTitle: 'Algunas respuestas útiles.',
    extraQuestions: [
      { title: '¿Podemos mejorar un producto existente?', text: 'Sí. Comparte la experiencia actual y el recorrido que quieres mejorar. Podemos enfocarnos en ese recorrido sin rediseñar todo el producto.' },
      { title: '¿Cuánto cuesta y cuánto tarda?', text: 'Depende del producto, los entregables y las revisiones necesarias. Cuéntame un poco del proyecto y tus fechas para conversar sobre un alcance realista antes de comprometernos.' },
    ],
    email: '¿Prefieres el correo? Empieza con estas preguntas.',
  },
};

export const UXPage = styled.div`
  background: ${uxPalette.paper};
  color: ${uxPalette.ink};
  font: 400 1rem/1.75 var(--font-poppins), sans-serif;
  letter-spacing: normal;
  *, *::before, *::after { box-sizing: border-box; }
  h1, h2, h3 { text-transform: none; font-style: normal; }
  a { text-underline-offset: 5px; }
  :where(a, button, summary):focus-visible { outline: 3px solid ${uxPalette.blue}; outline-offset: 5px; }
  [id] { scroll-margin-top: 2rem; }
`;

const Inner = styled.div`
  width: min(1280px, calc(100% - 2.5rem));
  margin-inline: auto;
`;

const Label = styled.p`
  margin: 0 0 1.25rem;
  font: 500 .7rem/1.6 var(--font-montserrat), sans-serif;
  letter-spacing: .12em;
  text-transform: uppercase;
`;

const Hero = styled.header`
  padding-block: clamp(2.5rem, 6vw, 6rem) 2rem;
  .hero-grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(2rem, 5vw, 5rem); align-items: center; }
  .hero-grid > * { min-width: 0; }
  h1 { margin: 0; color: ${uxPalette.ink}; font: 500 clamp(3rem, 5.5vw, 5.7rem)/1.07 var(--font-montserrat), sans-serif; letter-spacing: -.065em; }
  h1 span { display: block; color: ${uxPalette.blue}; }
  .intro { max-width: 53ch; color: ${uxPalette.muted}; margin-block: 1.75rem; font-size: .95rem; }
  .approach { display: flex; flex-wrap: wrap; gap: .75rem 2rem; margin: 3rem 0 0; padding: 1.25rem 0 0; border-top: 1px solid ${uxPalette.line}; list-style: none; font-size: .75rem; }
  .approach span { color: ${uxPalette.blue}; margin-right: .75rem; font-family: var(--font-montserrat), sans-serif; }
  @media (max-width: 850px) { .hero-grid { grid-template-columns: minmax(0, 1fr); } }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: .75rem 1.5rem;
  align-items: center;
  a { display: inline-flex; gap: 1.5rem; align-items: center; min-height: 48px; font-size: .8rem; color: ${uxPalette.ink}; }
  a:first-child { padding: .8rem 1.25rem; background: ${uxPalette.blue}; color: white; text-decoration: none; border-radius: 6px; }
  a:hover { text-decoration: underline; }
`;

const CaseCard = styled.button`
  display: block;
  width: 100%;
  padding: clamp(1.25rem, 3vw, 2rem);
  border: 1px solid #b7c9e8;
  border-radius: 20px;
  background: ${uxPalette.paleBlue};
  color: ${uxPalette.ink};
  text-align: left;
  cursor: pointer;
  font: inherit;
  .topline { display: flex; justify-content: space-between; gap: 1rem; font-size: .7rem; margin-bottom: 1.5rem; }
  .meta { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; margin-block: 1.5rem; }
  .meta span { border: 1px solid #b7c9e8; border-radius: 8px; background: #eef4ff; padding: .55rem .65rem; font-size: .68rem; }
  .caption { display: flex; justify-content: space-between; gap: 1rem; margin-top: 1.5rem; font-size: .75rem; }
  .caption strong { font-weight: 500; }
  &:hover .caption strong { text-decoration: underline; text-underline-offset: 5px; }
`;

const Section = styled.section`
  padding-block: clamp(3rem, 7vw, 6rem);
  border-top: 1px solid ${uxPalette.line};
  h2 { font: 500 clamp(2rem, 4vw, 3.5rem)/1.15 var(--font-montserrat), sans-serif; letter-spacing: -.05em; max-width: 23ch; margin: 0; color: inherit; }
  h3 { font: 500 1.35rem/1.3 var(--font-montserrat), sans-serif; letter-spacing: -.03em; margin: 0 0 1rem; color: inherit; }
  .intro { max-width: 68ch; color: ${uxPalette.muted}; margin: 1.5rem 0 2rem; }
  .scope { font-size: .8rem; color: ${uxPalette.muted}; margin: 1.5rem 0 0; }
`;

const Trajectory = styled(Section)`
  background: white;
  .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem; }
  article {
    padding: clamp(1.25rem, 2.5vw, 1.75rem);
    border: 1px solid ${uxPalette.line};
    border-radius: 14px;
    background: #fbfcff;
    display: flex;
    flex-direction: column;
    gap: .65rem;
  }
  article h3 { margin: 0; font-size: 1.15rem; }
  article .sub { font-size: .72rem; color: ${uxPalette.blue}; letter-spacing: .08em; text-transform: uppercase; }
  article p { margin: 0; color: ${uxPalette.muted}; font-size: .84rem; }
  @media (max-width: 860px) { .grid { grid-template-columns: minmax(0, 1fr); } }
`;

const Services = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  article { padding: clamp(1.5rem, 3vw, 2.5rem); border: 1px solid ${uxPalette.line}; border-radius: 14px; background: white; display: flex; flex-direction: column; }
  article:nth-child(2) { background: ${uxPalette.paleBlue}; border-color: ${uxPalette.paleBlue}; }
  .number { display: block; color: ${uxPalette.blue}; font-size: .75rem; margin-bottom: 2rem; }
  p { color: ${uxPalette.muted}; font-size: .85rem; margin: 0 0 1.5rem; }
  small { margin-top: auto; padding-top: 1rem; border-top: 1px solid ${uxPalette.line}; font-size: .75rem; }
  @media (max-width: 800px) { grid-template-columns: minmax(0, 1fr); }
`;

const Process = styled(Section)`
  background: ${uxPalette.paleBlue};
  ol { padding: 0; margin: 3rem 0 0; list-style: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2rem; }
  li { border-top: 1px solid #aebfdb; padding-top: 1.5rem; }
  li span { display: block; color: ${uxPalette.blue}; margin-bottom: 1rem; font-size: .75rem; }
  li p { color: ${uxPalette.muted}; font-size: .85rem; }
  @media (max-width: 800px) { ol { grid-template-columns: minmax(0, 1fr); } }
`;

const FAQ = styled(Section)`
  .faq-grid { display: grid; grid-template-columns: .8fr 1.2fr; gap: 3rem; }
  details { border-bottom: 1px solid ${uxPalette.line}; }
  details:first-child { border-top: 1px solid ${uxPalette.line}; }
  summary { padding: 1.25rem 0; cursor: pointer; font-size: .9rem; }
  details p { font-size: .85rem; color: ${uxPalette.muted}; margin: 0 0 1.5rem; }
  .email { display: inline-flex; align-items: center; min-height: 48px; color: ${uxPalette.blue}; font-size: .85rem; margin-top: 1.5rem; }
  @media (max-width: 800px) { .faq-grid { grid-template-columns: minmax(0, 1fr); gap: 2rem; } }
`;

export function UXIntro({ onPreview }: { onPreview: (project: UXUIProject) => void }) {
  const { locale } = useTranslation();
  const text = copy[locale];
  const project = uxuiProjects.find(item => item.id === 'Alfred')!;
  return (
    <>
      <DesignNav />
      <Hero>
        <Inner>
          <div className="hero-grid">
            <div>
              <Label>{text.eyebrow}</Label>
              <h1>{text.title}<span>{text.emphasis}</span></h1>
              <p className="intro">{text.intro}</p>
              <Actions>
                <a href="#selected-work">{text.work}<span aria-hidden="true">↘</span></a>
                <a href="#ux-contact">{text.talk}</a>
              </Actions>
            </div>
            <CaseCard type="button" onClick={() => onPreview(project)} aria-label={`${text.preview}: Alfred`}>
              <span className="topline"><span>{text.featured}</span><span aria-hidden="true">↗</span></span>
              <span>{text.featuredText}</span>
              <span className="meta">
                {text.featuredTags.map(tag => <span key={tag}>{tag}</span>)}
              </span>
              <span className="caption"><span>{text.featuredText}</span><strong>{text.preview}</strong></span>
            </CaseCard>
          </div>
          <ul className="approach">{text.approach.map((item, index) => <li key={item}><span aria-hidden="true">0{index + 1}</span>{item}</li>)}</ul>
        </Inner>
      </Hero>
    </>
  );
}

export function UXTrajectory() {
  const { locale } = useTranslation();
  const text = copy[locale];
  return (
    <Trajectory id="ux-trajectory" aria-labelledby="ux-trajectory-heading">
      <Inner>
        <Label>{text.trajectoryLabel}</Label>
        <h2 id="ux-trajectory-heading">{text.trajectoryTitle}</h2>
        <p className="intro">{text.trajectoryIntro}</p>
        <div className="grid">
          {text.trajectoryCards.map(card => (
            <article key={card.title}>
              <h3>{card.title}</h3>
              <div className="sub">{card.subtitle}</div>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </Inner>
    </Trajectory>
  );
}

export function UXServiceSections() {
  const { locale } = useTranslation();
  const text = copy[locale];
  const guide = serviceGuides.ux[locale];
  return (
    <>
      <Section id="ux-services" aria-labelledby="ux-services-heading">
        <Inner id="service-guide-ux">
          <Label>{text.servicesLabel}</Label>
          <h2 id="ux-services-heading">{text.servicesTitle}</h2>
          <p className="intro">{text.servicesIntro}</p>
          <Services>{text.services.map((service, index) => (
            <article key={service.title}><span className="number" aria-hidden="true">0{index + 1} /</span><h3>{service.title}</h3><p>{service.text}</p><small>{service.output}</small></article>
          ))}</Services>
          <p className="scope">{designCopy[locale].scopeNote}</p>
        </Inner>
      </Section>
      <Process aria-labelledby="ux-process-heading">
        <Inner>
          <Label>{text.processLabel}</Label>
          <h2 id="ux-process-heading">{text.processTitle}</h2>
          <ol>{text.steps.map((step, index) => <li key={step.title}><span aria-hidden="true">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
        </Inner>
      </Process>
      <FAQ aria-labelledby="ux-faq-heading">
        <Inner>
          <div className="faq-grid">
            <div><Label>{text.faqLabel}</Label><h2 id="ux-faq-heading">{text.faqTitle}</h2></div>
            <div>
              {[...guide.questions, ...text.extraQuestions].map(question => <details key={question.title}><summary>{question.title}</summary><p>{question.text}</p></details>)}
              <a className="email" href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(guide.subject)}&body=${encodeURIComponent(guide.prompts.join('\n\n'))}`}>{text.email}</a>
              <p className="scope">{designCopy[locale].emailNote}</p>
            </div>
          </div>
        </Inner>
      </FAQ>
    </>
  );
}

export function UXContactBrief() {
  const { locale } = useTranslation();
  return (
    <div style={{ marginTop: '2rem', fontSize: '.85rem' }}>
      <p>{designCopy[locale].prepare}</p>
      <ul style={{ paddingLeft: '1.25rem' }}>{designServices.find(service => service.id === 'ux')!.prompts[locale].map(prompt => <li key={prompt}>{prompt}</li>)}</ul>
      <Link href="/creative-services/">{designCopy[locale].allServices} ↗</Link>
    </div>
  );
}
