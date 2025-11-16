import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AIAssistantModal from "@/components/AIAssistantModal";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useInView } from "@/hooks/useInView";

const faqCategories = [
  {
    title: "Inscripciones y Admisión",
    icon: "📝",
    questions: [
      {
        id: "q1",
        question: "¿Cuál es el proceso de inscripción?",
        answer: "El proceso de inscripción es simple y rápido. Debes completar el formulario en línea con tus datos personales, seleccionar el programa de tu interés, y realizar el pago de la matrícula. Una vez confirmado el pago, recibirás un email de bienvenida con acceso a la plataforma y las instrucciones para comenzar."
      },
      {
        id: "q2",
        question: "¿Hay requisitos previos para inscribirse?",
        answer: "Los requisitos varían según el programa. Para programas de nivel Principiante no hay requisitos previos. Para nivel Intermedio se recomienda experiencia básica en el área, y para nivel Avanzado se requiere experiencia profesional comprobada. Consulta la descripción de cada programa para conocer los requisitos específicos."
      },
      {
        id: "q3",
        question: "¿Cuál es el costo de los programas?",
        answer: "Los precios varían según la duración y nivel del programa. Los programas cortos (8 semanas) tienen un costo base, mientras que los programas extensos como el MBA pueden tener un costo mayor. Ofrecemos planes de pago flexible y descuentos para grupos. Contáctanos para obtener información detallada sobre precios."
      },
      {
        id: "q4",
        question: "¿Puedo cambiar de programa después de inscribirme?",
        answer: "Sí, puedes cambiar de programa dentro de los primeros 7 días de inicio del curso sin penalización. Después de ese período, se aplicará una tarifa administrativa. Para cambios, contacta a nuestro equipo de soporte a través del formulario de contacto."
      },
      {
        id: "q5",
        question: "¿Hay descuentos disponibles?",
        answer: "Sí, ofrecemos varios tipos de descuentos: descuentos por grupo (3 o más personas), descuentos por inscripción temprana, y descuentos para estudiantes o profesionales en transición. También tenemos becas parciales disponibles según criterios de mérito. Consulta con nuestro equipo para más información."
      }
    ]
  },
  {
    title: "Modalidades y Horarios",
    icon: "⏰",
    questions: [
      {
        id: "q6",
        question: "¿Qué modalidades de estudio ofreces?",
        answer: "Ofrecemos tres modalidades: Online (100% virtual, acceso 24/7), Presencial (clases en nuestras sedes), e Híbrida (combinación de clases en línea y presenciales). Cada programa especifica qué modalidades están disponibles. Puedes elegir la que mejor se adapte a tu horario y necesidades."
      },
      {
        id: "q7",
        question: "¿Cuál es el horario de las clases presenciales?",
        answer: "Las clases presenciales generalmente se ofrecen en horarios matutinos (9 AM - 1 PM) y vespertinos (3 PM - 7 PM) para mayor flexibilidad. Los horarios exactos se especifican en cada programa. Los estudiantes de modalidad híbrida pueden elegir el horario que prefieran."
      },
      {
        id: "q8",
        question: "¿Puedo acceder a los materiales en línea en cualquier momento?",
        answer: "Sí, todos nuestros materiales en línea están disponibles 24/7. Puedes acceder a videos, lecturas, ejercicios y recursos desde cualquier dispositivo con conexión a internet. Esto te permite aprender a tu propio ritmo dentro de los plazos establecidos del programa."
      },
      {
        id: "q9",
        question: "¿Qué sucede si no puedo asistir a una clase presencial?",
        answer: "Si no puedes asistir a una clase presencial, generalmente se proporciona una grabación o material alternativo. Para programas híbridos, puedes acceder a la clase en línea. Te recomendamos notificar con anticipación si sabes que no podrás asistir."
      },
      {
        id: "q10",
        question: "¿Hay sesiones de tutoría disponibles?",
        answer: "Sí, ofrecemos sesiones de tutoría individual y grupal. Puedes agendar una sesión con nuestros tutores a través de la plataforma. Las tutorías están disponibles en línea y presencialmente según tu preferencia y disponibilidad."
      }
    ]
  },
  {
    title: "Certificaciones y Credenciales",
    icon: "🏆",
    questions: [
      {
        id: "q11",
        question: "¿Qué certificado recibiré al completar el programa?",
        answer: "Al completar exitosamente un programa, recibirás un Certificado de Finalización de AUM Campus Digital. El certificado especifica el nombre del programa, la duración, las competencias adquiridas y la fecha de emisión. Algunos programas ofrecen certificaciones adicionales de organismos externos reconocidos."
      },
      {
        id: "q12",
        question: "¿El certificado es reconocido internacionalmente?",
        answer: "Nuestros certificados son reconocidos en el sector educativo y empresarial. Algunos de nuestros programas están alineados con estándares internacionales como Scrum, Google Cloud, o ISO. Verifica en la descripción del programa si incluye certificaciones de terceros reconocidas globalmente."
      },
      {
        id: "q13",
        question: "¿Qué requisitos debo cumplir para obtener el certificado?",
        answer: "Para obtener el certificado debes: (1) completar todas las lecciones y módulos, (2) aprobar las evaluaciones con una calificación mínima del 70%, (3) participar activamente en las actividades del curso, y (4) completar el proyecto final o capstone si aplica. Los requisitos específicos varían por programa."
      },
      {
        id: "q14",
        question: "¿Puedo obtener un certificado digital o solo impreso?",
        answer: "Ofrecemos ambas opciones. Todos los certificados se emiten digitalmente en formato PDF con código de verificación. También puedes solicitar una copia impresa que será enviada a tu domicilio. El certificado digital incluye un enlace verificable para que empleadores puedan confirmar su autenticidad."
      },
      {
        id: "q15",
        question: "¿Qué sucede si no apruebo el programa?",
        answer: "Si no apruebas el programa en tu primer intento, tienes la opción de repetir el curso sin costo adicional. También puedes solicitar una revisión de tu desempeño con nuestros instructores para identificar áreas de mejora. Ofrecemos sesiones de recuperación y tutorías adicionales para ayudarte a tener éxito."
      }
    ]
  },
  {
    title: "Soporte Técnico y General",
    icon: "💬",
    questions: [
      {
        id: "q16",
        question: "¿Cómo puedo contactar al equipo de soporte?",
        answer: "Puedes contactarnos de varias formas: (1) a través del formulario de contacto en nuestro sitio web, (2) enviando un email a info@aum.edu, (3) llamando al +1 234 567 8900, o (4) usando el chat en vivo disponible en la plataforma. Respondemos en un máximo de 24 horas."
      },
      {
        id: "q17",
        question: "¿Qué debo hacer si tengo problemas técnicos con la plataforma?",
        answer: "Si experimentas problemas técnicos, intenta: (1) limpiar el caché de tu navegador, (2) usar un navegador diferente, (3) verificar tu conexión a internet. Si el problema persiste, contacta al equipo de soporte técnico con una descripción del problema y capturas de pantalla si es posible."
      },
      {
        id: "q18",
        question: "¿Hay una comunidad de estudiantes donde pueda conectar con otros?",
        answer: "Sí, todos nuestros programas incluyen acceso a una comunidad en línea donde puedes conectar con otros estudiantes, compartir experiencias, hacer preguntas y colaborar en proyectos. También organizamos eventos de networking mensuales para estudiantes y graduados."
      },
      {
        id: "q19",
        question: "¿Qué pasa si necesito una extensión de tiempo para completar el programa?",
        answer: "Entendemos que a veces surgen circunstancias imprevistas. Puedes solicitar una extensión de tiempo contactando a nuestro equipo académico. Las extensiones se otorgan caso por caso, generalmente hasta 30 días adicionales, y pueden estar sujetas a una tarifa administrativa."
      },
      {
        id: "q20",
        question: "¿Ofreces reembolsos?",
        answer: "Ofrecemos una garantía de satisfacción de 14 días. Si no estás satisfecho con el programa dentro de los primeros 14 días, puedes solicitar un reembolso completo. Después de ese período, los reembolsos se evalúan caso por caso según nuestra política de reembolsos."
      }
    ]
  }
];

export default function FAQ() {
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const { ref: headerRef, isInView: headerInView } = useInView({ threshold: 0.3 });
  const { ref: contentRef, isInView: contentInView } = useInView({ threshold: 0.1 });

  return (
    <div className="min-h-screen flex flex-col">
      <Header onAIAssistantClick={() => setAiModalOpen(true)} />
      <main className="flex-1">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 py-20">
          <div ref={headerRef} className="container">
            <h1 className={`text-4xl md:text-5xl font-bold text-foreground mb-6 ${headerInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
              Preguntas Frecuentes
            </h1>
            <p className={`text-xl text-muted-foreground max-w-3xl ${headerInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
              Encuentra respuestas a las preguntas más comunes sobre nuestros programas, inscripciones, modalidades y certificaciones.
            </p>
          </div>
        </div>

        {/* FAQ Content */}
        <div ref={contentRef} className="py-16">
          <div className="container">
            <div className="space-y-12">
              {faqCategories.map((category, categoryIndex) => (
                <div key={category.title} className={`${contentInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold text-foreground mb-2">
                      <span className="mr-3">{category.icon}</span>
                      {category.title}
                    </h2>
                    <div className="h-1 w-20 bg-primary rounded-full"></div>
                  </div>

                  <Accordion type="single" collapsible className="space-y-3">
                    {category.questions.map((faq) => (
                      <AccordionItem key={faq.id} value={faq.id} className="border border-border rounded-lg px-6 py-4 hover:border-primary/50 transition-colors">
                        <AccordionTrigger className="text-left hover:text-primary transition-colors">
                          <span className="font-semibold text-foreground">{faq.question}</span>
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground pt-4 animate-slide-down">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>

            {/* Contact CTA */}
            <div className={`mt-16 p-8 bg-primary/5 rounded-lg border border-primary/20 text-center ${contentInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
              <h3 className="text-2xl font-bold text-foreground mb-4">¿No encontraste tu respuesta?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Nuestro equipo de soporte está disponible para ayudarte. Contáctanos a través del formulario de contacto o llámanos directamente.
              </p>
              <a href="/contacto" className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Ir a Contacto
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <AIAssistantModal open={aiModalOpen} onOpenChange={setAiModalOpen} />
    </div>
  );
}
