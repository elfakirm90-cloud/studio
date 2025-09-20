import { materias } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';

const CourseModules = () => {
  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8 text-center">Modules de Cours</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {materias.map((materia) => (
          <Card key={materia.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center gap-4">
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <CardTitle className="font-headline">{materia.nombre}</CardTitle>
                <CardDescription>{materia.descripcion}</CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CourseModules;
