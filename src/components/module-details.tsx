import type { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import type { Materia } from '@/lib/data';

interface ModuleDetailsProps {
  materia: Materia;
}

const ModuleDetails: FC<ModuleDetailsProps> = ({ materia }) => {
  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">{materia.nombre}</CardTitle>
        <CardDescription>{materia.descripcion}</CardDescription>
      </CardHeader>
      <CardContent>
        <h3 className="font-headline text-2xl mb-4">Ressources Disponibles</h3>
        <ul className="space-y-3">
          {materia.ressources.map((ressource, index) => (
            <li key={index} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-md">
              <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
              <span className="text-foreground">{ressource}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default ModuleDetails;
