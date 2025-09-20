import type { FC } from 'react';
import { materias } from '@/lib/data';
import type { Materia } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { BookOpen, FileText, Video, PencilRuler } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const icons: { [key: string]: React.ReactNode } = {
  'Mathématiques': <BookOpen className="h-8 w-8 text-primary" />,
  'Physique-Chimie': <PencilRuler className="h-8 w-8 text-primary" />,
  'Informatique': <Video className="h-8 w-8 text-primary" />,
  'Français': <FileText className="h-8 w-8 text-primary" />,
};

interface CourseModulesProps {
    onSelectMateria: (materia: Materia) => void;
}

const CourseModules: FC<CourseModulesProps> = ({ onSelectMateria }) => {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">Modules de Cours</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Explorez nos ressources complètes, y compris des résumés de cours, des fiches de révision et des tutoriels vidéo.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {materias.map((materia) => (
          <Card 
            key={materia.id} 
            className="hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={() => onSelectMateria(materia)}
            >
            <CardHeader className="flex flex-row items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                {icons[materia.nombre] || <BookOpen className="h-8 w-8 text-primary" />}
              </div>
              <div className='flex-1'>
                <CardTitle className="font-headline text-2xl">{materia.nombre}</CardTitle>
                <CardDescription className='mt-1'>{materia.descripcion}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold mb-3 text-foreground">Ressources incluses :</h3>
              <div className="flex flex-wrap gap-2">
                {materia.ressources.slice(0, 3).map((ressource, index) => (
                    <Badge key={index} variant="secondary">{ressource}</Badge>
                ))}
                {materia.ressources.length > 3 && <Badge variant="outline">+{materia.ressources.length - 3} de plus</Badge>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CourseModules;
