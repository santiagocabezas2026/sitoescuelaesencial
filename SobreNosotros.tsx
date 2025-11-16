import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AIAssistantModal from "@/components/AIAssistantModal";
import { Award, Users, Sparkles } from "lucide-react";

export default function SobreNosotros() {
  const [aiModalOpen, setAiModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onAIAssistantClick={() => setAiModalOpen(true)} />
      <main className="flex-1">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 py-20">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Sobre Nosotros
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              AUM es una institución líder en educación continua, comprometida con la excelencia 
              académica y la innovación tecnológica.
            </p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="py-16">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Nuestra Misión</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  Transformar vidas a través de la educación de calidad, proporcionando programas 
                  innovadores que preparan a profesionales para los desafíos del futuro.
                </p>
                <p className="text-lg text-muted-foreground">
                  Combinamos la experiencia académica con tecnología de vanguardia para ofrecer 
                  una experiencia de aprendizaje única y personalizada.
                </p>
              </div>
              <div>
                <img
                  src="/images/students-learning.jpg"
                  alt="Estudiantes aprendiendo"
                  className="rounded-lg shadow-lg w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="py-16 bg-muted/30">
          <div className="container">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Nuestros Valores
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Excelencia</h3>
                <p className="text-muted-foreground">
                  Nos comprometemos con los más altos estándares de calidad en todos nuestros programas.
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-4">
                  <Sparkles className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Innovación</h3>
                <p className="text-muted-foreground">
                  Integramos tecnología de vanguardia para ofrecer experiencias de aprendizaje únicas.
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Comunidad</h3>
                <p className="text-muted-foreground">
                  Fomentamos una comunidad de aprendizaje colaborativa y de apoyo mutuo.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="py-16">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <div className="text-muted-foreground">Años de Experiencia</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Graduados</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Programas</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">95%</div>
                <div className="text-muted-foreground">Satisfacción</div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <AIAssistantModal open={aiModalOpen} onOpenChange={setAiModalOpen} />
    </div>
  );
}
