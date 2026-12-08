'use client';

import styled from 'styled-components';
import SecureImage from '@/components/SecureImage';
import PhotographyEmail from '@/components/photography/PhotographyEmail';
import Link from '@/i18n/LocalizedLink';
import { useTranslation } from '@/i18n/TranslationContext';
import { petPrimaryControl, petSecondaryControl } from '@/styles/petControls';

const copy = {
  en: {
    title: 'Your companion. Your story.',
    body: 'The curious head tilt, a nap in the sun, the invitation to play. Photographs of your pet just as they are, with room for you in the frame too.',
    contact: 'Tell me about your pet',
    gallery: 'See the photographs',
    image: 'A golden retriever looking towards the camera',
    subject: 'Pet photography',
    prompts: ['A little about my pet:', 'The photographs I have in mind:', 'My questions:'],
  },
  es: {
    title: 'Tu compañero. Tu historia.',
    body: 'Las orejas atentas, una siesta al sol, las ganas de jugar. Fotografías de tu mascota tal como es, con espacio para que tú también salgas.',
    contact: 'Cuéntame de tu mascota',
    gallery: 'Ver fotografías',
    image: 'Un golden retriever mirando hacia la cámara',
    subject: 'Fotografía de mascotas',
    prompts: ['Un poco sobre mi mascota:', 'Las fotografías que imagino:', 'Mis preguntas:'],
  },
};

const Invitation = styled.section`
  background: #f5ece2;
  color: #33271f;
  padding: clamp(2rem, 6vw, 5rem) clamp(1.25rem, 5vw, 4rem);
  font-family: var(--font-poppins), sans-serif;

  .invitation-inner {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(2rem, 6vw, 6rem);
    max-width: 1160px;
    margin-inline: auto;
  }
  .invitation-photo { position: relative; aspect-ratio: 4 / 5; }
  .invitation-copy > h2 {
    margin: 0 0 1.5rem;
    font: 500 clamp(2rem, 4vw, 3.5rem)/1.15 var(--font-poppins), sans-serif;
    color: #33271f;
    letter-spacing: -0.035em;
    text-transform: none;
    text-align: left;
  }
  .invitation-copy > p {
    max-width: 48ch;
    margin: 0;
    font-size: 0.95rem;
    line-height: 1.9;
    color: #665044;
  }
  .invitation-actions {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    gap: 1rem;
    margin-top: 2rem;
  }
  && .pet-email {
    ${petPrimaryControl}
  }
  .invitation-actions > a {
    ${petSecondaryControl}
  }
  [data-photography-email-dialog] {
    background: #f5ece2;
    border-radius: 8px;
    font-family: var(--font-poppins), sans-serif;
  }
  [data-photography-email-dialog] h2 {
    font: 500 clamp(1.5rem, 4vw, 2rem)/1.2 var(--font-poppins), sans-serif;
    color: #33271f;
    letter-spacing: -0.02em;
    text-transform: none;
  }
  [data-photography-email-options] a,
  [data-photography-email-options] button,
  [data-photography-email-controls] > button {
    ${petSecondaryControl}
  }
  @media (max-width: 700px) {
    .invitation-inner { grid-template-columns: minmax(0, 1fr); }
    .invitation-photo { aspect-ratio: 4 / 3; }
  }
`;

export default function PetInvitation() {
  const { locale } = useTranslation();
  const text = copy[locale];

  return (
    <Invitation aria-labelledby="service-guide-pets" data-pet-invitation>
      <div className="invitation-inner">
        <div className="invitation-photo">
          <SecureImage src="/images/pets/A7T02360.webp" alt={text.image} fill
            sizes="(max-width: 700px) 90vw, (max-width: 1280px) 40vw, 500px"
            style={{ objectPosition: 'center 38%' }} />
        </div>
        <div className="invitation-copy">
          <h2 id="service-guide-pets">{text.title}</h2>
          <p>{text.body}</p>
          <div className="invitation-actions">
            <PhotographyEmail className="pet-email" label={text.contact}
              subject={text.subject} body={text.prompts.join('\n\n')} />
            <Link href="/photography/pets/gallery/">{text.gallery}</Link>
          </div>
        </div>
      </div>
    </Invitation>
  );
}
