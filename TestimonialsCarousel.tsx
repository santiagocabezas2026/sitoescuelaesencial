import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "./ui/button";
import { useInView } from "@/hooks/useInView";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  program: string;
  image: string;
  rating: number;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "María García",
    role: "Ingeniera de Software",
    program: "Desarrollo Web Full Stack",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    rating: 5,
    text: "El programa de Desarrollo Web Full Stack fue transformador para mi carrera. Los instructores son expertos en la industria y el contenido está completamente actualizado. Conseguí un trabajo mejor pagado 3 meses después de graduarme. Altamente recomendado."
  },
  {
    id: "t2",
    name: "Carlos López",
    role: "Gerente de Proyectos",
    program: "Gestión de Proyectos Agiles",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    rating: 5,
    text: "Excelente programa. La metodología ágil que aprendí aquí me permitió mejorar significativamente la productividad de mi equipo. Los ejercicios prácticos fueron muy valiosos y aplicables inmediatamente en mi trabajo diario."
  },
  {
    id: "t3",
    name: "Ana Martínez",
    role: "Analista de Datos",
    program: "Ciencia de Datos con Python",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    rating: 5,
    text: "Increíble experiencia de aprendizaje. El programa cubre desde conceptos básicos hasta técnicas avanzadas de machine learning. Los instructores responden todas las preguntas y el soporte es excepcional. Definitivamente valió cada peso invertido."
  },
  {
    id: "t4",
    name: "Roberto Sánchez",
    role: "Emprendedor",
    program: "Liderazgo Transformacional",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    rating: 5,
    text: "El programa de Liderazgo Transformacional me ayudó a desarrollar habilidades críticas para dirigir mi startup. Las lecciones sobre inteligencia emocional y comunicación efectiva fueron especialmente valiosas. Recomiendo este programa a todos los emprendedores."
  },
  {
    id: "t5",
    name: "Sofía Ruiz",
    role: "Especialista en Marketing Digital",
    program: "Marketing Digital Integral",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    rating: 5,
    text: "Perfecto para quien quiere entender el marketing digital desde cero. El contenido es práctico, los casos de estudio son reales y los instructores tienen experiencia en empresas líderes. He aplicado todo lo aprendido en mis campañas con excelentes resultados."
  },
  {
    id: "t6",
    name: "Juan Pérez",
    role: "Desarrollador Full Stack",
    program: "Desarrollo Web Full Stack",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    rating: 5,
    text: "Excelente programa con instructores muy dedicados. El balance entre teoría y práctica es perfecto. Aprendí tecnologías modernas y pude crear un portafolio impresionante que me ayudó a conseguir mi primer trabajo como desarrollador."
  }
];

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const { ref: sectionRef, isInView: sectionInView } = useInView({ threshold: 0.2 });

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToPrevious = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlay(false);
    setCurrentIndex(index);
  };

  const getVisibleTestimonials = () => {
    const itemsPerView = window.innerWidth < 768 ? 1 : 3;
    const items = [];
    for (let i = 0; i < itemsPerView; i++) {
      items.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return items;
  };

  const visibleTestimonials = getVisibleTestimonials();

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container">
        {/* Section Header */}
        <div className={`text-center mb-16 ${sectionInView ? 'animate-fade-in-down' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Lo que dicen nuestros estudiantes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubre cómo nuestros programas han transformado las carreras de miles de profesionales
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className={`relative ${sectionInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <div className="flex gap-6 transition-transform duration-500 ease-out">
              {visibleTestimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="flex-1 min-w-full md:min-w-[calc(33.333%-1rem)] animate-slide-in"
                >
                  <div className="bg-white rounded-lg shadow-lg p-8 h-full flex flex-col hover:shadow-xl transition-shadow duration-300">
                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <p className="text-foreground/80 mb-6 flex-1 italic">
                      "{testimonial.text}"
                    </p>

                    {/* Author Info */}
                    <div className="flex items-center gap-4 pt-6 border-t border-border">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-semibold text-foreground">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.role}
                        </div>
                        <div className="text-xs text-primary font-medium">
                          {testimonial.program}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="Testimonio anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="Siguiente testimonio"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-primary w-8"
                    : "bg-border hover:bg-muted-foreground"
                }`}
                aria-label={`Ir al testimonio ${index + 1}`}
              />
            ))}
          </div>

          {/* Auto-play Toggle */}
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {isAutoPlay ? "⏸ Pausar" : "▶ Reproducir"}
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-3 gap-6 mt-16 text-center ${sectionInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div>
            <div className="text-3xl font-bold text-primary">500+</div>
            <div className="text-muted-foreground">Estudiantes Graduados</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">4.9/5</div>
            <div className="text-muted-foreground">Calificación Promedio</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">95%</div>
            <div className="text-muted-foreground">Tasa de Satisfacción</div>
          </div>
        </div>
      </div>
    </section>
  );
}
