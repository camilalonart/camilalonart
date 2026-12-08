import React, { useState, useEffect, useId, useRef } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { theme } from '../styles/theme';
import { useTranslation } from '../i18n/TranslationContext';
import { useDialog } from '@/hooks/useDialog';
import { useLocalizedForm } from '@/hooks/useLocalizedForm';
import FormValidationSummary from '@/components/FormValidationSummary';
import { createInquiryMailto } from '@/lib/inquiryEmail';
import LanguageSwitcher from './LanguageSwitcher';
import { weddingEditorial, weddingPalette as palette } from '@/data/weddingEditorial';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(35, 15, 24, 0.72);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: clamp(12px, 3vw, 24px);
  animation: ${fadeIn} 0.3s ease-out;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`;

const ModalContent = styled.div<{ $embedded?: boolean }>`
  background: ${palette.champagne};
  color: ${palette.ink};
  font-family: var(--font-poppins), sans-serif;
  font-weight: 400;
  border: 1px solid ${palette.line};
  border-radius: 2px;
  max-width: ${props => props.$embedded ? 'none' : '680px'};
  width: 100%;
  margin: ${props => props.$embedded ? '0 auto' : '0'};
  max-height: ${props => props.$embedded ? 'none' : 'calc(100dvh - 24px)'};
  overflow-y: ${props => props.$embedded ? 'visible' : 'auto'};
  position: relative;
  box-shadow: ${props => props.$embedded ? 'none' : '0 40px 80px rgba(0, 0, 0, 0.25)'};
  animation: ${fadeIn} 0.4s ease-out;
  
  scrollbar-width: thin;
  scrollbar-color: ${palette.muted} ${palette.champagne};
  *, *::before, *::after { box-sizing: border-box; }
  button:focus-visible, a:focus-visible { outline: 2px solid ${palette.burgundy}; outline-offset: 4px; }
  button, input, select, textarea { font-family: inherit; }
  @media (prefers-reduced-motion: reduce) {
    &, *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.05);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: ${palette.burgundy};
  transition: all 0.3s ease;
  z-index: 10;
  
  &:hover {
    background: rgba(0, 0, 0, 0.1);
  }
`;

const FormHeader = styled.div`
  text-align: center;
  padding: clamp(32px, 5vw, 48px) clamp(20px, 4vw, 40px) 24px;
  
  h2 {
    font-size: clamp(2rem, 4vw, 2.8rem);
    font-weight: 400;
    color: ${palette.burgundy};
    margin-bottom: 8px;
    font-family: var(--font-cormorant), serif;
    letter-spacing: 0.02em;
    text-transform: none;
    line-height: 1.15;
  }
  
  p {
    color: ${palette.muted};
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.7;
    margin: 0;
  }
`;

const StepIndicator = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  padding: 0 clamp(20px, 4vw, 40px) 24px;
`;

const StepDot = styled.button<{ $active: boolean; $completed: boolean }>`
  min-width: 0;
  min-height: 48px;
  padding: 8px 0;
  color: ${props => props.$active ? palette.burgundy : palette.muted};
  font-size: 0.72rem;
  font-weight: ${props => props.$active ? '600' : '400'};
  border: none;
  background: transparent;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  &::before {
    content: '';
    display: block;
    margin: 0 auto 8px;
    width: 100%;
    height: 2px;
    background: ${props => props.$completed || props.$active ? palette.burgundy : palette.line};
  }
  
  &:hover {
    color: ${palette.burgundy};
  }
`;

const Form = styled.form`
  padding: 0 40px 40px;
  .email-help { color: ${palette.muted}; font-size: 0.8rem; line-height: 1.8; margin: 1.25rem 0 0; overflow-wrap: anywhere; }
  .email-help a { color: ${palette.burgundy}; text-underline-offset: 4px; display: inline-block; padding-block: 0.5rem; }
  
  @media (max-width: ${theme.breakpoints.md}) {
    padding: 0 24px 32px;
  }
`;

const StepContent = styled.fieldset<{ $active: boolean }>`
  border: 0;
  padding: 0;
  margin: 0;
  min-width: 0;
  display: ${props => props.$active ? 'block' : 'none'};
  animation: ${fadeIn} 0.4s ease-out;
`;

const StepTitle = styled.h3`
  font-size: 1.65rem;
  color: ${palette.burgundy};
  font-family: var(--font-cormorant), serif;
  font-weight: 500;
  margin-bottom: 24px;
  text-transform: none;
  letter-spacing: 0.02em;
  display: flex;
  align-items: center;
  gap: 12px;
  
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, #E5DED6, transparent);
  }
`;

const InputGroup = styled.div`
  margin-bottom: 24px;
  
  label {
    display: block;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #69594C;
    margin-bottom: 8px;
    font-weight: 500;
  }
`;

const Input = styled.input`
  width: 100%;
  min-width: 0;
  min-height: 50px;
  padding: 12px;
  border: 1px solid ${palette.line};
  border-radius: 2px;
  font-size: 1rem;
  color: ${palette.ink};
  background: ${palette.paper};
  transition: all 0.3s ease;
  font-family: inherit;
  
  &::placeholder {
    color: #766455;
  }
  
  &:focus {
    outline: 2px solid ${palette.burgundy};
    outline-offset: 3px;
    border-bottom-color: #85634E;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 16px;
  border: 1px solid ${palette.line};
  border-radius: 2px;
  font-size: 1rem;
  color: #4A4039;
  background: ${palette.paper};
  transition: all 0.3s ease;
  font-family: inherit;
  min-height: 120px;
  resize: vertical;
  
  &::placeholder {
    color: #766455;
  }
  
  &:focus {
    outline: 2px solid ${palette.burgundy};
    outline-offset: 3px;
    border-color: #85634E;
    background: white;
    box-shadow: 0 0 0 4px rgba(201, 160, 80, 0.1);
  }
`;

const SelectWrapper = styled.div`
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    width: 0;
    height: 0;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-top: 6px solid #8A7B6D;
    pointer-events: none;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 14px 36px 14px 12px;
  border: 1px solid ${palette.line};
  border-radius: 2px;
  font-size: 1rem;
  color: ${palette.ink};
  background: ${palette.paper};
  appearance: none;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: inherit;
  
  &:focus {
    outline: 2px solid ${palette.burgundy};
    outline-offset: 3px;
    border-bottom-color: #85634E;
  }
  
  option {
    padding: 12px;
  }
`;

const PackageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 24px;
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const PackageCard = styled.button<{ $selected: boolean }>`
  padding: 20px;
  border: 1px solid ${props => props.$selected ? palette.burgundy : palette.line};
  box-shadow: ${props => props.$selected ? `inset 0 0 0 1px ${palette.burgundy}` : 'none'};
  border-radius: 2px;
  background: ${props => props.$selected ? '#e9d8d1' : palette.paper};
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
  
  &:hover {
    border-color: ${palette.burgundy};
  }
  
  .name {
    font: 600 1.45rem/1.2 var(--font-cormorant), serif;
    font-weight: 500;
    color: ${palette.burgundy};
    margin-bottom: 4px;
  }
  
  .desc {
    font-size: 0.85rem;
    color: #69594C;
  }
`;

const TwoColumn = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 24px;
  
  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 32px;
`;

const Button = styled.button<{ $primary?: boolean; $loading?: boolean }>`
  flex: 1 1 8rem;
  min-width: 0;
  padding: 18px clamp(12px, 4vw, 32px);
  border-radius: 2px;
  font-size: 0.875rem;
  font-weight: 500;
  text-transform: none;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  
  ${props => props.$primary ? `
    background: ${palette.burgundy};
    color: white;
    border: none;
    
    &:hover:not(:disabled) {
      background: ${palette.deep};
    }
  ` : `
    background: transparent;
    color: #69594C;
    border: 1px solid #998776;
    
    &:hover:not(:disabled) {
      border-color: ${palette.burgundy};
      color: ${palette.burgundy};
    }
  `}
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  ${props => props.$loading && css`
    background: linear-gradient(90deg, #542936 0%, #744858 50%, #542936 100%);
    background-size: 200% 100%;
    animation: ${shimmer} 1.5s infinite;
  `}
`;

const Spinner = styled.div`
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255,255,255,0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 0.8s linear infinite;
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

const Notification = styled.div<{ $type: 'success' | 'error' }>`
  position: fixed;
  top: 24px;
  right: 24px;
  padding: 16px 24px;
  background: ${props => props.$type === 'success' ? '#256B2A' : '#B32622'};
  color: white;
  border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.2);
  z-index: 1100;
  animation: ${fadeIn} 0.4s ease-out;
  display: flex;
  align-items: center;
  gap: 12px;
  
  @media (max-width: ${theme.breakpoints.md}) {
    left: 24px;
    right: 24px;
  }
`;

const WEDDING_SCRIPT_URL = process.env.NEXT_PUBLIC_WEDDING_FORM_URL;
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_WEDDINGS_ID;

interface WeddingInquiryFormProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage?: string;
  embedded?: boolean;
}

export default function WeddingInquiryForm({ isOpen, onClose, selectedPackage, embedded = false }: WeddingInquiryFormProps) {
  const { t, locale } = useTranslation();
  const editorial = weddingEditorial[locale];
  const id = useId();
  const dialogRef = useDialog(!embedded && isOpen, onClose);
  const { formRef, validate, onInput, onInvalid, onReset, resetValidation, summaryProps } = useLocalizedForm();
  const wf = 'photography.wedding.form';
  const ws = 'photography.wedding.services';

  const packages = [
    { id: 'Elopement', name: t(`${ws}.elopements.title`), desc: t(`${wf}.pkgElopementDesc`) },
    { id: 'Engagement', name: t(`${ws}.engagement.title`), desc: t(`${wf}.pkgEngagementDesc`) },
    { id: 'Couples', name: t(`${ws}.couples.title`), desc: t(`${wf}.pkgCouplesDesc`) },
    { id: 'Photobooks', name: t(`${ws}.photobooks.title`), desc: t(`${wf}.pkgPhotobooksDesc`) },
  ];

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    package: packages.some(pkg => pkg.id === selectedPackage) ? selectedPackage! : '',
    location: '',
    about: '',
    message: '',
    referral: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorKey, setErrorKey] = useState('');
  const emailOnly = !FORMSPREE_ID && !WEDDING_SCRIPT_URL;
  const emailHref = createInquiryMailto(t, 'sharedContent.email.weddingSubject', formData, {
    package: Object.fromEntries(packages.map(pkg => [pkg.id, pkg.name])),
    referral: { Friend: t(`${wf}.friendReferral`), Other: t(`${wf}.other`) },
  });
  const emailParameters = new URLSearchParams(emailHref.split('?')[1]);
  const gmailHref = `https://mail.google.com/mail/?${new URLSearchParams({
    view: 'cm', fs: '1', to: 'bycamilalonart@gmail.com',
    su: emailParameters.get('subject') || '',
    body: emailParameters.get('body') || '',
  }).toString()}`;

  const totalSteps = 3;
  const previousStep = useRef(step);
  useEffect(() => {
    if (previousStep.current !== step) {
      formRef.current?.querySelector<HTMLElement>('fieldset:not(:disabled) input, fieldset:not(:disabled) textarea, fieldset:not(:disabled) button')?.focus();
      previousStep.current = step;
    }
  }, [step, formRef]);
  useEffect(() => {
    if (selectedPackage && ['Elopement', 'Engagement', 'Couples', 'Photobooks'].includes(selectedPackage)) {
      setFormData(data => ({ ...data, package: selectedPackage }));
    }
  }, [selectedPackage]);

  const handleNext = () => {
    if (isSubmitting || !validate()) return;
    if (step === 2 && !packages.some(pkg => pkg.id === formData.package)) {
      setSubmitStatus('error');
      setErrorKey('sharedContent.form.choosePackage');
      return;
    }
    setSubmitStatus('idle');
    if (step < totalSteps) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (step < totalSteps) {
      handleNext();
      return;
    }
    if (!validate()) return;
    
    if (emailOnly) {
      window.location.href = emailHref;
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      if (FORMSPREE_ID) {
        const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ type: 'wedding', ...formData }),
        });
        if (!response.ok) throw new Error('Submission not accepted');
        const result = await response.json();
        if (result?.ok !== true) throw new Error('Submission not confirmed');
        setSubmitStatus('success');
        resetValidation();
        setFormData({
          name: '', email: '', phone: '', date: '', package: '',
          location: '', about: '', message: '', referral: '',
        });
        setStep(1);
        return;
      }

      await fetch(WEDDING_SCRIPT_URL!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'wedding', ...formData }),
        mode: 'no-cors'
      });

      // A no-cors response cannot confirm whether the service accepted the inquiry.
      setSubmitStatus('error');
      setErrorKey('sharedContent.form.unconfirmed');
    } catch (error) {
      setSubmitStatus('error');
      setErrorKey('sharedContent.form.failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const formContent = (
    <Form ref={formRef} onSubmit={handleSubmit} noValidate onInput={onInput} onInvalid={onInvalid} onReset={onReset} aria-busy={isSubmitting}>
      <FormValidationSummary {...summaryProps} />
      <StepContent $active={step === 1} disabled={step !== 1 || isSubmitting}>
        <StepTitle>{t(`${wf}.step1Title`)}</StepTitle>
        <InputGroup>
          <label htmlFor={`${id}-name`}>{t(`${wf}.fullName`)}</label>
          <Input
            id={`${id}-name`}
            autoComplete="name"
            type="text"
            placeholder={t(`${wf}.namePlaceholder`)}
            required
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </InputGroup>
        <TwoColumn>
          <InputGroup>
            <label htmlFor={`${id}-email`}>{t(`${wf}.email`)}</label>
            <Input
              id={`${id}-email`}
              autoComplete="email"
              type="email"
              placeholder={t('sharedContent.form.emailPlaceholder')}
              required
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </InputGroup>
          <InputGroup>
            <label htmlFor={`${id}-phone`}>{t(`${wf}.phone`)}</label>
            <Input
              id={`${id}-phone`}
              autoComplete="tel"
              type="tel"
              placeholder="(123) 456-7890"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </InputGroup>
        </TwoColumn>
      </StepContent>

      <StepContent $active={step === 2} disabled={step !== 2 || isSubmitting}>
        <StepTitle>{t(`${wf}.step2Title`)}</StepTitle>
        <InputGroup>
          <label id={`${id}-package-label`}>{t(`${wf}.choosePackage`)}</label>
        </InputGroup>
        <PackageGrid role="group" aria-labelledby={`${id}-package-label`}>
          {packages.map(pkg => (
            <PackageCard
              key={pkg.id}
              type="button"
              $selected={formData.package === pkg.id}
              aria-pressed={formData.package === pkg.id}
              onClick={() => setFormData({...formData, package: pkg.id})}
            >
              <div className="name">{pkg.name}</div>
              <div className="desc">{pkg.desc}</div>
            </PackageCard>
          ))}
        </PackageGrid>
        <TwoColumn>
          <InputGroup>
            <label htmlFor={`${id}-date`}>{t(`${wf}.preferredDate`)}</label>
            <Input
              id={`${id}-date`}
              type="date"
              value={formData.date}
              onChange={e => setFormData({...formData, date: e.target.value})}
            />
          </InputGroup>
          <InputGroup>
            <label htmlFor={`${id}-location`}>{t(`${wf}.location`)}</label>
            <Input
              id={`${id}-location`}
              type="text"
              placeholder={t(`${wf}.locationPlaceholder`)}
              value={formData.location}
              onChange={e => setFormData({...formData, location: e.target.value})}
            />
          </InputGroup>
        </TwoColumn>
      </StepContent>

      <StepContent $active={step === 3} disabled={step !== 3 || isSubmitting}>
        <StepTitle>{t(`${wf}.step3Title`)}</StepTitle>
        <InputGroup>
          <label htmlFor={`${id}-message`}>{t(`${wf}.yourVision`)}</label>
          <TextArea
            id={`${id}-message`}
            placeholder={t(`${wf}.visionPlaceholder`)}
            required
            value={formData.message}
            onChange={e => setFormData({...formData, message: e.target.value})}
          />
        </InputGroup>
        <InputGroup>
          <label htmlFor={`${id}-about`}>{t(`${wf}.aboutYou`)}</label>
          <TextArea
            id={`${id}-about`}
            placeholder={t(`${wf}.aboutPlaceholder`)}
            value={formData.about}
            onChange={e => setFormData({...formData, about: e.target.value})}
          />
        </InputGroup>
        <InputGroup>
          <label htmlFor={`${id}-referral`}>{t(`${wf}.howFound`)}</label>
          <SelectWrapper>
            <Select
              id={`${id}-referral`}
              value={formData.referral}
              onChange={e => setFormData({...formData, referral: e.target.value})}
            >
              <option value="">{t(`${wf}.selectOption`)}</option>
              <option value="Google">Google</option>
              <option value="Instagram">Instagram</option>
              <option value="Facebook">Facebook</option>
              <option value="Friend">{t(`${wf}.friendReferral`)}</option>
              <option value="Other">{t(`${wf}.other`)}</option>
            </Select>
          </SelectWrapper>
        </InputGroup>
      </StepContent>

      {emailOnly && <p className="email-help" id={`${id}-email-note`}>{editorial.formEmailHelp}</p>}
      <ButtonRow>
        {step > 1 && (
          <Button type="button" onClick={handlePrev} disabled={isSubmitting}>
            {t(`${wf}.back`)}
          </Button>
        )}
        {step < totalSteps ? (
          <Button type="submit" $primary>
            {t(`${wf}.continue`)}
          </Button>
        ) : (
          <Button type="submit" $primary disabled={isSubmitting} $loading={isSubmitting} aria-describedby={emailOnly ? `${id}-email-note` : undefined}>
            {isSubmitting ? <><Spinner /> {t(`${wf}.sending`)}</> : emailOnly ? editorial.emailAction : t(`${wf}.send`)}
          </Button>
        )}
      </ButtonRow>
      {(emailOnly || submitStatus === 'error') && (
        <p className="email-help">
          {emailOnly ? editorial.emailFallback : editorial.emailHelp}{' '}
          <a href={emailHref}>bycamilalonart@gmail.com</a>
          {step === totalSteps && (
            <>{' · '}<a href={gmailHref} target="_blank" rel="noopener noreferrer"
              onClick={event => { if (!validate()) event.preventDefault(); }}>
              {locale === 'es' ? 'Abrir en Gmail (pestaña nueva)' : 'Open in Gmail (new tab)'}
            </a></>
          )}
        </p>
      )}
    </Form>
  );

  const notification = submitStatus !== 'idle' && (
    <Notification role={submitStatus === 'error' ? 'alert' : 'status'} $type={submitStatus}>
      {submitStatus === 'success'
        ? t('sharedContent.form.sent')
        : t(errorKey || `${wf}.failedSend`)}
    </Notification>
  );

  if (embedded) {
    return (
      <ModalContent $embedded>
        <FormHeader>
          <h2>{editorial.formTitle}</h2>
          <p>{editorial.formIntro}</p>
        </FormHeader>
        <StepIndicator>
          {[1, 2, 3].map(s => (
            <StepDot
              key={s}
              $active={s === step}
              $completed={s < step}
              type="button"
              aria-label={`${t('sharedContent.form.step')} ${s}: ${editorial.formSteps[s - 1]}`}
              aria-current={s === step ? 'step' : undefined}
              disabled={isSubmitting || s > step + 1}
              onClick={() => s > step ? handleNext() : setStep(s)}
            >{editorial.formSteps[s - 1]}</StepDot>
          ))}
        </StepIndicator>
        {formContent}
        {notification}
      </ModalContent>
    );
  }

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent ref={dialogRef} role="dialog" aria-modal="true" aria-label={t(`${wf}.heading`)} tabIndex={-1} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '16px 72px 0 24px' }}>
          <LanguageSwitcher />
        </div>
        <CloseButton type="button" aria-label={t(`${wf}.close`)} onClick={onClose}>×</CloseButton>
        <FormHeader>
          <h2>{editorial.formTitle}</h2>
          <p>{editorial.formIntro}</p>
        </FormHeader>
        <StepIndicator>
          {[1, 2, 3].map(s => (
            <StepDot
              key={s}
              $active={s === step}
              $completed={s < step}
              type="button"
              aria-label={`${t('sharedContent.form.step')} ${s}: ${editorial.formSteps[s - 1]}`}
              aria-current={s === step ? 'step' : undefined}
              disabled={isSubmitting || s > step + 1}
              onClick={() => s > step ? handleNext() : setStep(s)}
            >{editorial.formSteps[s - 1]}</StepDot>
          ))}
        </StepIndicator>
        {formContent}
        {notification}
      </ModalContent>
    </ModalOverlay>
  );
}
