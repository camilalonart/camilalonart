'use client';

import React from 'react';
import ArtExpNav from "@/components/artExperiences/ArtExpNav";
import HeroSection from "@/components/artExperiences/HeroSection";
import ThreeCardsSection from "@/components/artExperiences/ThreeCardsSection";
import UpcomingEventsSection from "@/components/artExperiences/UpcomingEventsSection";
import EventTypesSection from "@/components/artExperiences/EventTypesSection";
import YouAndIPaintSection from "@/components/artExperiences/YouAndIPaintSection";
import ArtExpFooter from "@/components/artExperiences/ArtExpFooter";
import PrivateGatheringInvitation from '@/components/artExperiences/PrivateGatheringInvitation';

export default function ArtExperiencesPage() {
  return (
    <>
      <ArtExpNav />
      <HeroSection />
      <ThreeCardsSection />
      <UpcomingEventsSection />
      <EventTypesSection />
      <YouAndIPaintSection />
      <PrivateGatheringInvitation />
      <ArtExpFooter />
    </>
  );
}
