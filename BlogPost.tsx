import { useParams, useLocation } from "wouter";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AIAssistantModal from "@/components/AIAssistantModal";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";
import { Calendar, User, Clock, Share2, ArrowLeft } from "lucide-react";
import { Streamdown } from "streamdown";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: number;
}

const blogPosts: BlogPost[] = [
  {
    id: "tendencias-educacion-2024",
    title: "Las 5 Tendencias Educativas que Dominarán en 2024",
    excerpt: "Descubre las tendencias tecnológicas y pedagógicas que están transformando la educación continua y profesional.",
    content: `La educación continua está experimentando una transformación sin precedentes. En este artículo exploramos las cinco tendencias más importantes que están moldeando el futuro del aprendizaje profesional.

## 1. Inteligencia Artificial en Educación
La IA está revolucionando cómo personalizamos el aprendizaje. Desde tutores virtuales hasta análisis predictivo del desempeño estudiantil, la IA permite crear experiencias educativas adaptadas a cada individuo.

## 2. Microlearning y Aprendizaje Modular
Los profesionales ocupados demandan contenido en pequeñas dosis. El microlearning permite adquirir habilidades específicas en sesiones cortas, perfectas para el aprendizaje en el trabajo.

## 3. Educación Híbrida y Flexible
La combinación de aprendizaje en línea y presencial se ha consolidado como el estándar. Los estudiantes valoran la flexibilidad sin perder la interacción humana.

## 4. Certificaciones Profesionales Especializadas
Las certificaciones cortas y especializadas están ganando relevancia sobre los programas largos tradicionales. Las empresas buscan profesionales con habilidades específicas y actualizadas.

## 5. Comunidades de Aprendizaje Colaborativo
El aprendizaje social y colaborativo es más importante que nunca. Las plataformas que facilitan la interacción entre estudiantes generan mejores resultados y mayor retención.`,
    author: "Dr. Carlos Mendoza",
    date: "2024-11-15",
    category: "Tendencias",
    image: "https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=1200&h=600&fit=crop",
    readTime: 8
  },
  {
    id: "consejos-cambio-carrera",
    title: "Guía Completa para Cambiar de Carrera Exitosamente",
    excerpt: "Aprende los pasos clave para hacer una transición exitosa a una nueva carrera profesional.",
    content: `Cambiar de carrera puede ser intimidante, pero con la estrategia correcta, es completamente posible. Aquí te presentamos una guía paso a paso.

## Paso 1: Autoevaluación y Reflexión
Antes de hacer cualquier movimiento, reflexiona sobre tus fortalezas, intereses y valores. ¿Qué te motiva? ¿Cuáles son tus habilidades transferibles?

## Paso 2: Investigación del Mercado
Investiga las carreras que te interesan. ¿Cuál es la demanda? ¿Cuáles son los requisitos? ¿Cuál es el potencial de crecimiento?

## Paso 3: Adquiere Nuevas Habilidades
Identifica las brechas de habilidades y busca programas de capacitación. Los cursos en línea, certificaciones y bootcamps son excelentes opciones.

## Paso 4: Construye tu Red Profesional
Conecta con profesionales en tu área objetivo. Asiste a eventos de networking, únete a grupos profesionales en línea y busca mentores.

## Paso 5: Crea un Plan de Transición
Establece un cronograma realista. ¿Harás la transición gradualmente o de golpe? ¿Necesitas ahorrar dinero primero?

## Paso 6: Toma Acción
Comienza a aplicar a posiciones, incluso si no tienes toda la experiencia. Muchas empresas valoran la actitud y la disposición a aprender.`,
    author: "Lic. María Rodríguez",
    date: "2024-11-10",
    category: "Carrera",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop",
    readTime: 10
  },
  {
    id: "caso-exito-juan-tech",
    title: "De Vendedor a Ingeniero de Software: La Historia de Juan",
    excerpt: "Cómo Juan pasó de trabajar en ventas a convertirse en un ingeniero de software exitoso en solo 18 meses.",
    content: `Juan trabajaba en ventas durante 5 años cuando decidió que quería un cambio. Aquí está su historia de transformación.

## El Punto de Quiebre
Juan se dio cuenta de que quería una carrera más técnica y con mejor potencial de crecimiento. Aunque no tenía experiencia en programación, decidió que era el momento de actuar.

## El Primer Paso
Se inscribió en nuestro programa de Desarrollo Web Full Stack. Los primeros meses fueron desafiantes, pero su experiencia en ventas le ayudó a entender la importancia de la comunicación y el trabajo en equipo.

## El Viaje de Aprendizaje
Durante 6 meses, Juan estudió intensamente. Aprendió HTML, CSS, JavaScript, React, Node.js y bases de datos. Trabajó en proyectos reales y construyó un portafolio impresionante.

## El Cambio de Carrera
Después de completar el programa, Juan pasó 3 meses buscando trabajo. Aplicó a 50 posiciones y recibió 5 ofertas. Aceptó una posición como Junior Developer en una startup tecnológica.

## El Resultado
Hoy, 18 meses después de comenzar su viaje, Juan es un desarrollador de software con un salario 40% más alto que en su trabajo anterior. Está aprendiendo nuevas tecnologías constantemente y ama su trabajo.

## Lecciones Aprendidas
- La edad no es una barrera para cambiar de carrera
- La persistencia es más importante que el talento natural
- Construir un portafolio es crucial
- La mentoría y el soporte comunitario marcan la diferencia`,
    author: "Juan García",
    date: "2024-11-05",
    category: "Casos de Éxito",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop",
    readTime: 7
  },
  {
    id: "habilidades-futuro-2024",
    title: "Las 10 Habilidades Más Demandadas en 2024",
    excerpt: "Descubre qué habilidades son las más buscadas por los empleadores en el mercado actual.",
    content: `El mercado laboral está cambiando rápidamente. Aquí están las 10 habilidades más demandadas que debes desarrollar.

## 1. Inteligencia Artificial y Machine Learning
Con la explosión de la IA, los profesionales con conocimientos en ML son altamente buscados en todas las industrias.

## 2. Pensamiento Crítico y Resolución de Problemas
La capacidad de analizar información compleja y encontrar soluciones innovadoras es invaluable.

## 3. Comunicación Digital
En un mundo remoto, la capacidad de comunicarse efectivamente a través de diferentes canales es esencial.

## 4. Liderazgo Adaptativo
Los líderes que pueden navegar la incertidumbre y adaptarse rápidamente son muy valorados.

## 5. Análisis de Datos
La capacidad de interpretar datos y tomar decisiones basadas en evidencia es crítica.

## 6. Ciberseguridad
Con el aumento de las amenazas digitales, los expertos en ciberseguridad son muy demandados.

## 7. Creatividad e Innovación
La capacidad de pensar fuera de la caja y generar nuevas ideas es cada vez más importante.

## 8. Empatía e Inteligencia Emocional
La capacidad de entender y gestionar emociones es fundamental para el liderazgo y la colaboración.

## 9. Aprendizaje Continuo
La disposición y capacidad de aprender nuevas habilidades constantemente es esencial.

## 10. Sostenibilidad y Responsabilidad Social
Las empresas buscan profesionales comprometidos con prácticas sostenibles y responsables.`,
    author: "Dra. Laura Sánchez",
    date: "2024-10-28",
    category: "Tendencias",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop",
    readTime: 9
  },
  {
    id: "caso-exito-sofia-liderazgo",
    title: "Cómo Sofía Ascendió a Directora en 2 Años",
    excerpt: "La historia inspiradora de cómo Sofía utilizó el programa de Liderazgo para acelerar su carrera.",
    content: `Sofía era una gerente de proyecto competente, pero sentía que le faltaban habilidades de liderazgo para el siguiente nivel. Decidió tomar nuestro programa de Liderazgo Transformacional.

## El Desafío Inicial
Sofía enfrentaba dificultades para motivar a su equipo y comunicar visión estratégica. Sabía que necesitaba desarrollar habilidades de liderazgo más profundas.

## El Programa
Durante 12 semanas, Sofía aprendió sobre inteligencia emocional, comunicación efectiva, toma de decisiones estratégica y gestión del cambio.

## El Cambio
Lo más importante fue que Sofía aprendió a conectar con su equipo en un nivel más profundo. Implementó cambios en su estilo de liderazgo que mejoraron significativamente el desempeño del equipo.

## El Resultado
6 meses después de completar el programa, Sofía fue promovida a Directora de Operaciones. Su equipo mostró un aumento del 35% en productividad y una mejora significativa en la satisfacción laboral.

## Reflexión de Sofía
"El programa no solo me enseñó técnicas de liderazgo, sino que me ayudó a entenderme a mí misma mejor. Eso fue transformador."`,
    author: "Sofía López",
    date: "2024-10-20",
    category: "Casos de Éxito",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop",
    readTime: 6
  },
  {
    id: "remote-work-productividad",
    title: "Maximiza tu Productividad Trabajando Remoto",
    excerpt: "Estrategias prácticas para mantener el enfoque y la productividad en un entorno de trabajo remoto.",
    content: `El trabajo remoto ofrece flexibilidad, pero también presenta desafíos únicos. Aquí te compartimos estrategias probadas para maximizar tu productividad.

## 1. Crea un Espacio Dedicado
Designa un área específica para trabajar. Esto ayuda a tu cerebro a entrar en "modo trabajo" y minimiza distracciones.

## 2. Establece Horarios Claros
Define horarios de inicio y cierre. Esto mantiene la estructura y evita que el trabajo invada tu vida personal.

## 3. Utiliza Técnicas de Gestión del Tiempo
La técnica Pomodoro, timeboxing y otras metodologías pueden mejorar significativamente tu productividad.

## 4. Minimiza las Distracciones
Apaga notificaciones, cierra pestañas innecesarias y comunica a tu familia cuando necesitas concentración profunda.

## 5. Mantén la Comunicación
Usa herramientas de comunicación efectivamente. La claridad en la comunicación es crucial en equipos remotos.

## 6. Toma Descansos Regulares
Levántate, camina, estira. Los descansos regulares mejoran la concentración y la salud general.

## 7. Desarrolla Rituales
Crea rituales que marquen el inicio y fin del día laboral. Esto ayuda a mantener el equilibrio trabajo-vida.`,
    author: "Ing. Roberto Martínez",
    date: "2024-10-15",
    category: "Carrera",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop",
    readTime: 8
  }
];

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const { ref: contentRef, isInView: contentInView } = useInView({ threshold: 0.1 });

  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header onAIAssistantClick={() => setAiModalOpen(true)} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Artículo no encontrado</h1>
            <p className="text-muted-foreground mb-6">El artículo que buscas no existe.</p>
            <Button onClick={() => navigate("/blog")}>
              Volver al Blog
            </Button>
          </div>
        </main>
        <Footer />
        <AIAssistantModal open={aiModalOpen} onOpenChange={setAiModalOpen} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onAIAssistantClick={() => setAiModalOpen(true)} />
      <main className="flex-1">
        {/* Back Button */}
        <div className="bg-background border-b border-border">
          <div className="container py-4">
            <Button
              variant="ghost"
              onClick={() => navigate("/blog")}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al Blog
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative h-96 overflow-hidden bg-muted">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        {/* Article Content */}
        <article ref={contentRef} className={`py-16 ${contentInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="container max-w-3xl">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {post.category}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                {post.title}
              </h1>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 text-muted-foreground border-b border-border pb-6">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>
                    {new Date(post.date).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{post.readTime} minutos de lectura</span>
                </div>
                <button className="ml-auto flex items-center gap-2 hover:text-primary transition-colors">
                  <Share2 className="w-5 h-5" />
                  Compartir
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none dark:prose-invert">
              <Streamdown>{post.content}</Streamdown>
            </div>

            {/* Author Bio */}
            <div className="mt-16 p-6 bg-muted rounded-lg border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-2">Sobre el autor</h3>
              <p className="text-muted-foreground">
                {post.author} es un experto en educación continua y desarrollo profesional con años de experiencia en la industria.
              </p>
            </div>
          </div>
        </article>

        {/* Related Posts CTA */}
        <div className="bg-primary/5 border-t border-border py-12">
          <div className="container max-w-3xl text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">¿Quieres aprender más?</h2>
            <p className="text-muted-foreground mb-6">
              Explora nuestros programas de educación continua diseñados para profesionales como tú.
            </p>
            <Button onClick={() => navigate("/programas")} size="lg">
              Ver Programas
            </Button>
          </div>
        </div>
      </main>
      <Footer />
      <AIAssistantModal open={aiModalOpen} onOpenChange={setAiModalOpen} />
    </div>
  );
}
