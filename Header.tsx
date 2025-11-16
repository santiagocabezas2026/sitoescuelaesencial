import { Link } from "wouter";
import { Button } from "./ui/button";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  onAIAssistantClick?: () => void;
}

export default function Header({ onAIAssistantClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center space-x-2 hover:opacity-80 transition-opacity cursor-pointer">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
              <span className="text-2xl font-bold text-primary-foreground">A</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-none">AUM</span>
              <span className="text-xs text-muted-foreground">Campus Digital</span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/programas" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Programas
          </Link>
          <Link href="/sobre-nosotros" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Sobre Nosotros
          </Link>
          <Link href="/faq" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            FAQ
          </Link>
          <Link href="/blog" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Blog
          </Link>
          <Link href="/contacto" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Contacto
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onAIAssistantClick}
            className="text-foreground/80 hover:text-primary"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Asistente IA
          </Button>
          <Link href="/programas">
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Inscríbete
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container py-4 flex flex-col space-y-4">
            <Link 
              href="/programas"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Programas
            </Link>
            <Link 
              href="/sobre-nosotros"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sobre Nosotros
            </Link>
            <Link 
              href="/faq"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              FAQ
            </Link>
            <Link 
              href="/blog"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <Link 
              href="/contacto"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contacto
            </Link>
            <div className="pt-2 space-y-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  onAIAssistantClick?.();
                  setMobileMenuOpen(false);
                }}
                className="w-full justify-start text-foreground/80 hover:text-primary"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Asistente IA
              </Button>
              <Link href="/programas" onClick={() => setMobileMenuOpen(false)}>
                <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                  Inscríbete
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
