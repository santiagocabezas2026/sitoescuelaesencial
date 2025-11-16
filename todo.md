# Campus Digital AUM - TODO

## Configuración Inicial
- [x] Inicializar proyecto con tRPC, React y Tailwind
- [x] Configurar esquema de base de datos para programas, contactos y recomendaciones IA
- [x] Configurar colores AUM en Tailwind (Naranja #DD550C, Verde Azulado #004c54)
- [x] Configurar tipografía Inter en index.html y CSS

## Imágenes y Assets
- [x] Buscar y descargar imágenes de niños latinos en edad escolar
- [x] Optimizar y subir imágenes al proyecto

## Diseño y Componentes Base
- [x] Implementar paleta de colores en index.css
- [x] Configurar tipografía Inter (Google Fonts)
- [ ] Crear componentes de botones (Primario, Secundario, Ghost)
- [ ] Crear componentes de tarjetas con estilos AUM

## Header y Navegación
- [x] Implementar Header global con logo AUM
- [x] Crear navegación principal (Programas, Sobre Nosotros, Contacto)
- [x] Agregar botón CTA "Inscríbete"
- [x] Agregar icono de Asistente IA en header

## Hero Section
- [x] Implementar Hero Section con imagen de fondo
- [x] Agregar título principal y subtítulo
- [x] Agregar botón CTA "Explorar Programas"
- [x] Implementar breadcrumbs

## Sección de Programas
- [x] Crear sistema de navegación por pestañas (Tecnología, Negocios, Liderazgo, Salud)
- [x] Implementar tarjetas de programas interactivas
- [x] Agregar metadatos (Duración, Modalidad, Certificación)
- [x] Implementar filtrado dinámico por categoría
- [x] Crear procedimientos tRPC para obtener programas

## Asistente de Recomendación IA
- [x] Crear modal/panel lateral para Asistente IA
- [x] Implementar formulario de preguntas guiadas
- [x] Integrar LLM para generar recomendaciones personalizadas
- [x] Mostrar programas recomendados con justificación
- [x] Crear procedimientos tRPC para IA

## Formulario de Contacto
- [x] Crear formulario con campos (Nombre, Email, Teléfono, Asunto, Mensaje)
- [x] Implementar validación en tiempo real
- [x] Agregar mensajes de error y éxito
- [x] Crear procedimiento tRPC para guardar contactos
- [x] Implementar notificación al owner

## Footer
- [x] Crear footer multi-columna
- [x] Agregar logo y descripción breve
- [x] Agregar enlaces rápidos
- [x] Agregar información de contacto
- [x] Agregar iconos de redes sociales
- [x] Agregar formulario de newsletter
- [x] Agregar copyright

## Páginas Adicionales
- [x] Crear página "Sobre Nosotros"
- [ ] Crear página "Detalle del Programa"
- [x] Implementar rutas en App.tsx

## Testing y Deployment
- [x] Probar responsividad en diferentes dispositivos
- [x] Verificar funcionalidad de todos los componentes
- [x] Probar integración con base de datos
- [x] Crear checkpoint final

## Correcciones
- [x] Corregir error de etiquetas <a> anidadas en componentes

## Animaciones y Mejoras Visuales
- [x] Agregar animaciones de scroll suave
- [x] Implementar efectos de fade-in para elementos al scrollear
- [ ] Agregar parallax effect en Hero Section
- [x] Implementar animaciones en tarjetas de programas

## Página FAQ
- [x] Crear página FAQ con acordeones animados
- [x] Agregar preguntas sobre inscripciones
- [x] Agregar preguntas sobre modalidades
- [x] Agregar preguntas sobre certificaciones
- [x] Integrar ruta en App.tsx

## Carrusel de Testimonios
- [x] Crear componente TestimonialsCarousel
- [x] Agregar testimonios de estudiantes graduados
- [x] Implementar animaciones de deslizamiento
- [x] Integrar carrusel en página Home
- [x] Agregar controles de navegación (anterior/siguiente)

## Página de Blog
- [x] Crear página Blog con listado de artículos
- [x] Crear página de detalle de artículo individual
- [x] Agregar artículos sobre tendencias educativas
- [x] Agregar artículos sobre consejos de carrera
- [x] Agregar artículos sobre casos de éxito
- [x] Integrar rutas en App.tsx
- [x] Agregar enlace Blog en Header y Footer

## Sección de Comentarios en Blog
- [ ] Crear tabla de comentarios en base de datos
- [ ] Crear procedimientos tRPC para comentarios (crear, obtener, eliminar)
- [ ] Crear componente CommentsSection
- [ ] Agregar formulario para enviar comentarios
- [ ] Agregar listado de comentarios con validación
- [ ] Integrar comentarios en página BlogPost
