'use client';

import React, { useState } from 'react';
import styled, { css } from 'styled-components';
import { theme } from "@/styles/theme";
import SecureImage from "@/components/SecureImage";
import Link from '@/i18n/LocalizedLink';
import PhotographyContactFooter from '@/components/photography/PhotographyContactFooter';
import PhotographyNav from "@/components/PhotographyNav";
import { useTranslation } from '@/i18n/TranslationContext';
import { useDialog } from '@/hooks/useDialog';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useLocalizedForm } from '@/hooks/useLocalizedForm';
import FormValidationSummary from '@/components/FormValidationSummary';
import ServiceGuide from '@/components/ServiceGuide';
import PhotographyTerms from '@/components/PhotographyTerms';
import { formatInquiryDate } from '@/lib/inquiryEmail';

const PageContainer = styled.div`
  position: relative;
  width: 100%;
  background: #f6f6f3;
  color: #202020;
  font: 400 1rem/1.7 var(--font-montserrat), sans-serif;
  letter-spacing: normal;

  h1, h2, h3 { font-family: var(--font-montserrat), sans-serif; text-transform: none; letter-spacing: -0.04em; }
  p { font-weight: 400; }
  a { color: inherit; }
  a:focus-visible, button:focus-visible, summary:focus-visible { outline: 2px solid currentColor; outline-offset: 5px; }
  [id] { scroll-margin-top: 2rem; }
  nav[data-home-navigation] { color: #202020; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
  }
`;

const Inner = styled.div`
  width: min(1280px, calc(100% - 2.5rem));
  margin-inline: auto;
`;

const Eyebrow = styled.p`
  font-size: 0.68rem;
  line-height: 1.7;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  margin: 0 0 1.5rem;
`;

const Hero = styled.section`
  width: min(1280px, calc(100% - 2.5rem));
  margin-inline: auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;
  padding-block: 2rem clamp(3rem, 6vw, 5rem);

  @media (max-width: 800px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 2.5rem;
  }
`;

const HeroContent = styled.div`
  min-width: 0;

  h1 {
    margin: 0;
    font-size: clamp(2.8rem, 5.8vw, 5.6rem);
    font-weight: 500;
    line-height: 1.04;
    letter-spacing: -0.065em;
    span { display: block; color: #71716c; }
  }

  > p:not(:first-child) {
    font-size: 0.95rem;
    line-height: 1.8;
    max-width: 42ch;
    margin: 1.75rem 0;
    color: #5d5d58;
  }
`;

const control = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  min-height: 48px;
  padding: 0.85rem 1.4rem;
  border: 1px solid #202020;
  border-radius: 0;
  background: #202020;
  color: #fff;
  font: 500 0.8rem/1.5 var(--font-montserrat), sans-serif;
  letter-spacing: normal;
  text-transform: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
  &:hover:not(:disabled) { background: #41413d; }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;

const HeroButton = styled.button`
  ${control}
`;

const TextLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 1.2rem;
  min-height: 48px;
  font-size: 0.8rem;
  text-decoration: underline;
  text-underline-offset: 6px;
  &:hover { color: #62625c; }
`;

const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
`;

const SessionFacts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  padding: 1.25rem 0 0;
  margin: 2.5rem 0 0;
  gap: 0.75rem 1.5rem;
  border-top: 1px solid #cececa;
  font-size: 0.7rem;
  color: #5d5d58;
`;

const ModalOverlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: ${theme.spacing.md};
  overflow-y: auto;
`;

const ModalContent = styled.div`
  position: relative;
  max-width: 700px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideUp 0.3s ease;
  
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(0, 0, 0, 0.1);
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #202020;
  min-width: 44px;
  min-height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 10;
  
  &:hover {
    background: rgba(0, 0, 0, 0.2);
    transform: rotate(90deg);
  }
`;

const HeroImageContainer = styled.div`
  position: relative;
  min-width: 0;
  padding: 0 0 2.5rem 2.5rem;
  .main-portrait { position: relative; aspect-ratio: 4 / 5; background: #d4d4cf; }
  .inset-portrait {
    position: absolute;
    width: 35%;
    aspect-ratio: 4 / 5;
    bottom: 0;
    left: 0;
    border: 8px solid #f6f6f3;
    background: #deded8;
  }
  @media (max-width: 800px) {
    max-width: 600px;
    width: 100%;
    justify-self: center;
    padding-left: 1.25rem;
  }
`;

const Section = styled.section<{ $bgColor?: string }>`
  padding-block: clamp(3rem, 7vw, 6rem);
  background: ${props => props.$bgColor || 'transparent'};
  position: relative;
`;

const SectionTitle = styled.h2`
  font-size: clamp(2rem, 4vw, 3.5rem);
  line-height: 1.12;
  margin: 0;
  font-weight: 500;
  max-width: 20ch;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem 3rem;
  margin-bottom: 3rem;
  > p { max-width: 42ch; color: #62625c; font-size: 0.9rem; }
  @media (max-width: 800px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(0.75rem, 2vw, 1.5rem);
  @media (max-width: 650px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`;

const PortfolioItem = styled(Link)`
  position: relative;
  display: block;
  aspect-ratio: 4 / 5;
  min-width: 0;
  overflow: hidden;
  background: #e1e1dc;
  img { transition: transform 0.45s ease; }
  &:hover .overlay, &:focus-visible .overlay { opacity: 1; }
  @media (prefers-reduced-motion: no-preference) {
    &:hover img { transform: scale(1.025); }
  }
`;

const PortfolioOverlay = styled.div.attrs({ className: 'overlay' })`
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.65), transparent 55%);
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  opacity: 0;
  transition: opacity 0.4s ease;
  padding: 1rem;
  color: #fff;
  font-size: 0.75rem;
  @media (hover: none) { opacity: 1; }
`;

const ServicesSection = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;

  @media (max-width: 700px) { grid-template-columns: minmax(0, 1fr); }
`;

const ServiceCard = styled.article`
  background: #f6f6f3;
  min-width: 0;
  border: 1px solid #d5d5cf;
  display: flex;
  flex-direction: column;
`;

const ServiceImage = styled.div`
  position: relative;
  aspect-ratio: 16 / 10;
  background: #deded8;
`;

const ServiceBody = styled.div`
  padding: clamp(1.5rem, 4vw, 3rem);
  display: flex;
  flex-direction: column;
  flex: 1;
  > p { margin: 1rem 0; color: #62625c; font-size: 0.9rem; }
`;

const ServiceTop = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
`;

const ServiceCardTitle = styled.h3`
  font-size: clamp(1.35rem, 2.5vw, 1.8rem);
  margin: 0;
  font-weight: 500;
`;

const ServiceCardPrice = styled.div`
  font-size: 2rem;
  letter-spacing: -0.06em;
  font-weight: 500;
`;

const ServiceCardFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 2rem;
  flex: 1;
  li {
    padding: 0.75rem 0;
    border-bottom: 1px solid #d5d5cf;
    font-size: 0.85rem;
  }
`;

const BookNowButton = styled.button`
  ${control}
  width: 100%;
`;

const FAQSection = styled.div`
  min-width: 0;
  border-top: 1px solid #cececa;
`;

const FAQItem = styled.details`
  border-bottom: 1px solid #cececa;
  summary {
    cursor: pointer;
    padding: 1.5rem 0;
    font-size: 0.9rem;
    font-weight: 500;
  }
  p { color: #62625c; font-size: 0.85rem; margin: 0 0 1.5rem; }
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(2rem, 6vw, 5rem);
  align-items: start;
  @media (max-width: 900px) { grid-template-columns: minmax(0, 1fr); }
`;

const ContactIntro = styled.div`
  > p { color: #62625c; font-size: 0.9rem; margin-block: 1.5rem; }
  .contact-portrait { position: relative; aspect-ratio: 4 / 5; max-width: 380px; margin-top: 2.5rem; }
  @media (max-width: 900px) {
    .contact-portrait { display: none; }
  }
`;

// Headshots Inquiry Form Styles
const FormContainer = styled.div`
  min-width: 0;
  width: 100%;
  padding: clamp(1.25rem, 3vw, 2.5rem);
  background: #fff;
  border: 1px solid #cececa;
  color: #202020;
  > p { font-size: 0.8rem; overflow-wrap: anywhere; margin-bottom: 1.5rem; }
  > p a { text-decoration: underline; }

  :is(input, select, textarea) {
    width: 100%;
    min-width: 0;
    border-color: #8b8b85;
    color: #202020;
  }

  input[type="radio"] { width: 18px; flex-shrink: 0; }

  input::placeholder, textarea::placeholder {
    color: #666;
    opacity: 1;
  }

  :is(input, select, textarea):focus-visible {
    outline: 2px solid #202020;
    outline-offset: 3px;
  }

  :is(input, select, textarea)[aria-invalid="true"] {
    border-color: #A52B20;
  }
`;

const FormHeader = styled.div`
  text-align: left;
  margin-bottom: ${theme.spacing.xl};
  
  h3 {
    font-size: clamp(1.25rem, 2vw, 1.6rem);
    font-weight: 500;
    line-height: 1.3;
    color: #202020;
    margin-bottom: ${theme.spacing.sm};
    font-family: var(--font-montserrat), sans-serif;
  }
  
  p {
    color: #666;
    font-size: 0.85rem;
    line-height: 1.6;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};

  > fieldset {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.lg};
  }
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing.md};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

const Label = styled.label`
  font-weight: 500;
  color: #202020;
  font-size: 0.8rem;
  
  span {
    color: #202020;
  }
`;

const field = css`
  padding: 0.85rem;
  min-height: 48px;
  border: 1px solid #8b8b85;
  border-radius: 0;
  font-size: 1rem;
  font-family: inherit;
  background: white;
`;

const Input = styled.input`
  ${field}
`;

const Select = styled.select`
  ${field}
  padding-right: 2rem;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23666' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10l-5 5z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 15px center;
`;

const TextArea = styled.textarea`
  ${field}
  min-height: 120px;
  resize: vertical;
`;

const SubmitButton = styled.button<{ $isSubmitting?: boolean }>`
  ${control}
`;

const StatusMessage = styled.div<{ $type: 'success' | 'error' }>`
  padding: ${theme.spacing.md};
  margin-bottom: 1rem;
  text-align: left;
  font-weight: 500;
  background: ${({ $type }) => $type === 'success' 
    ? '#edf6ee'
    : '#fff0ee'};
  color: ${({ $type }) => $type === 'success' ? '#196B3A' : '#A52B20'};
  border: 1px solid ${({ $type }) => $type === 'success' ? 'rgba(46, 204, 113, 0.3)' : 'rgba(231, 76, 60, 0.3)'};
`;

const PackageOption = styled.label<{ $selected: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid ${props => props.$selected ? '#202020' : '#b8b8b2'};
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${props => props.$selected ? '#eeeeea' : 'white'};
  
  &:hover {
    border-color: #202020;
  }
  
  input {
    accent-color: #202020;
    width: 18px;
    height: 18px;
  }
  
  span {
    font-weight: 500;
    font-size: 0.8rem;
    min-width: 0;
    color: #202020;
  }
  
  small {
    color: #202020;
    font-weight: 600;
    margin-left: auto;
  }
`;

const PackageSelector = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

const ContactFooter = styled(PhotographyContactFooter)`
  border-color: #cececa;
  ul { margin: 0; padding: 0; }
  a { color: #62625c; }
  a:hover { color: #202020; }
`;

const FooterLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  padding-block: 2rem;
`;

export default function HeadshotsPage() {
  const { t, locale } = useTranslation();
  const h = (key: string) => t(`photographyContent.headshots.${key}`);
  const c = (key: string) => t(`photographyContent.common.${key}`);
  const inlineForm = useLocalizedForm();
  const modalForm = useLocalizedForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dialogRef = useDialog(isModalOpen, () => setIsModalOpen(false));
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_HEADSHOTS_ID;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    package: 'plain',
    preferredDate: '',
    preferredTime: '',
    purpose: '',
    message: '',
  });
  const [status, setStatus] = useState<{ type: 'success' | 'error'; messageKey: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const scrollToContact = (selectedPackage: 'plain' | 'creative') => {
    setFormData(previous => ({ ...previous, package: selectedPackage }));
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start',
      });
      document.getElementById('headshot-name')?.focus({ preventScroll: true });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent, validate: () => boolean) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;
    if (!formspreeId) {
      setStatus({ type: 'error', messageKey: 'unavailable' });
      return;
    }
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...formData, service: 'headshots' }),
      });
      if (!response.ok) throw new Error('Submission not accepted');
      
      setStatus({
        type: 'success',
        messageKey: 'success',
      });
      inlineForm.resetValidation();
      modalForm.resetValidation();
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        package: 'plain',
        preferredDate: '',
        preferredTime: '',
        purpose: '',
        message: '',
      });
      
    } catch (error) {
      setStatus({
        type: 'error',
        messageKey: 'failed',
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  const emailLabels: Record<keyof typeof formData, string> = {
    name: h('name'), email: h('email'), phone: c('phone'), company: h('company'),
    package: h('selectPackage'), preferredDate: c('date'), preferredTime: h('time'),
    purpose: h('purpose'), message: h('details'),
  };
  const emailBody = Object.entries(formData).map(([field, value]) => {
    let displayValue = value;
    if (value && ['package', 'preferredTime', 'purpose'].includes(field)) {
      displayValue = value === 'other' ? c('other') : h(value);
    }
    if (field === 'preferredDate' && value) {
      displayValue = formatInquiryDate(value, locale);
    }
    return `${emailLabels[field as keyof typeof formData]}: ${displayValue}`;
  }).join('\n');
  const emailFallback = (!formspreeId || status?.type === 'error') && (
    <p>
      {c('emailInquiry')}
      <a href={`mailto:bycamilalonart@gmail.com?subject=${encodeURIComponent(h('emailSubject'))}&body=${encodeURIComponent(emailBody)}`}>bycamilalonart@gmail.com</a>
    </p>
  );

  return (
    <PageContainer>
      <PhotographyNav />
      <Hero aria-labelledby="headshots-heading" data-headshots-hero>
        <HeroContent>
          <Eyebrow>{h('title')} / Vancouver</Eyebrow>
          <h1 id="headshots-heading">{h('heroLineOne')}<span>{h('heroLineTwo')}</span></h1>
          <p>{h('hero')}</p>
          <HeroActions>
            <HeroButton type="button" aria-haspopup="dialog" onClick={() => setIsModalOpen(true)}>
              {h('book')} <span aria-hidden="true">&rarr;</span>
            </HeroButton>
            <TextLink href="/photography/headshots/gallery/">{h('viewGallery')}</TextLink>
          </HeroActions>
          <SessionFacts><li>{h('duration')}</li><li>{h('images')}</li><li>{h('retouch')}</li></SessionFacts>
        </HeroContent>
        <HeroImageContainer>
          <div className="main-portrait">
            <SecureImage src="/images/headshots/A7T07477.webp" alt={h('heroAlt')} fill priority
              showWatermark={false} objectFit="cover" style={{ objectPosition: 'center 30%' }}
              sizes="(max-width: 800px) calc(100vw - 60px), (max-width: 1400px) 45vw, 564px" />
          </div>
          <div className="inset-portrait">
            <SecureImage src="/images/headshots/A7T05969.webp" alt={`${h('portraitAlt')} 1`} fill
              showWatermark={false} objectFit="cover" style={{ objectPosition: 'center 30%' }}
              sizes="(max-width: 800px) 32vw, 200px" />
          </div>
        </HeroImageContainer>
      </Hero>

      <Section $bgColor="#fff" id="headshots-portfolio" aria-labelledby="headshots-portfolio-heading">
        <Inner>
        <SectionHeader>
          <div><Eyebrow>{h('portfolioEyebrow')}</Eyebrow><SectionTitle id="headshots-portfolio-heading">{h('portfolioTitle')}</SectionTitle></div>
          <TextLink href="/photography/headshots/gallery/">{h('viewGallery')} <span aria-hidden="true">&rarr;</span></TextLink>
        </SectionHeader>
        <PortfolioGrid>
          {['A7T01707', 'A7T02159', 'A7T03166', 'A7T03675', 'A7T05969', 'A7T06722'].map((filename, index) => (
            <PortfolioItem key={filename} href="/photography/headshots/gallery/" aria-label={`${h('viewGallery')}: ${h('portraitAlt')} ${index + 1}`}>
              <SecureImage
                src={`/images/headshots/${filename}.webp`}
                alt={`${h('portraitAlt')} ${index + 1}`}
                fill
                objectFit="cover"
                style={{ objectPosition: 'center 30%' }}
                showWatermark={false}
                sizes="(max-width: 650px) 46vw, (max-width: 1400px) 31vw, 411px"
              />
              <PortfolioOverlay aria-hidden="true">
                <span>{h('viewGallery')} &rarr;</span>
              </PortfolioOverlay>
            </PortfolioItem>
          ))}
        </PortfolioGrid>
        </Inner>
      </Section>

      <Section id="headshots-sessions" aria-labelledby="headshots-sessions-heading">
        <Inner>
        <SectionHeader>
          <div><Eyebrow>{h('sessionsEyebrow')}</Eyebrow><SectionTitle id="headshots-sessions-heading">{h('sessionsTitle')}</SectionTitle></div>
          <p>{h('sessionsIntro')}</p>
        </SectionHeader>
        <ServicesSection>
          <ServiceCard>
            <ServiceImage>
              <SecureImage src="/images/headshots/A7T05969.webp" alt={h('plain')} fill objectFit="cover"
                style={{ objectPosition: 'center 25%' }} showWatermark={false} sizes="(max-width: 700px) 90vw, 45vw" />
            </ServiceImage>
            <ServiceBody>
            <ServiceTop><ServiceCardTitle>{h('plain')}</ServiceCardTitle><ServiceCardPrice>$300</ServiceCardPrice></ServiceTop>
            <p>{h('plainDescription')}</p>
            <ServiceCardFeatures>
              <li>{h('duration')}</li>
              <li>{h('images')}</li>
              <li>{h('plainFeature')}</li>
              <li>{h('retouch')}</li>
              <li>{h('delivery')}</li>
              <li>{h('release')}</li>
            </ServiceCardFeatures>
            <BookNowButton type="button" data-headshots-package="plain" onClick={() => scrollToContact('plain')}>
              {h('selectPlain')} <span aria-hidden="true">&rarr;</span>
            </BookNowButton>
            </ServiceBody>
          </ServiceCard>

          <ServiceCard>
            <ServiceImage>
              <SecureImage src="/images/headshots/A7T03675.webp" alt={h('creative')} fill objectFit="cover"
                style={{ objectPosition: 'center 40%' }} showWatermark={false} sizes="(max-width: 700px) 90vw, 45vw" />
            </ServiceImage>
            <ServiceBody>
            <ServiceTop><ServiceCardTitle>{h('creative')}</ServiceCardTitle><ServiceCardPrice>$200</ServiceCardPrice></ServiceTop>
            <p>{h('creativeDescription')}</p>
            <ServiceCardFeatures>
              <li>{h('duration')}</li>
              <li>{h('images')}</li>
              <li>{h('creativeFeature')}</li>
              <li>{h('retouch')}</li>
              <li>{h('delivery')}</li>
              <li>{h('release')}</li>
            </ServiceCardFeatures>
            <BookNowButton type="button" data-headshots-package="creative" onClick={() => scrollToContact('creative')}>
              {h('selectCreative')} <span aria-hidden="true">&rarr;</span>
            </BookNowButton>
            </ServiceBody>
          </ServiceCard>
        </ServicesSection>
        <PhotographyTerms service="headshots" />
        </Inner>
      </Section>

      <ServiceGuide service="headshots" />

      <Section $bgColor="#fff" aria-labelledby="headshots-faq-heading">
        <Inner>
        <ContactGrid>
        <div><Eyebrow>{h('faqEyebrow')}</Eyebrow><SectionTitle id="headshots-faq-heading">{c('faq')}</SectionTitle></div>
        <FAQSection>
          <FAQItem>
            <summary>{h('faqDuration')}</summary>
            <p>{h('faqDurationAnswer')}</p>
          </FAQItem>
          <FAQItem>
            <summary>{h('faqWear')}</summary>
            <p>{h('faqWearAnswer')}</p>
          </FAQItem>
          <FAQItem>
            <summary>{h('faqDelivery')}</summary>
            <p>{h('faqDeliveryAnswer')}</p>
          </FAQItem>
          <FAQItem>
            <summary>{h('faqUse')}</summary>
            <p>{h('faqUseAnswer')}</p>
          </FAQItem>
        </FAQSection>
        </ContactGrid>
        </Inner>
      </Section>

      <Section id="contact-section" aria-labelledby="headshots-contact-heading">
        <Inner>
        <ContactGrid>
        <ContactIntro>
          <Eyebrow>{h('contactEyebrow')}</Eyebrow>
          <SectionTitle id="headshots-contact-heading">{h('contactTitle')}</SectionTitle>
          <p>{h('contactIntro')}</p>
          <div className="contact-portrait">
            <SecureImage src="/images/headshots/A7T02159.webp" alt={h('portraitAlt')} fill objectFit="cover"
              style={{ objectPosition: 'center 30%' }} showWatermark={false} sizes="380px" />
          </div>
        </ContactIntro>
        <FormContainer>
          <FormHeader>
            <h3>{h('formTitle')}</h3>
            <p>{h('formIntro')}</p>
          </FormHeader>

          {status && <StatusMessage role={status.type === 'error' ? 'alert' : 'status'} $type={status.type}>{c(status.messageKey)}</StatusMessage>}
          {emailFallback}

          <Form ref={inlineForm.formRef} onSubmit={event => handleSubmit(event, inlineForm.validate)} onInput={inlineForm.onInput} onInvalid={inlineForm.onInvalid} onReset={inlineForm.onReset} aria-busy={isSubmitting} noValidate>
            <FormValidationSummary {...inlineForm.summaryProps} />
            <fieldset disabled={isSubmitting} style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
            <FormRow>
              <FormGroup>
                <Label htmlFor="headshot-name">{h('name')} <span>*</span></Label>
                <Input
                  id="headshot-name"
                  autoComplete="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={h('namePlaceholder')}
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label htmlFor="headshot-email">{h('email')} <span>*</span></Label>
                <Input
                  id="headshot-email"
                  autoComplete="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={h('emailPlaceholder')}
                  required
                />
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label htmlFor="headshot-phone">{c('phone')} <span>*</span></Label>
                <Input
                  id="headshot-phone"
                  autoComplete="tel"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(672) 338 - 9307"
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label htmlFor="headshot-company">{h('company')}</Label>
                <Input
                  id="headshot-company"
                  autoComplete="organization"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder={h('companyPlaceholder')}
                />
              </FormGroup>
            </FormRow>

            <FormGroup>
              <Label as="div" id="headshot-package-label">{h('selectPackage')} <span>*</span></Label>
              <PackageSelector role="group" aria-labelledby="headshot-package-label">
                <PackageOption $selected={formData.package === 'plain'}>
                  <input
                    type="radio"
                    name="package"
                    value="plain"
                    checked={formData.package === 'plain'}
                    onChange={handleChange}
                  />
                  <span>{h('plain')}</span>
                  <small>$300</small>
                </PackageOption>
                <PackageOption $selected={formData.package === 'creative'}>
                  <input
                    type="radio"
                    name="package"
                    value="creative"
                    checked={formData.package === 'creative'}
                    onChange={handleChange}
                  />
                  <span>{h('creative')}</span>
                  <small>$200</small>
                </PackageOption>
              </PackageSelector>
            </FormGroup>

            <FormRow>
              <FormGroup>
                <Label htmlFor="headshot-date">{c('date')} <span>*</span></Label>
                <Input
                  id="headshot-date"
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label htmlFor="headshot-time">{h('time')}</Label>
                <Select
                  id="headshot-time"
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleChange}
                >
                  <option value="">{h('selectTime')}</option>
                  <option value="morning">{h('morning')}</option>
                  <option value="afternoon">{h('afternoon')}</option>
                  <option value="evening">{h('evening')}</option>
                </Select>
              </FormGroup>
            </FormRow>

            <FormGroup>
              <Label htmlFor="headshot-purpose">{h('purpose')}</Label>
              <Select
                id="headshot-purpose"
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
              >
                <option value="">{h('selectPurpose')}</option>
                <option value="linkedin">{h('linkedin')}</option>
                <option value="corporate">{h('corporate')}</option>
                <option value="acting">{h('acting')}</option>
                <option value="business">{h('business')}</option>
                <option value="personal">{h('personal')}</option>
                <option value="other">{c('other')}</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label htmlFor="headshot-message">{h('details')}</Label>
              <TextArea
                id="headshot-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={h('detailsPlaceholder')}
              />
            </FormGroup>

            </fieldset>
            <SubmitButton type="submit" $isSubmitting={isSubmitting} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <span>{c('sending')}</span>
                </>
              ) : (
                <>
                  <span>{h('book')}</span>
                </>
              )}
            </SubmitButton>
          </Form>
        </FormContainer>
        </ContactGrid>
        </Inner>
      </Section>

      <Inner>
        <FooterLinks>
          <TextLink href="/photography/">{h('allSessions')} <span aria-hidden="true">&rarr;</span></TextLink>
          <TextLink href="/photography/headshots/gallery/">{h('viewGallery')} <span aria-hidden="true">&rarr;</span></TextLink>
        </FooterLinks>
        <ContactFooter />
      </Inner>

      {/* Modal with Form */}
      {isModalOpen && <ModalOverlay $isOpen={isModalOpen} onClick={() => setIsModalOpen(false)}>
        <ModalContent ref={dialogRef} role="dialog" aria-modal="true" aria-label={h('dialog')} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
          <FormContainer>
            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingRight: '3rem' }}><LanguageSwitcher /></div>
            <CloseButton type="button" aria-label={c('close')} onClick={() => setIsModalOpen(false)}>&times;</CloseButton>
            <FormHeader>
              <h3>{h('formTitle')}</h3>
              <p>{h('formIntro')}</p>
            </FormHeader>

            {status && <StatusMessage role={status.type === 'error' ? 'alert' : 'status'} $type={status.type}>{c(status.messageKey)}</StatusMessage>}
            {emailFallback}

            <Form ref={modalForm.formRef} onSubmit={event => handleSubmit(event, modalForm.validate)} onInput={modalForm.onInput} onInvalid={modalForm.onInvalid} onReset={modalForm.onReset} aria-busy={isSubmitting} noValidate>
              <FormValidationSummary {...modalForm.summaryProps} />
              <fieldset disabled={isSubmitting} style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
              <FormRow>
                <FormGroup>
                  <Label htmlFor="headshot-modal-name">{h('name')} <span>*</span></Label>
                  <Input
                    id="headshot-modal-name"
                    autoComplete="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={h('namePlaceholder')}
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <Label htmlFor="headshot-modal-email">{h('email')} <span>*</span></Label>
                  <Input
                    id="headshot-modal-email"
                    autoComplete="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={h('emailPlaceholder')}
                    required
                  />
                </FormGroup>
              </FormRow>

              <FormRow>
                <FormGroup>
                  <Label htmlFor="headshot-modal-phone">{c('phone')} <span>*</span></Label>
                  <Input
                    id="headshot-modal-phone"
                    autoComplete="tel"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(672) 338 - 9307"
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <Label htmlFor="headshot-modal-company">{h('company')}</Label>
                  <Input
                    id="headshot-modal-company"
                    autoComplete="organization"
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder={h('companyPlaceholder')}
                  />
                </FormGroup>
              </FormRow>

              <FormGroup>
                <Label as="div" id="headshot-modal-package-label">{h('selectPackage')} <span>*</span></Label>
                <PackageSelector role="group" aria-labelledby="headshot-modal-package-label">
                  <PackageOption $selected={formData.package === 'plain'}>
                    <input
                      type="radio"
                      name="package"
                      value="plain"
                      checked={formData.package === 'plain'}
                      onChange={handleChange}
                    />
                    <span>{h('plain')}</span>
                    <small>$300</small>
                  </PackageOption>
                  <PackageOption $selected={formData.package === 'creative'}>
                    <input
                      type="radio"
                      name="package"
                      value="creative"
                      checked={formData.package === 'creative'}
                      onChange={handleChange}
                    />
                    <span>{h('creative')}</span>
                    <small>$200</small>
                  </PackageOption>
                </PackageSelector>
              </FormGroup>

              <FormRow>
                <FormGroup>
                  <Label htmlFor="headshot-modal-date">{c('date')} <span>*</span></Label>
                  <Input
                    id="headshot-modal-date"
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <Label htmlFor="headshot-modal-time">{h('time')}</Label>
                  <Select
                    id="headshot-modal-time"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                  >
                    <option value="">{h('selectTime')}</option>
                    <option value="morning">{h('morning')}</option>
                    <option value="afternoon">{h('afternoon')}</option>
                    <option value="evening">{h('evening')}</option>
                  </Select>
                </FormGroup>
              </FormRow>

              <FormGroup>
                <Label htmlFor="headshot-modal-purpose">{h('purpose')}</Label>
                <Select
                  id="headshot-modal-purpose"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                >
                  <option value="">{h('selectPurpose')}</option>
                  <option value="linkedin">{h('linkedin')}</option>
                  <option value="corporate">{h('corporate')}</option>
                  <option value="acting">{h('acting')}</option>
                  <option value="business">{h('business')}</option>
                  <option value="personal">{h('personal')}</option>
                  <option value="other">{c('other')}</option>
                </Select>
              </FormGroup>

              <FormGroup>
                <Label htmlFor="headshot-modal-message">{h('details')}</Label>
                <TextArea
                  id="headshot-modal-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={h('detailsPlaceholder')}
                />
              </FormGroup>

              </fieldset>
              <SubmitButton type="submit" $isSubmitting={isSubmitting} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span>{c('sending')}</span>
                  </>
                ) : (
                  <>
                    <span>{h('book')}</span>
                  </>
                )}
              </SubmitButton>
            </Form>
          </FormContainer>
        </ModalContent>
      </ModalOverlay>}
    </PageContainer>
  );
} 