import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Clock, Monitor, Award, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import type { Program } from "../../../drizzle/schema";

interface ProgramCardProps {
  program: Program;
}

export default function ProgramCard({ program }: ProgramCardProps) {
  const getModalityIcon = () => {
    switch (program.modality) {
      case "Online":
        return <Monitor className="h-4 w-4" />;
      case "Presencial":
        return <Award className="h-4 w-4" />;
      case "Híbrido":
        return <TrendingUp className="h-4 w-4" />;
      default:
        return <Monitor className="h-4 w-4" />;
    }
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden animate-scale-in">
      {/* Image */}
      {program.imageUrl && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={program.imageUrl}
            alt={program.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground">
              {program.category}
            </span>
          </div>
        </div>
      )}

      <CardHeader>
        <CardTitle className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
          {program.title}
        </CardTitle>
        <CardDescription className="text-muted-foreground line-clamp-2">
          {program.description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {/* Metadata */}
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{program.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            {getModalityIcon()}
            <span>{program.modality}</span>
          </div>
          <div className="flex items-center gap-1">
            <Award className="h-4 w-4" />
            <span>{program.level}</span>
          </div>
        </div>

        {/* Certification */}
        {program.certification && (
          <div className="mt-3 text-sm">
            <span className="font-medium text-foreground">Certificación:</span>{" "}
            <span className="text-muted-foreground">{program.certification}</span>
          </div>
        )}
      </CardContent>

      <CardFooter>
        <Link href={`/programa/${program.id}`} className="w-full">
          <Button 
            variant="secondary" 
            className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          >
            Ver Detalles
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
