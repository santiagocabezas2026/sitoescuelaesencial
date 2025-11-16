import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProgramsSection from "@/components/ProgramsSection";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import Footer from "@/components/Footer";
import AIAssistantModal from "@/components/AIAssistantModal";

export default function Home() {
  const [aiModalOpen, setAiModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onAIAssistantClick={() => setAiModalOpen(true)} />
      <main className="flex-1">
        <HeroSection />
        <ProgramsSection />
        <TestimonialsCarousel />
      </main>
      <Footer />
      <AIAssistantModal open={aiModalOpen} onOpenChange={setAiModalOpen} />
    </div>
  );
}
