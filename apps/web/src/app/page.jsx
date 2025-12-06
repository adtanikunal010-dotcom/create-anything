"use client";

import { HeroSection } from "@/components/HeroSection/HeroSection";
import { VisionSection } from "@/components/VisionSection/VisionSection";
import { AgendaSection } from "@/components/AgendaSection/AgendaSection";
import { TimelineSection } from "@/components/TimelineSection/TimelineSection";
import { PortraitGoalsSection } from "@/components/PortraitGoalsSection/PortraitGoalsSection";
import { GoalsSection } from "@/components/GoalsSection/GoalsSection";
import { ContactFormSection } from "@/components/ContactFormSection/ContactFormSection";
import { Footer } from "@/components/Footer/Footer";

export default function CampaignPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      <HeroSection />
      <VisionSection />
      <AgendaSection />
      <TimelineSection />
      <PortraitGoalsSection />
      <GoalsSection />
      <ContactFormSection />
      <Footer />
    </div>
  );
}
