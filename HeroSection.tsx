import { Button } from "./ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function HeroSection() {
  const { ref: contentRef, isInView: contentInView } = useInView({ threshold: 0.3 });

  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-students.jpg"
          alt="Estudiantes aprendiendo"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div ref={contentRef} className="container relative z-10 py-20">
        <div className={`max-w-3xl ${contentInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {/* Breadcrumbs */}
          <nav className={`mb-6 text-sm text-white/80 ${contentInView ? 'animate-fade-in-down' : 'opacity-0'}`}>
            <Link href="/" className="hover:text-white transition-colors">
              Inicio
            </Link>
          </nav>

          {/* Main Heading */}
          <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight ${contentInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Eleva tu Carrera.{" "}
            <span className="text-primary">Transforma tu Futuro.</span>
          </h1>

          {/* Subtitle */}
          <p className={`text-lg md:text-xl text-white/90 mb-8 max-w-2xl ${contentInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Programas de educación continua diseñados para profesionales que buscan 
            excelencia e innovación. Aprende con expertos y alcanza tus metas.
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 ${contentInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <Link href="/programas">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                Explorar Programas
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/sobre-nosotros">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-foreground"
              >
                Conoce más sobre AUM
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className={`mt-12 grid grid-cols-3 gap-6 max-w-xl ${contentInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div>
              <div className="text-3xl font-bold text-primary">500+</div>
              <div className="text-sm text-white/80">Graduados</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">50+</div>
              <div className="text-sm text-white/80">Programas</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">95%</div>
              <div className="text-sm text-white/80">Satisfacción</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
