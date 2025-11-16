import { useState } from "react";
import { trpc } from "@/lib/trpc";
import ProgramCard from "./ProgramCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Loader2 } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const categories = [
  { id: "all", label: "Todos" },
  { id: "Tecnología", label: "Tecnología" },
  { id: "Negocios", label: "Negocios" },
  { id: "Liderazgo", label: "Liderazgo" },
  { id: "Salud", label: "Salud" },
];

export default function ProgramsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const { ref: sectionRef, isInView: sectionInView } = useInView({ threshold: 0.1 });

  const { data: programs, isLoading } = trpc.programs.list.useQuery(
    selectedCategory === "all" ? undefined : { category: selectedCategory }
  );

  return (
    <section ref={sectionRef} className="py-16 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <div className={`text-center mb-12 ${sectionInView ? 'animate-fade-in-down' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nuestros Programas
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubre programas diseñados para impulsar tu carrera profesional en las áreas más demandadas
          </p>
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className={`w-full ${sectionInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto gap-2 bg-background/50 p-2 mb-8">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Programs Grid */}
          {isLoading ? (
            <div className={`flex items-center justify-center py-20 ${sectionInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : programs && programs.length > 0 ? (
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${sectionInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
              {programs.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No hay programas disponibles en esta categoría.
              </p>
            </div>
          )}
        </Tabs>
      </div>
    </section>
  );
}
