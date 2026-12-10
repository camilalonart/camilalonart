'use client';

import React, { useState, useEffect, useCallback } from 'react';
import styled, { keyframes, css } from 'styled-components';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import SecureImage from '@/components/SecureImage';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { uxuiProjects, UXUIProject } from '@/data/uxuiProjects';
import { useDialog } from '@/hooks/useDialog';
import { useLocalizedForm } from '@/hooks/useLocalizedForm';
import FormValidationSummary from '@/components/FormValidationSummary';
import { UXPage, UXIntro, UXTrajectory, UXServiceSections, UXContactBrief, uxPalette } from '@/components/design/UXStudio';
import { DesignProjectCards } from '@/components/design/DesignProjects';
import { designCopy } from '@/data/designServices';
import { designProjects, designGalleryPath } from '@/data/designProjects';
import { photoSortMetadata, SortableGallery } from '@/components/GallerySorting';

const FORMSPREE_ID = 'xnjwdddj';

// ── Palette ───────────────────────────────────────────────────────────────────
const C = {
  dark:        uxPalette.ink,
  light:       uxPalette.paper,
  white:       '#FFFFFF',
  text:        uxPalette.ink,
  textLight:   '#FAFAFA',
  muted:       uxPalette.muted,
  mutedDark:   '#BDCDE2',
  accent:      '#B9CEF9',
  border:      'rgba(0,0,0,0.1)',
  borderDark:  'rgba(255,255,255,0.1)',
};

// ── Keyframes ─────────────────────────────────────────────────────────────────
const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const Dot = styled.span`
  display: inline-block;
  width: 8px; height: 8px;
  border-radius: 50%;
  background: ${C.accent};
`;

// ── PROJECTS ──────────────────────────────────────────────────────────────────
const WorkSection = styled.section`
  background: ${C.light};
  padding: clamp(3rem, 6vw, 5rem) max(1.25rem, calc((100% - 1280px) / 2));
`;

const WorkHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding-bottom: 1.5rem;
`;

const WorkTitle = styled.h2`
  font-family: var(--font-montserrat);
  font-size: clamp(2rem,4vw,3.5rem);
  font-weight: 500;
  color: ${C.text};
  letter-spacing: -0.05em;
  line-height: 1.15;
  margin: 0;
`;

const WorkCount = styled.span`
  font-family: var(--font-montserrat);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${C.muted};
`;

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.5rem, 4vw, 3rem);
  margin-top: 1.5rem;
  @media (max-width: 700px) { grid-template-columns: minmax(0, 1fr); }
`;

const ProjectRow = styled.button`
  all: unset;
  display: flex;
  flex-direction: column;
  min-width: 0;
  width: 100%;
  cursor: pointer;
  background: transparent;
  box-sizing: border-box;
  &:is(:hover, :focus-visible) .prow-name { color: ${uxPalette.blue}; }
  &:is(:hover, :focus-visible) .prow-arrow { text-decoration: underline; text-underline-offset: 5px; }
  &:focus-visible { outline: 3px solid ${uxPalette.blue}; outline-offset: 6px; border-radius: 12px; }
`;

const PRowInfo = styled.span`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: .75rem;
  padding: 1.5rem 0;
  width: 100%;
  border-bottom: 1px solid ${uxPalette.line};
  .description { color: ${C.muted}; font-size: .85rem; line-height: 1.8; max-width: 58ch; }
`;

const PRowName = styled.span.attrs({ className: 'prow-name' })`
  font-family: var(--font-montserrat);
  font-size: clamp(1.6rem,3vw,2.5rem);
  font-weight: 500;
  color: ${C.text};
  letter-spacing: -0.02em;
  line-height: 1.2;
  transition: color 0.3s ease;
`;

const PRowTags = styled.span.attrs({ className: 'prow-tags' })`
  font-family: var(--font-montserrat);
  font-size: 0.75rem;
  font-weight: 400;
  color: ${C.muted};
  letter-spacing: 0.04em;
  transition: color 0.3s ease;
`;

const PRowThumb = styled.span.attrs({ className: 'prow-thumb' })`
  display: block;
  position: relative;
  width: 100%;
  aspect-ratio: 4/3;
  border-radius: 12px;
  background: ${uxPalette.paleBlue};
  overflow: hidden;
  flex-shrink: 0;
`;

const PRowArrow = styled.span.attrs({ className: 'prow-arrow' })`
  font-size: .8rem;
  color: ${uxPalette.blue};
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: auto;
`;

// ── CONTACT ───────────────────────────────────────────────────────────────────
const ContactSection = styled.section`
  background: ${C.white};
  padding: clamp(4rem,8vw,7rem) clamp(1.25rem,3.5vw,2.5rem);
`;

const ContactInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(3rem,6vw,7rem);
  align-items: start;

  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const ContactLeft = styled.div``;

const ContactTag = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const ContactHeading = styled.h2`
  font-family: var(--font-montserrat);
  font-size: clamp(2.2rem,5vw,3.8rem);
  font-weight: 500;
  color: ${C.text};
  letter-spacing: -0.03em;
  line-height: 1.15;
  margin: 0 0 1.25rem;
`;

const ContactSub = styled.p`
  font-family: var(--font-montserrat);
  font-size: 0.85rem;
  font-weight: 300;
  color: ${C.muted};
  line-height: 1.8;
  margin: 0;
  max-width: 320px;
`;

const ContactRight = styled.div`
  padding-top: 0.5rem;
  min-width: 0;

  input[aria-invalid="true"], textarea[aria-invalid="true"] {
    border-color: #B91C1C;
  }
`;

const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1.5rem;
`;

const FieldLabel = styled.label`
  font-family: var(--font-montserrat);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: ${C.muted};
`;

const underlineBase = css`
  background: transparent;
  border: none;
  border-bottom: 1.5px solid ${C.muted};
  border-radius: 0;
  padding: 0.55rem 0;
  color: ${C.text};
  font-family: var(--font-montserrat);
  font-size: 0.95rem;
  font-weight: 300;
  width: 100%;
  min-width: 0;
  min-height: 44px;
  outline: none;
  transition: border-color 0.2s ease;

  &::placeholder { color: ${C.muted}; opacity: 1; }
  &:focus { border-bottom-color: ${C.text}; }
  &:focus-visible { outline: 2px solid ${C.text}; outline-offset: 3px; }
  @media (max-width: 600px) { font-size: 16px; }
`;

const FieldInput    = styled.input`${underlineBase}`;
const FieldTextarea = styled.textarea`${underlineBase} min-height:110px; resize:vertical;`;

const SendButton = styled.button`
  font-family: var(--font-montserrat);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${C.white};
  background: ${uxPalette.blue};
  border-radius: 6px;
  border: none;
  padding: 0.9rem 2rem;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: opacity 0.2s ease, transform 0.2s ease;

  &:hover:not(:disabled) { opacity: 0.82; transform: translateY(-1px); }
  &:disabled { opacity: 0.35; cursor: not-allowed; }
`;

const FormMsg = styled.div<{ $type: 'success' | 'error' }>`
  margin-bottom: 1.25rem;
  padding: 0.75rem 0 0.75rem 0.85rem;
  border-left: 2px solid ${p => p.$type === 'success' ? '#22c55e' : '#ef4444'};
  color: ${p => p.$type === 'success' ? '#167A3D' : '#B91C1C'};
  font-family: var(--font-montserrat);
  font-size: 0.8rem;
  font-weight: 300;
`;

// ── FOOTER ────────────────────────────────────────────────────────────────────
const PageFooter = styled.footer`
  background: ${C.dark};
  border-top: 1px solid ${C.borderDark};
  padding: 1.5rem clamp(1.25rem,3.5vw,2.5rem);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  @media (max-width: 480px) { flex-direction: column; align-items: flex-start; }
`;

const FooterNote = styled.span`
  font-family: var(--font-montserrat);
  font-size: 0.62rem;
  font-weight: 400;
  letter-spacing: 0.08em;
  color: ${C.mutedDark};
`;

const FooterLink = styled.a`
  font-family: var(--font-montserrat);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${C.mutedDark};
  transition: color 0.2s;
  &:hover { color: ${C.accent}; }
`;

// ── DETAIL OVERLAY ────────────────────────────────────────────────────────────
const DetailOverlay = styled.div<{ $visible: boolean }>`
  position: fixed;
  inset: 0;
  background: ${C.dark};
  z-index: 1100;
  overflow-y: auto;
  display: ${p => (p.$visible ? 'block' : 'none')};
  animation: ${fadeIn} 0.25s ease;
  @media (prefers-reduced-motion: reduce) { animation: none; }
  :where(a, button):focus-visible { outline-color: ${C.accent}; }
`;

const DetailTopBar = styled.div`
  position: sticky;
  top: 0; z-index: 10;
  background: rgba(24,43,70,0.96);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid ${C.borderDark};
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 clamp(1.25rem,3.5vw,2.5rem);
  gap: 1rem;
`;

const BackBtn = styled.button`
  min-height: 44px;
  min-width: 44px;
  font-family: var(--font-montserrat);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${C.mutedDark};
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0;
  flex-shrink: 0;
  transition: color 0.2s ease;

  &:hover { color: ${C.accent}; }
`;

const DetailBarTitle = styled.span`
  font-family: var(--font-cormorant);
  font-size: 1.1rem;
  font-weight: 400;
  color: rgba(250,250,250,0.65);
  flex: 1;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const DetailHeader = styled.div`
  padding: clamp(3rem,6vw,5rem) clamp(1.25rem,3.5vw,2.5rem) clamp(2rem,4vw,3rem);
  max-width: 900px;
  border-bottom: 1px solid ${C.borderDark};
`;

const DetailTitle = styled.h2`
  font-family: var(--font-montserrat);
  font-size: clamp(2.8rem,7vw,6rem);
  font-weight: 700;
  color: ${C.textLight};
  letter-spacing: -0.03em;
  line-height: 0.92;
  margin: 0 0 1.25rem;
`;

const DetailDesc = styled.p`
  font-family: var(--font-montserrat);
  font-size: 0.88rem;
  color: ${C.mutedDark};
  font-weight: 300;
  line-height: 1.8;
  margin: 0;
  max-width: 540px;
`;

const FullWidthWrap = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #111;
`;

const ImageGap = styled.div`height: 3px; background: ${C.dark};`;

const DetailFootBar = styled.div`
  padding: clamp(2rem,4vw,3rem) clamp(1.25rem,3.5vw,2.5rem);
  border-top: 1px solid ${C.borderDark};
`;

const ProjectCollection = styled.section`
  padding: clamp(3rem, 6vw, 6rem) max(1.25rem, calc((100% - 1280px) / 2));
  background: ${C.dark};
  color: ${C.textLight};
  font-family: var(--font-montserrat), sans-serif;
  h2, h3 { color: inherit; text-transform: none; }
  h2 { font-size: clamp(2rem, 4vw, 3.5rem); letter-spacing: -.04em; }
  a { color: inherit; }
  > a { display: inline-flex; align-items: center; min-height: 48px; margin-top: 2rem; color: ${C.accent}; }
  a:focus-visible { outline: 2px solid ${C.accent}; outline-offset: 5px; }
`;

// ── COMPONENT ─────────────────────────────────────────────────────────────────
export default function UXUIDesignPage() {
  const { t, locale } = useTranslation();
  const [selectedProject, setSelectedProject] = useState<UXUIProject | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error'; key: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { formRef, validate, onInput, onInvalid, onReset, resetValidation, summaryProps } = useLocalizedForm();

  const openProject = useCallback((p: UXUIProject) => setSelectedProject(p), []);
  const closeProject = useCallback(() => setSelectedProject(null), []);
  const detailRef = useDialog(!!selectedProject, closeProject);

  useEffect(() => {
    if (selectedProject && detailRef.current) detailRef.current.scrollTop = 0;
  }, [selectedProject, detailRef]);

  const getDesc = (p: UXUIProject) => locale === 'es' ? p.descriptionEs : p.descriptionEn;

  const getImages = (p: UXUIProject) =>
    Array.from({ length: p.imageCount }, (_, i) => ({
      src: `/images/uxuidesign/${p.id}/img${i + 1}.webp`,
      alt: `${p.id}: ${t('creativeContent.uxui.projectImage')} ${i + 1}`,
    }));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !validate()) return;
    setIsSubmitting(true);
    setFormStatus(null);
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormStatus({ type: 'success', key: 'forms.success' });
        resetValidation();
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus({ type: 'error', key: 'forms.error' });
      }
    } catch {
      setFormStatus({ type: 'error', key: 'forms.failed' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const projectTags = (p: UXUIProject) => {
    if (p.id === 'Cleverlynk') return t('creativeContent.uxui.cleverlynkTags');
    if (p.id === 'Alfred') return t('creativeContent.uxui.alfredTags');
    return t('creativeContent.uxui.defaultTags');
  };
  const emailBody = [
    `${t('creativeContent.uxui.emailName')}: ${formData.name}`,
    `${t('creativeContent.uxui.emailEmail')}: ${formData.email}`,
    `${t('creativeContent.uxui.emailMessage')}: ${formData.message}`,
  ].join('\n');

  return (
    <UXPage>
      <UXIntro onPreview={openProject} />

      {/* ── PROJECTS ────────────────────────────────────────── */}
      <WorkSection id="selected-work" aria-labelledby="ux-work-heading">
        <WorkHeader>
          <WorkTitle id="ux-work-heading">{t('creativeContent.uxui.workTitle')}</WorkTitle>
          <WorkCount>
            {uxuiProjects.length.toString().padStart(2, '0')} {t('uxui.projectsTitle')}
          </WorkCount>
        </WorkHeader>

        <SortableGallery items={uxuiProjects} getMetadata={project => ({ title: project.id })}>
          {projects => <ProjectGrid>{projects.map(project => (
          <ProjectRow
            key={project.id}
            type="button"
            onClick={() => openProject(project)}
            aria-label={`${t('uxui.viewProject')}: ${project.id}`}
          >
            <PRowThumb>
              <SecureImage
                src={`/images/uxuidesign/${project.id}/thumbnail.webp`}
                alt={`${project.id}: ${t('creativeContent.uxui.projectPreview')}`}
                fill
                objectFit="contain"
                showWatermark={false}
                sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1320px) 46vw, 615px"
              />
            </PRowThumb>
            <PRowInfo>
              <PRowTags>{projectTags(project)}</PRowTags>
              <PRowName>{project.id}</PRowName>
              <span className="description">{getDesc(project)}</span>
              <PRowArrow>{designCopy[locale].viewProject} <span aria-hidden="true">&nbsp;↗</span></PRowArrow>
            </PRowInfo>
          </ProjectRow>
        ))}</ProjectGrid>}</SortableGallery>
      </WorkSection>

      <UXTrajectory />

      <ProjectCollection id="design-projects" aria-labelledby="ux-collection-heading">
        <h2 id="ux-collection-heading">{designCopy[locale].projectCollection}</h2>
        <p>{designCopy[locale].projectIntro}</p>
        {designProjects.some(project => project.category === 'ux' && !uxuiProjects.some(existing => existing.id.toLowerCase() === project.slug)) && (
          <DesignProjectCards category="ux" limit={4} excludeSlugs={uxuiProjects.map(project => project.id.toLowerCase())} />
        )}
        <Link href={designGalleryPath('ux')}>{designCopy[locale].browseProjects} ↗</Link>
      </ProjectCollection>

      <UXServiceSections />

      {/* ── CONTACT ─────────────────────────────────────────── */}
      <ContactSection id="ux-contact" aria-labelledby="ux-contact-heading">
        <ContactInner>
          <ContactLeft>
            <ContactTag>
              <Dot style={{ background: uxPalette.blue }} />
              <span style={{
                fontFamily: 'var(--font-montserrat)',
                fontSize: '0.62rem',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: C.muted,
              }}>
                {t('creativeContent.uxui.contact')}
              </span>
            </ContactTag>
            <ContactHeading id="ux-contact-heading">
              {t('uxui.contactTitle')}
            </ContactHeading>
            <ContactSub>{t('uxui.contactSubtitle')}</ContactSub>
            <UXContactBrief />
          </ContactLeft>

          <ContactRight>
            <LanguageSwitcher />
            {formStatus && (
              <FormMsg role={formStatus.type === 'error' ? 'alert' : 'status'} $type={formStatus.type}>{t(formStatus.key)}</FormMsg>
            )}
            {formStatus?.type === 'error' && (
              <p>
                {t('creativeContent.uxui.deliveryUnconfirmed')}{' '}
                <a href={`mailto:bycamilalonart@gmail.com?subject=${encodeURIComponent(t('creativeContent.uxui.inquirySubject'))}&body=${encodeURIComponent(emailBody)}`}>bycamilalonart@gmail.com</a>
              </p>
            )}
            <form ref={formRef} noValidate onSubmit={handleSubmit} onInput={onInput} onInvalid={onInvalid} onReset={onReset} aria-busy={isSubmitting}>
              <FormValidationSummary {...summaryProps} />
              <FormField>
                <FieldLabel htmlFor="ux-name">{t('forms.fullName')}</FieldLabel>
                <FieldInput
                  id="ux-name" name="name" type="text" autoComplete="name"
                  value={formData.name} onChange={handleChange}
                  required disabled={isSubmitting}
                  placeholder={t('creativeContent.uxui.namePlaceholder')}
                />
              </FormField>
              <FormField>
                <FieldLabel htmlFor="ux-email">{t('forms.email')}</FieldLabel>
                <FieldInput
                  id="ux-email" name="email" type="email" autoComplete="email"
                  value={formData.email} onChange={handleChange}
                  required disabled={isSubmitting}
                  placeholder={t('creativeContent.uxui.emailPlaceholder')}
                />
              </FormField>
              <FormField>
                <FieldLabel htmlFor="ux-msg">{t('forms.message')}</FieldLabel>
                <FieldTextarea
                  id="ux-msg" name="message"
                  value={formData.message} onChange={handleChange}
                  required disabled={isSubmitting}
                  placeholder={t('forms.message')}
                />
              </FormField>
              <SendButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? t('forms.submitting') : t('forms.submit')}
              </SendButton>
            </form>
          </ContactRight>
        </ContactInner>
      </ContactSection>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <PageFooter>
        <FooterNote>© {new Date().getFullYear()} Camila Londoño</FooterNote>
        <FooterLink href="https://instagram.com/camilalonart" target="_blank" rel="noopener noreferrer">
          @camilalonart
        </FooterLink>
      </PageFooter>

      {/* ── DETAIL OVERLAY ──────────────────────────────────── */}
      <DetailOverlay
        $visible={!!selectedProject}
        ref={detailRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ux-project-title"
        tabIndex={-1}
      >
        {selectedProject && (
          <>
            <DetailTopBar>
              <BackBtn onClick={closeProject} aria-label={t('uxui.back')}>
                ← {t('uxui.back')}
              </BackBtn>
              <DetailBarTitle>{selectedProject.id}</DetailBarTitle>
              <LanguageSwitcher isDark />
            </DetailTopBar>

            <DetailHeader>
              <DetailTitle id="ux-project-title">{selectedProject.id}</DetailTitle>
              {getDesc(selectedProject) && (
                <DetailDesc>{getDesc(selectedProject)}</DetailDesc>
              )}
              <Link style={{ color: C.accent, display: 'inline-flex', alignItems: 'center', minHeight: 48, marginTop: '1rem' }}
                href={`/creative-services/ux-ui-design/projects/${selectedProject.id.toLowerCase()}/`}>
                {designCopy[locale].permanentProject} ↗
              </Link>
            </DetailHeader>

            <SortableGallery key={selectedProject.id} items={getImages(selectedProject)} dark
              getMetadata={image => photoSortMetadata(image.src)}>
              {images => images.map((img, idx) => (
              <React.Fragment key={img.src}>
                {idx > 0 && <ImageGap />}
                <FullWidthWrap>
                  <SecureImage
                    src={img.src}
                    alt={img.alt}
                    fill
                    objectFit="contain"
                    showWatermark={false}
                    sizes="100vw"
                    quality={90}
                  />
                </FullWidthWrap>
              </React.Fragment>
            ))}</SortableGallery>

            <DetailFootBar>
              <BackBtn onClick={closeProject}>
                ← {t('uxui.back')}
              </BackBtn>
            </DetailFootBar>
          </>
        )}
      </DetailOverlay>
    </UXPage>
  );
}
