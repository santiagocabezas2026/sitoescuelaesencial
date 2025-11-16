import { useState } from "react";
import Header from "@/components/Header";
import ProgramsSection from "@/components/ProgramsSection";
import Footer from "@/components/Footer";
import AIAssistantModal from "@/components/AIAssistantModal";

export default function Programas() {
  const [aiModalOpen, setAiModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onAIAssistantClick={() => setAiModalOpen(true)} />
      <main className="flex-1">
        <div className="bg-muted/50 py-12">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Todos los Programas
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explora nuestro catálogo completo de programas de educación continua
            </p>
          </div>
        </div>
        <ProgramsSection />
      </main>
      <Footer />
      <AIAssistantModal open={aiModalOpen} onOpenChange={setAiModalOpen} />
    </div>
  );
}
