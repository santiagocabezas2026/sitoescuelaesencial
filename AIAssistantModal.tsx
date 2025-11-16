import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { trpc } from "@/lib/trpc";
import { Loader2, Sparkles, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

interface AIAssistantModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AIAssistantModal({ open, onOpenChange }: AIAssistantModalProps) {
  const [interest, setInterest] = useState("");
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [timeAvailable, setTimeAvailable] = useState("");
  const [showResults, setShowResults] = useState(false);

  const recommendMutation = trpc.ai.recommend.useMutation({
    onSuccess: () => {
      setShowResults(true);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResults(false);
    recommendMutation.mutate({
      interest,
      skills,
      experience,
      timeAvailable,
    });
  };

  const handleReset = () => {
    setInterest("");
    setSkills("");
    setExperience("");
    setTimeAvailable("");
    setShowResults(false);
    recommendMutation.reset();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Sparkles className="h-6 w-6 text-primary" />
            Asistente de Recomendación IA
          </DialogTitle>
          <DialogDescription>
            Responde algunas preguntas y te ayudaré a encontrar los programas perfectos para ti
          </DialogDescription>
        </DialogHeader>

        {!showResults ? (
          <form onSubmit={handleSubmit} className="space-y-6 mt-4">
            <div className="space-y-2">
              <Label htmlFor="interest">¿Cuál es tu área de interés principal?</Label>
              <Input
                id="interest"
                placeholder="Ej: Tecnología, Negocios, Liderazgo..."
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills">¿Qué habilidades te gustaría desarrollar?</Label>
              <Textarea
                id="skills"
                placeholder="Ej: Programación, gestión de proyectos, análisis de datos..."
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                required
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="experience">¿Cuál es tu nivel de experiencia actual?</Label>
              <Input
                id="experience"
                placeholder="Ej: Principiante, Intermedio, Avanzado..."
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="time">¿Cuánto tiempo tienes disponible para estudiar?</Label>
              <Input
                id="time"
                placeholder="Ej: 2 horas diarias, fines de semana..."
                value={timeAvailable}
                onChange={(e) => setTimeAvailable(e.target.value)}
                required
              />
            </div>

            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={recommendMutation.isPending}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                {recommendMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analizando...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Obtener Recomendaciones
                  </>
                )}
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-6 mt-4">
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-medium">Recomendaciones generadas</span>
            </div>

            {recommendMutation.data?.recommendations && recommendMutation.data.recommendations.length > 0 ? (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Programas recomendados para ti:</h3>
                {recommendMutation.data.recommendations.map((rec: { programTitle: string; reason: string }, index: number) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-lg">{rec.programTitle}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">{rec.reason}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">
                No se encontraron recomendaciones. Por favor, intenta con diferentes criterios.
              </p>
            )}

            <div className="flex gap-3">
              <Button
                onClick={handleReset}
                variant="outline"
                className="flex-1"
              >
                Nueva Búsqueda
              </Button>
              <Button
                onClick={() => onOpenChange(false)}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                Cerrar
              </Button>
            </div>
          </div>
        )}

        {recommendMutation.isError && (
          <div className="mt-4 p-4 bg-destructive/10 text-destructive rounded-md">
            <p className="text-sm">
              Ocurrió un error al generar las recomendaciones. Por favor, intenta nuevamente.
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
