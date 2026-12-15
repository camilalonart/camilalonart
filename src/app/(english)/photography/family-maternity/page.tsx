'use client';

import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { theme } from "@/styles/theme";
import ProtectedImage from "@/components/ProtectedImage";
import ImageModal from "@/components/ImageModal";
import Link from '@/i18n/LocalizedLink';
import PhotographyNav from "@/components/PhotographyNav";
import { useTranslation } from '@/i18n/TranslationContext';
import { useLocalizedForm } from '@/hooks/useLocalizedForm';
import FormValidationSummary from '@/components/FormValidationSummary';
import ServiceGuide from '@/components/ServiceGuide';
import PhotographyTerms from '@/components/PhotographyTerms';
import { formatInquiryDate } from '@/lib/inquiryEmail';

// Soft animations
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const floatAnimation = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const PageContainer = styled.div`
  width: 100%;
  overflow-x: hidden;
  background-color: #FDF8F5;
  color: #5D4E42;

  :is(button, a, input, select, textarea):focus-visible {
    outline: 3px solid #5D4E42;
    outline-offset: 3px;
    box-shadow: 0 0 0 6px #FDF8F5;
  }

  :is(input, select, textarea)[aria-invalid="true"] {
    border-color: #C62828;
  }

  button[aria-haspopup="dialog"] {
    width: 100%;
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
  }

  button[aria-haspopup="dialog"]:focus-visible::after {
    content: '';
    position: absolute;
    inset: 6px;
    border: 3px solid white;
    outline: 3px solid #1A1A1A;
    border-radius: inherit;
    z-index: 20;
    pointer-events: none;
  }
`;

// Split Hero Section
const Hero = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
  width: 100%;

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    min-height: auto;
  }
`;

const HeroImageSide = styled.div`
  position: relative;
  min-height: 100vh;
  overflow: hidden;

  img {
    object-fit: cover;
    width: 100%;
    height: 100%;
    object-position: center center;
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    min-height: 70vh;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    min-height: 60vh;
  }
`;

const HeroContentSide = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: ${theme.spacing['4xl']};
  background: linear-gradient(135deg, #FDF8F5 0%, #F5EDE8 100%);
  animation: ${fadeIn} 1s ease-out;

  @media (max-width: ${theme.breakpoints.lg}) {
    padding: ${theme.spacing['3xl']} ${theme.spacing['2xl']};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing['2xl']} ${theme.spacing.lg};
  }
`;

const HeroTextContent = styled.div`
  max-width: 550px;
  margin-bottom: ${theme.spacing['3xl']};

  h1 {
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 300;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    line-height: 1.15;
    margin-bottom: ${theme.spacing.xl};
    color: #5D4E42;
    font-family: ${theme.typography.fontFamily.secondary};
  }

  p {
    font-size: clamp(1rem, 1.4vw, 1.15rem);
    line-height: 1.9;
    font-weight: 300;
    color: #7A6B60;
    margin-bottom: ${theme.spacing.xl};
    letter-spacing: 0.02em;
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    max-width: 100%;
    text-align: center;
    margin: 0 auto ${theme.spacing['2xl']};
  }
`;

const HeroMiniGallery = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: repeat(3, 1fr);
    gap: ${theme.spacing.sm};
  }
`;

const MiniGalleryImage = styled.div`
  position: relative;
  aspect-ratio: 1;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.4s ease;
  box-shadow: 0 4px 15px rgba(93, 78, 66, 0.1);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(93, 78, 66, 0.2);

    img {
      transform: scale(1.1);
    }
  }

  img {
    transition: transform 0.5s ease;
  }
`;

const HeroButton = styled.button`
  background: #D4A682;
  color: #302219;
  padding: ${theme.spacing.lg} ${theme.spacing['2xl']};
  font-size: 1.1rem;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.4s ease;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  border-radius: 50px;
  display: inline-block;

  &:hover {
    background: #C4A484;
    transform: translateY(-3px);
    box-shadow: 0 15px 35px rgba(196, 164, 132, 0.3);
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    margin: 0 auto;
  }
`;

const HeroDecorative = styled.div`
  position: absolute;
  bottom: ${theme.spacing['2xl']};
  right: ${theme.spacing['2xl']};
  font-size: 4rem;
  color: rgba(212, 166, 130, 0.3);
  font-family: ${theme.typography.fontFamily.secondary};
  z-index: 2;
  display: none;

  @media (max-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;

// Intro Section with elegant typography
const IntroSection = styled.section`
  padding: clamp(2rem, 5vw, 5rem) clamp(1rem, 3vw, 2rem);
  text-align: center;
  max-width: 1000px;
  margin: 0 auto;
  position: relative;

  h2 {
    font-size: clamp(1.8rem, 3vw, 2.5rem);
    color: #5D4E42;
    font-weight: 300;
    letter-spacing: 0.1em;
    margin-bottom: ${theme.spacing.xl};
    font-family: ${theme.typography.fontFamily.secondary};
  }

  p {
    font-size: clamp(1rem, 1.4vw, 1.15rem);
    line-height: 2;
    color: #7A6B60;
    font-weight: 300;
    max-width: 800px;
    margin: 0 auto;
  }
`;

// Image Divider Section
const ImageDivider = styled.section`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  max-height: 400px;

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    max-height: none;
  }
`;

const DividerImage = styled.button.attrs({ type: 'button', 'aria-haspopup': 'dialog' })<{ $hideOnMobile?: boolean }>`
  display: block;
  position: relative;
  height: 400px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.5s ease;

  &:hover {
    img {
      transform: scale(1.05);
    }
  }

  img {
    transition: transform 0.5s ease;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    height: 300px;
    display: ${props => props.$hideOnMobile ? 'none' : 'block'};
  }
`;

// Services Section - Split Layout
const ServicesSection = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
  width: 100%;

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    min-height: auto;
  }
`;

const ServicesImageSide = styled.button.attrs({ type: 'button', 'aria-haspopup': 'dialog' })`
  display: block;
  position: relative;
  min-height: 100vh;
  overflow: hidden;

  img {
    object-fit: cover;
    width: 100%;
    height: 100%;
    object-position: center center;
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    min-height: 60vh;
    order: -1;
  }
`;

const ServicesContentSide = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: ${theme.spacing['4xl']};
  background: linear-gradient(135deg, #FDF8F5 0%, #F5EDE8 100%);

  @media (max-width: ${theme.breakpoints.lg}) {
    padding: ${theme.spacing['3xl']} ${theme.spacing['2xl']};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing['2xl']} ${theme.spacing.lg};
  }
`;

const ServicesHeader = styled.div`
  margin-bottom: ${theme.spacing['3xl']};

  h2 {
    font-size: clamp(2rem, 3.5vw, 2.8rem);
    color: #5D4E42;
    font-weight: 300;
    letter-spacing: 0.1em;
    margin-bottom: ${theme.spacing.lg};
    font-family: ${theme.typography.fontFamily.secondary};
    text-transform: uppercase;
  }

  p {
    color: #7A6B60;
    font-size: 1.1rem;
    line-height: 1.8;
    max-width: 500px;
  }
`;

const PricingCard = styled.div`
  background: white;
  border-radius: 24px;
  padding: clamp(1.25rem, 4vw, 3rem);
  box-shadow: 0 15px 50px rgba(93, 78, 66, 0.1);
  margin-bottom: ${theme.spacing['2xl']};
`;

const PricingHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.xl};
  padding-bottom: ${theme.spacing.xl};
  border-bottom: 1px solid #E8DDD6;

  h3 {
    font-size: 1.6rem;
    color: #5D4E42;
    font-weight: 400;
    font-family: ${theme.typography.fontFamily.secondary};
    letter-spacing: 0.05em;
  }

  .price {
    font-size: 2.2rem;
    color: #805B3F;
    font-weight: 300;
    font-family: ${theme.typography.fontFamily.secondary};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${theme.spacing.md};
  }
`;

const IncludesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 ${theme.spacing.xl};
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const IncludesItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: ${theme.spacing.md};
  color: #5D4E42;
  font-size: 1rem;
  line-height: 1.5;

  &::before {
    content: '';
    width: 20px;
    height: 20px;
    min-width: 20px;
    background: #D4A682;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 2px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'%3E%3C/polyline%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: center;
  }
`;

const AddOnsSection = styled.div`
  margin-top: ${theme.spacing.xl};
  padding-top: ${theme.spacing.xl};
  border-top: 1px solid #E8DDD6;

  h4 {
    font-size: 1.1rem;
    color: #5D4E42;
    font-weight: 500;
    margin-bottom: ${theme.spacing.lg};
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
`;

const AddOnsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

const AddOnItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #7A6B60;
  font-size: 0.95rem;
  padding: ${theme.spacing.sm} 0;

  span:first-child {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};

    &::before {
      content: '+';
      color: #805B3F;
      font-weight: 600;
      font-size: 1.1rem;
    }
  }

  span:last-child {
    color: #805B3F;
    font-weight: 500;
  }
`;

const BookButton = styled.button`
  background: linear-gradient(135deg, #D4A682 0%, #C49A76 100%);
  color: #302219;
  padding: ${theme.spacing.lg} ${theme.spacing['2xl']};
  font-size: 1.1rem;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.4s ease;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  border-radius: 50px;
  width: 100%;
  margin-top: ${theme.spacing.xl};
  box-shadow: 0 8px 25px rgba(212, 166, 130, 0.35);

  &:hover {
    background: linear-gradient(135deg, #C49A76 0%, #B08A66 100%);
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(212, 166, 130, 0.45);
  }
`;

const SectionTitle = styled.h2`
  font-size: clamp(1.8rem, 3vw, 2.5rem);
  color: #5D4E42;
  text-align: center;
  margin-bottom: ${theme.spacing.lg};
  font-weight: 300;
  letter-spacing: 0.15em;
  font-family: ${theme.typography.fontFamily.secondary};
  position: relative;

  &::after {
    content: '';
    display: block;
    width: 80px;
    height: 2px;
    background: linear-gradient(90deg, transparent, #D4A682, transparent);
    margin: ${theme.spacing.lg} auto 0;
  }
`;

const SectionSubtitle = styled.p`
  text-align: center;
  color: #7A6B60;
  font-size: clamp(1rem, 1.4vw, 1.1rem);
  max-width: 700px;
  margin: 0 auto ${theme.spacing['3xl']};
  line-height: 1.8;
  font-weight: 300;
`;

// Session Types Section
const SessionTypesSection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing['2xl']};
  background: #5D4E42;
  color: white;
`;

const SessionTypesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${theme.spacing['2xl']};
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.xl};
  }
`;

const SessionTypeCard = styled.div`
  text-align: center;
  padding: ${theme.spacing['2xl']};

  .icon {
    font-size: 1.5rem;
    margin-bottom: ${theme.spacing.xl};
    width: 60px;
    height: 60px;
    border: 2px solid #D4A682;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: auto;
    margin-right: auto;
    color: #D4A682;
    font-family: ${theme.typography.fontFamily.secondary};
  }

  h3 {
    font-size: 1.4rem;
    margin-bottom: ${theme.spacing.lg};
    font-weight: 400;
    letter-spacing: 0.1em;
    font-family: ${theme.typography.fontFamily.secondary};
    color: #F5EDE8;
  }

  p {
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.8;
    font-size: 0.95rem;
  }
`;

// Gallery Preview Section
const GallerySection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing['2xl']};
  background: #FDF8F5;
  text-align: center;
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: auto;
  gap: ${theme.spacing.md};
  max-width: 1400px;
  margin: 0 auto ${theme.spacing['3xl']};

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const GalleryImage = styled.button.attrs({ type: 'button', 'aria-haspopup': 'dialog' })<{ $span?: string }>`
  display: block;
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  cursor: pointer;
  grid-column: ${props => props.$span || 'span 1'};
  transition: all 0.4s ease;

  &:hover {
    transform: scale(1.02);
    z-index: 1;

    img {
      transform: scale(1.1);
    }
  }

  img {
    transition: transform 0.5s ease;
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-column: span 1;
  }
`;

const ViewGalleryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing.md};
  background: transparent;
  color: #5D4E42;
  padding: ${theme.spacing.lg} ${theme.spacing['2xl']};
  font-size: 1.1rem;
  font-weight: 400;
  text-decoration: none;
  border: 2px solid #D4A682;
  border-radius: 50px;
  transition: all 0.3s ease;
  letter-spacing: 0.1em;

  &:hover {
    background: #D4A682;
    color: #302219;
  }

  &::after {
    content: '→';
    font-size: 1.3rem;
  }
`;

// FAQ Section
const FAQSection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing['2xl']};
  background: linear-gradient(180deg, #F5EDE8 0%, #FDF8F5 100%);
`;

const FAQGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${theme.spacing.xl};
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const FAQItem = styled.div`
  background: white;
  padding: ${theme.spacing['2xl']};
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(93, 78, 66, 0.05);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(93, 78, 66, 0.1);
  }

  h3 {
    color: #5D4E42;
    font-size: 1.15rem;
    margin-bottom: ${theme.spacing.md};
    font-weight: 500;
    font-family: ${theme.typography.fontFamily.poppins};
  }

  p {
    color: #7A6B60;
    line-height: 1.7;
    font-size: 0.95rem;
  }
`;

// Contact/Booking Section
const BookingSection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing['2xl']};
  background: #5D4E42;
  color: white;
  text-align: center;
`;

const BookingContent = styled.div`
  max-width: 800px;
  margin: 0 auto;

  h2 {
    font-size: clamp(1.8rem, 3vw, 2.5rem);
    font-weight: 300;
    letter-spacing: 0.1em;
    margin-bottom: ${theme.spacing.xl};
    font-family: ${theme.typography.fontFamily.secondary};
    color: #F5EDE8;
  }

  p {
    color: rgba(255, 255, 255, 0.8);
    font-size: 1.1rem;
    line-height: 1.8;
    margin-bottom: ${theme.spacing['2xl']};
  }
`;

// Process Section
const ProcessSection = styled.section`
  padding: ${theme.spacing['4xl']} ${theme.spacing['2xl']};
  background: #FDF8F5;
`;

const ProcessGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${theme.spacing.xl};
  max-width: 1200px;
  margin: 0 auto;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 50px;
    left: 10%;
    right: 10%;
    height: 2px;
    background: linear-gradient(90deg, transparent, #D4A682, transparent);
    z-index: 0;

    @media (max-width: ${theme.breakpoints.md}) {
      display: none;
    }
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const ProcessStep = styled.div`
  text-align: center;
  position: relative;
  z-index: 1;
`;

const StepNumber = styled.div`
  width: 100px;
  height: 100px;
  background: white;
  border: 3px solid #D4A682;
  color: #805B3F;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: 300;
  margin: 0 auto ${theme.spacing.xl};
  font-family: ${theme.typography.fontFamily.secondary};
`;

const StepContent = styled.div`
  h3 {
    color: #5D4E42;
    font-size: 1.2rem;
    margin-bottom: ${theme.spacing.md};
    font-weight: 400;
    letter-spacing: 0.05em;
  }

  p {
    color: #7A6B60;
    font-size: 0.95rem;
    line-height: 1.7;
  }
`;

// Footer Section
const Footer = styled.footer`
  background: #3D342D;
  color: white;
  padding: ${theme.spacing['3xl']} ${theme.spacing.xl};
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
  gap: ${theme.spacing['2xl']};

  h3 {
    font-size: 1.2rem;
    margin-bottom: ${theme.spacing.xl};
    color: #D4A682;
    font-family: ${theme.typography.fontFamily.secondary};
    font-weight: 400;
    letter-spacing: 0.05em;
  }

  p {
    line-height: 1.7;
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.95rem;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    margin-bottom: ${theme.spacing.md};
    color: rgba(255, 255, 255, 0.8);
  }

  a {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #D4A682;
    }
  }
`;

// Form Section
const FormSection = styled.section`
  width: 100%;
`;

const FormImageBanner = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  overflow: hidden;

  img {
    object-fit: cover;
    width: 100%;
    height: 100%;
    object-position: center center;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    height: 300px;
  }
`;

const FormContentArea = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: ${theme.spacing['4xl']} ${theme.spacing['2xl']};
  background: linear-gradient(180deg, #5D4E42 0%, #4A3F35 100%);
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A682' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    opacity: 0.5;
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    padding: ${theme.spacing['3xl']} ${theme.spacing['2xl']};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing['2xl']} ${theme.spacing.lg};
  }
`;

const FormWrapper = styled.div`
  width: 100%;
  min-width: 0;
  max-width: 900px;
  margin: 0 auto;
  background: white;
  border-radius: 32px;
  padding: ${theme.spacing['3xl']} ${theme.spacing['4xl']};
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.25);
  position: relative;
  z-index: 1;

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing['2xl']} ${theme.spacing.xl};
    border-radius: 24px;
  }
`;

const FormHeader = styled.div`
  text-align: center;
  margin-bottom: ${theme.spacing['3xl']};

  h3 {
    font-size: clamp(1.6rem, 2.5vw, 2rem);
    color: #5D4E42;
    font-weight: 300;
    letter-spacing: 0.08em;
    margin-bottom: ${theme.spacing.md};
    font-family: ${theme.typography.fontFamily.secondary};
  }

  p {
    color: #7A6B60;
    font-size: 1rem;
    line-height: 1.7;
  }
`;

// Inline Form Styles
const InlineForm = styled.form`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${theme.spacing.xl} ${theme.spacing['2xl']};

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.lg};
  }
`;

const FormGroup = styled.div<{ $fullWidth?: boolean }>`
  min-width: 0;
  grid-column: ${props => props.$fullWidth ? 'span 2' : 'span 1'};
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  position: relative;

  @media (max-width: ${theme.breakpoints.md}) {
    grid-column: span 1;
  }
`;

const FormLabel = styled.label`
  font-size: 0.85rem;
  color: #5D4E42;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: ${theme.spacing.xs};
`;

const FormInput = styled.input`
  width: 100%;
  min-width: 0;
  padding: ${theme.spacing.lg} ${theme.spacing.xl};
  border: none;
  border-bottom: 2px solid #8A7869;
  border-radius: 0;
  font-size: 1.05rem;
  color: #5D4E42;
  background: transparent;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-bottom-color: #5D4E42;
    background: rgba(212, 166, 130, 0.03);
  }

  &::placeholder {
    color: #7A6B60;
    opacity: 1;
    font-style: italic;
  }
`;

const FormTextArea = styled.textarea`
  width: 100%;
  min-width: 0;
  padding: ${theme.spacing.lg} ${theme.spacing.xl};
  border: 2px solid #8A7869;
  border-radius: 16px;
  font-size: 1.05rem;
  color: #5D4E42;
  background: #FDFBFA;
  min-height: 180px;
  resize: vertical;
  font-family: inherit;
  transition: all 0.3s ease;
  line-height: 1.6;

  &:focus {
    outline: none;
    border-color: #5D4E42;
    background: white;
    box-shadow: 0 0 0 4px rgba(212, 166, 130, 0.1);
  }

  &::placeholder {
    color: #7A6B60;
    opacity: 1;
    font-style: italic;
  }
`;

const FormSelect = styled.select`
  width: 100%;
  min-width: 0;
  padding: ${theme.spacing.lg} ${theme.spacing.xl};
  border: none;
  border-bottom: 2px solid #8A7869;
  border-radius: 0;
  font-size: 1.05rem;
  color: #5D4E42;
  background: transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23D4A682' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right ${theme.spacing.md} center;
  background-size: 20px;
  padding-right: ${theme.spacing['3xl']};

  &:focus {
    outline: none;
    border-bottom-color: #5D4E42;
    background-color: rgba(212, 166, 130, 0.03);
  }

  option {
    padding: ${theme.spacing.md};
  }
`;

const FormDivider = styled.div`
  grid-column: span 2;
  height: 1px;
  background: linear-gradient(90deg, transparent, #E8DDD6, transparent);
  margin: ${theme.spacing.md} 0;

  @media (max-width: ${theme.breakpoints.md}) {
    grid-column: span 1;
  }
`;

const SubmitButton = styled.button`
  grid-column: span 2;
  background: linear-gradient(135deg, #D4A682 0%, #C49A76 100%);
  color: #302219;
  padding: ${theme.spacing.xl} ${theme.spacing['2xl']};
  font-size: 1.15rem;
  font-weight: 500;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.4s ease;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-top: ${theme.spacing.xl};
  box-shadow: 0 8px 25px rgba(212, 166, 130, 0.35);

  &:hover {
    background: linear-gradient(135deg, #C49A76 0%, #B08A66 100%);
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(212, 166, 130, 0.45);
  }

  &:disabled {
    background: #B5A99F;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    grid-column: span 1;
    padding: ${theme.spacing.lg} ${theme.spacing.xl};
  }
`;

const StatusMessage = styled.div<{ $type: 'success' | 'error' }>`
  grid-column: span 2;
  padding: ${theme.spacing.xl};
  border-radius: 16px;
  text-align: center;
  font-weight: 500;
  font-size: 1.05rem;
  background: ${props => props.$type === 'success' 
    ? 'linear-gradient(135deg, rgba(76, 175, 80, 0.1) 0%, rgba(76, 175, 80, 0.05) 100%)' 
    : 'linear-gradient(135deg, rgba(244, 67, 54, 0.1) 0%, rgba(244, 67, 54, 0.05) 100%)'};
  color: ${props => props.$type === 'success' ? '#2E7D32' : '#C62828'};
  border: 2px solid ${props => props.$type === 'success' ? 'rgba(76, 175, 80, 0.3)' : 'rgba(244, 67, 54, 0.3)'};

  @media (max-width: ${theme.breakpoints.md}) {
    grid-column: span 1;
  }
`;

export default function FamilyMaternityPage() {
  const { t, locale } = useTranslation();
  const f = (key: string) => t(`photographyContent.family.${key}`);
  const c = (key: string) => t(`photographyContent.common.${key}`);
  const localizedForm = useLocalizedForm();
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_BABY_FAMILY_ID;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string>();
  const [selectedImage, setSelectedImage] = useState<string>();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    sessionType: '',
    date: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error'; messageKey: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const scrollToBooking = () => {
    const element = document.getElementById('booking-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!localizedForm.validate()) return;
    if (!formspreeId) {
      setFormStatus({ type: 'error', messageKey: 'unavailable' });
      return;
    }
    setIsSubmitting(true);
    setFormStatus(null);

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...formData, service: 'baby-family' }),
      });
      if (!response.ok) throw new Error('Submission not accepted');
      
      setFormStatus({
        type: 'success',
        messageKey: 'success'
      });
      localizedForm.resetValidation();
      setFormData({
        name: '',
        email: '',
        phone: '',
        sessionType: '',
        date: '',
        message: ''
      });
    } catch (error) {
      setFormStatus({
        type: 'error',
        messageKey: 'failed'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const sessionTypes = [
    {
      icon: '🤍',
      title: f('maternity'),
      description: f('maternityDescription')
    },
    {
      icon: '🤍',
      title: f('newborn'),
      description: f('newbornDescription')
    },
    {
      icon: '🤍',
      title: f('family'),
      description: f('familyDescription')
    }
  ];

  const faqs = [
    {
      question: f('faqMaternity'),
      answer: f('faqMaternityAnswer')
    },
    {
      question: f('faqBaby'),
      answer: f('faqBabyAnswer')
    },
    {
      question: f('faqWear'),
      answer: f('faqWearAnswer')
    },
    {
      question: f('faqHome'),
      answer: f('faqHomeAnswer')
    },
    {
      question: f('faqDelivery'),
      answer: f('faqDeliveryAnswer')
    },
    {
      question: f('faqPrint'),
      answer: f('faqPrintAnswer')
    }
  ];

  const processSteps = [
    { number: '01', title: f('inquiry'), description: f('inquiryDescription') },
    { number: '02', title: f('consultation'), description: f('consultationDescription') },
    { number: '03', title: f('sessionDay'), description: f('sessionDayDescription') },
    { number: '04', title: f('galleryDelivery'), description: f('galleryDeliveryDescription') }
  ];

  const emailLabels: Record<keyof typeof formData, string> = {
    name: f('name'), email: f('email'), phone: c('phone'),
    sessionType: f('sessionType'), date: c('date'), message: f('details'),
  };
  const sessionLabels: Record<string, string> = {
    maternity: f('maternitySession'), newborn: f('newbornSession'), family: f('familySession'),
    milestone: f('milestoneSession'), other: f('otherSession'),
  };
  const emailBody = Object.entries(formData).map(([field, value]) => {
    let displayValue = field === 'sessionType' ? sessionLabels[value] || value : value;
    if (field === 'date' && value) {
      displayValue = formatInquiryDate(value, locale);
    }
    return `${emailLabels[field as keyof typeof formData]}: ${displayValue}`;
  }).join('\n');

  return (
    <PageContainer>
      <Hero>
        <HeroImageSide>
          <PhotographyNav appearance="overlay" />
          <ProtectedImage
            src="/images/family/baby/A7T03164.webp"
            alt={f('heroAlt')}
            fill
            style={{ objectFit: 'cover' }}
            quality={100}
            priority
          />
        </HeroImageSide>
        <HeroContentSide>
          <HeroTextContent>
            <h1>{f('title')}</h1>
            <p>
              {f('hero')}
            </p>
            <HeroButton onClick={scrollToBooking}>
              {c('book')}
            </HeroButton>
          </HeroTextContent>
        </HeroContentSide>
      </Hero>

      <IntroSection>
        <h2>{f('introTitle')}</h2>
        <p>
          {f('intro')}
        </p>
      </IntroSection>

      <ServiceGuide service="family" />

      <ImageDivider>
        <DividerImage onClick={() => setSelectedImage('/images/family/baby/A7T02053-2.webp')}>
          <ProtectedImage
            src="/images/family/baby/A7T02053-2.webp"
            alt={f('portrait')}
            fill
            style={{ objectFit: 'cover' }}
            quality={90}
          />
        </DividerImage>
        <DividerImage onClick={() => setSelectedImage('/images/family/baby/A7T02669-2.webp')}>
          <ProtectedImage
            src="/images/family/baby/A7T02669-2.webp"
            alt={f('babyPhoto')}
            fill
            style={{ objectFit: 'cover' }}
            quality={90}
          />
        </DividerImage>
        <DividerImage onClick={() => setSelectedImage('/images/family/baby/A7T02099-2.webp')}>
          <ProtectedImage
            src="/images/family/baby/A7T02099-2.webp"
            alt={f('babyPhoto')}
            fill
            style={{ objectFit: 'cover' }}
            quality={90}
          />
        </DividerImage>
      </ImageDivider>

      <ServicesSection>
        <ServicesImageSide 
          onClick={() => setSelectedImage('/images/family/baby/A7T02606copy.webp')}
          style={{ padding: '8rem', background: '#F5EDE8' }}
        >
          <ProtectedImage
            src="/images/family/baby/A7T02606copy.webp"
            alt={f('sessionAlt')}
            fill
            style={{ objectFit: 'contain' }}
            quality={90}
          />
        </ServicesImageSide>
        <ServicesContentSide>
          <ServicesHeader>
            <h2>{f('sessions')}</h2>
            <p>{f('sessionsIntro')}</p>
          </ServicesHeader>
          <PricingCard>
            <PricingHeader>
              <h3>{f('package')}</h3>
              <span className="price">$350</span>
            </PricingHeader>
            <IncludesList>
              <IncludesItem>{f('duration')}</IncludesItem>
              <IncludesItem>{f('location')}</IncludesItem>
              <IncludesItem>{f('editing')}</IncludesItem>
              <IncludesItem>{f('images')}</IncludesItem>
              <IncludesItem>{f('privateGallery')}</IncludesItem>
              <IncludesItem>{f('release')}</IncludesItem>
              <IncludesItem>{f('styling')}</IncludesItem>
              <IncludesItem>{f('partner')}</IncludesItem>
            </IncludesList>
            <AddOnsSection>
              <h4>{f('addOns')}</h4>
              <AddOnsList>
                <AddOnItem><span>{f('extraImages')}</span><span>{f('perImage')}</span></AddOnItem>
                <AddOnItem><span>{f('rush')}</span><span>$75</span></AddOnItem>
                <AddOnItem><span>{f('album')}</span><span>$200</span></AddOnItem>
                <AddOnItem><span>{f('canvas')}</span><span>{f('from150')}</span></AddOnItem>
              </AddOnsList>
            </AddOnsSection>
            <BookButton onClick={scrollToBooking}>{c('book')}</BookButton>
          </PricingCard>
          <PhotographyTerms service="family" />
        </ServicesContentSide>
      </ServicesSection>

      <SessionTypesSection>
        <SectionTitle style={{ color: '#F5EDE8' }}>{f('what')}</SectionTitle>
        <SessionTypesGrid>
          {sessionTypes.map((type, index) => (
            <SessionTypeCard key={index}>
              <div className="icon">{type.icon}</div>
              <h3>{type.title}</h3>
              <p>{type.description}</p>
            </SessionTypeCard>
          ))}
        </SessionTypesGrid>
      </SessionTypesSection>

      <GallerySection>
        <SectionTitle>{c('collection')}</SectionTitle>
        <SectionSubtitle>
          {f('galleryIntro')}
        </SectionSubtitle>
        <GalleryGrid>
          <GalleryImage $span="span 2" onClick={() => setSelectedImage('/images/family/baby/A7T02791-2.webp')}>
            <ProtectedImage
              src="/images/family/baby/A7T02791-2.webp"
              alt={f('moment')}
              fill
              style={{ objectFit: 'cover' }}
              quality={85}
            />
          </GalleryImage>
          <GalleryImage onClick={() => setSelectedImage('/images/family/baby/A7T03261.webp')}>
            <ProtectedImage
              src="/images/family/baby/A7T03261.webp"
              alt={f('babyPortrait')}
              fill
              style={{ objectFit: 'cover' }}
              quality={85}
            />
          </GalleryImage>
          <GalleryImage onClick={() => setSelectedImage('/images/family/baby/A7T02760-3.webp')}>
            <ProtectedImage
              src="/images/family/baby/A7T02760-3.webp"
              alt={f('maternityPhoto')}
              fill
              style={{ objectFit: 'cover' }}
              quality={85}
            />
          </GalleryImage>
          <GalleryImage onClick={() => setSelectedImage('/images/family/baby/A7T03180copy.webp')}>
            <ProtectedImage
              src="/images/family/baby/A7T03180copy.webp"
              alt={f('newbornAlt')}
              fill
              style={{ objectFit: 'cover' }}
              quality={85}
            />
          </GalleryImage>
          <GalleryImage onClick={() => setSelectedImage('/images/family/baby/A7T02513-2.webp')}>
            <ProtectedImage
              src="/images/family/baby/A7T02513-2.webp"
              alt={f('portrait')}
              fill
              style={{ objectFit: 'cover' }}
              quality={85}
            />
          </GalleryImage>
          <GalleryImage $span="span 2" onClick={() => setSelectedImage('/images/family/baby/A7T02747-2.webp')}>
            <ProtectedImage
              src="/images/family/baby/A7T02747-2.webp"
              alt={f('milestoneAlt')}
              fill
              style={{ objectFit: 'cover' }}
              quality={85}
            />
          </GalleryImage>
        </GalleryGrid>
        <ViewGalleryButton href="/photography/family-maternity/gallery">
          {c('gallery')}
        </ViewGalleryButton>
      </GallerySection>



      <ProcessSection>
        <SectionTitle>{f('experience')}</SectionTitle>
        <SectionSubtitle>
          {f('experienceIntro')}
        </SectionSubtitle>
        <ProcessGrid>
          {processSteps.map((step, index) => (
            <ProcessStep key={index}>
              <StepNumber>{step.number}</StepNumber>
              <StepContent>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </StepContent>
            </ProcessStep>
          ))}
        </ProcessGrid>
      </ProcessSection>

      <FAQSection>
        <SectionTitle>{f('questions')}</SectionTitle>
        <SectionSubtitle>
          {f('questionsIntro')}
        </SectionSubtitle>
        <FAQGrid>
          {faqs.map((faq, index) => (
            <FAQItem key={index}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </FAQItem>
          ))}
        </FAQGrid>
      </FAQSection>

      <FormSection id="booking-section">
        <FormContentArea>
          <FormWrapper>
            <FormHeader>
              <h3>{c('book')}</h3>
              <p>{f('formIntro')}</p>
            </FormHeader>
            {(!formspreeId || formStatus?.type === 'error') && (
              <p>
                {c('emailInquiry')}
                <a href={`mailto:bycamilalonart@gmail.com?subject=${encodeURIComponent(f('emailSubject'))}&body=${encodeURIComponent(emailBody)}`}>bycamilalonart@gmail.com</a>
              </p>
            )}
            <InlineForm ref={localizedForm.formRef} onSubmit={handleFormSubmit} onInput={localizedForm.onInput} onInvalid={localizedForm.onInvalid} onReset={localizedForm.onReset} aria-busy={isSubmitting} noValidate>
              <FormValidationSummary {...localizedForm.summaryProps} />
              {formStatus && (
                <StatusMessage role={formStatus.type === 'error' ? 'alert' : 'status'} $type={formStatus.type}>
                  {c(formStatus.messageKey)}
                </StatusMessage>
              )}
              
              <FormGroup>
              <FormLabel htmlFor="name">{f('name')}</FormLabel>
              <FormInput
                type="text"
                id="name"
                autoComplete="name"
                disabled={isSubmitting}
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                placeholder={f('namePlaceholder')}
                required
              />
            </FormGroup>

            <FormGroup>
              <FormLabel htmlFor="email">{f('email')}</FormLabel>
              <FormInput
                type="email"
                id="email"
                autoComplete="email"
                disabled={isSubmitting}
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                placeholder={f('emailPlaceholder')}
                required
              />
            </FormGroup>

            <FormGroup>
              <FormLabel htmlFor="phone">{c('phone')}</FormLabel>
              <FormInput
                type="tel"
                id="phone"
                autoComplete="tel"
                disabled={isSubmitting}
                name="phone"
                value={formData.phone}
                onChange={handleFormChange}
                placeholder="(555) 123-4567"
              />
            </FormGroup>

            <FormGroup>
              <FormLabel htmlFor="sessionType">{f('sessionType')}</FormLabel>
              <FormSelect
                id="sessionType"
                disabled={isSubmitting}
                name="sessionType"
                value={formData.sessionType}
                onChange={handleFormChange}
                required
              >
                <option value="">{f('selectSession')}</option>
                <option value="maternity">{f('maternitySession')}</option>
                <option value="newborn">{f('newbornSession')}</option>
                <option value="family">{f('familySession')}</option>
                <option value="milestone">{f('milestoneSession')}</option>
                <option value="other">{f('otherSession')}</option>
              </FormSelect>
            </FormGroup>

            <FormGroup>
              <FormLabel htmlFor="date">{c('date')}</FormLabel>
              <FormInput
                type="date"
                id="date"
                disabled={isSubmitting}
                name="date"
                value={formData.date}
                onChange={handleFormChange}
              />
            </FormGroup>

            <FormDivider />

            <FormGroup $fullWidth>
              <FormLabel htmlFor="message">{f('details')}</FormLabel>
              <FormTextArea
                id="message"
                disabled={isSubmitting}
                name="message"
                value={formData.message}
                onChange={handleFormChange}
                placeholder={f('detailsPlaceholder')}
                required
              />
            </FormGroup>

            <SubmitButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? f('sending') : c('send')}
            </SubmitButton>
          </InlineForm>
        </FormWrapper>
        </FormContentArea>
      </FormSection>

      <Footer>
        <FooterContent>
          <div>
            <h3>{f('title')}</h3>
            <p>
              {f('about')}
            </p>
          </div>
          <div>
            <h3>{c('contact')}</h3>
            <ul>
              <li>Vancouver, BC</li>
              <li>(672) 338-9307</li>
              <li><a href="mailto:bycamilalonart@gmail.com">bycamilalonart@gmail.com</a></li>
            </ul>
          </div>
          <div>
            <h3>{f('quickLinks')}</h3>
            <ul>
              <li><Link href="/photography/family-maternity/gallery">{c('viewGallery')}</Link></li>
              <li><Link href="/photography/pets">{t('photography.pets.title')}</Link></li>
              <li><Link href="/photography/wedding-couples">{f('weddingLink')}</Link></li>
            </ul>
          </div>
        </FooterContent>
      </Footer>

      {selectedImage && (
        <ImageModal
          isOpen={!!selectedImage}
          onClose={() => setSelectedImage(undefined)}
          src={selectedImage}
          alt={c('fullImage')}
        />
      )}
    </PageContainer>
  );
}
