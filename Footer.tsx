import { Link } from "wouter";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Facebook, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useInView } from "@/hooks/useInView";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { ref: footerRef, isInView: footerInView } = useInView({ threshold: 0.1 });

  const subscribeMutation = trpc.newsletter.subscribe.useMutation({
    onSuccess: () => {
      toast.success("¡Suscripción exitosa! Gracias por unirte a nuestra comunidad.");
      setEmail("");
    },
    onError: (error) => {
      toast.error(error.message || "Error al suscribirse. Por favor, intenta nuevamente.");
    },
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      subscribeMutation.mutate({ email });
    }
  };

  return (
    <footer ref={footerRef} className="bg-foreground text-background">
      <div className="container py-12">
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ${footerInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {/* Column 1: Logo and Description */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
                <span className="text-2xl font-bold text-primary-foreground">A</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none text-background">AUM</span>
                <span className="text-xs text-background/70">Campus Digital</span>
              </div>
            </div>
            <p className="text-sm text-background/80 mb-4">
              Transformando vidas a través de la educación de calidad y la innovación tecnológica.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-background">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/programas" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Programas
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-background/80 hover:text-primary transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <a href="#" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Términos y Condiciones
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-background">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-background/80">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Av. Principal 123, Ciudad, País</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-background/80">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+1 234 567 8900</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-background/80">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>info@aum.edu</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-background">Suscríbete al Newsletter</h3>
            <p className="text-sm text-background/80 mb-4">
              Recibe las últimas noticias y actualizaciones sobre nuestros programas.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <Input
                type="email"
                placeholder="Tu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50"
              />
              <Button
                type="submit"
                disabled={subscribeMutation.isPending}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {subscribeMutation.isPending ? "Suscribiendo..." : "Suscribir"}
              </Button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className={`mt-8 pt-8 border-t border-background/20 text-center ${footerInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <p className="text-sm text-background/70">
            © {new Date().getFullYear()} AUM Campus Digital. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
