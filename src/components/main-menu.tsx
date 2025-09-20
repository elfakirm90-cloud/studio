import type { FC } from 'react';
import { BookOpen, Pencil, FileText, Gamepad2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { Section } from '@/app/page';

interface MainMenuProps {
  setActiveSection: (section: Section) => void;
}

const menuItems = [
  {
    id: 'modules' as Section,
    label: 'Modules de Cours',
    icon: <BookOpen className="h-10 w-10 mb-4 text-primary-foreground" />,
    description: 'Explorez les supports de cours et les résumés.'
  },
  {
    id: 'exercises' as Section,
    label: 'Banque d\'Exercices',
    icon: <Pencil className="h-10 w-10 mb-4 text-primary-foreground" />,
    description: 'Entraînez-vous avec des centaines d\'exercices corrigés.'
  },
  {
    id: 'exam' as Section,
    label: 'Simulation d\'Examens',
    icon: <FileText className="h-10 w-10 mb-4 text-primary-foreground" />,
    description: 'Mettez-vous en condition d\'examen avec nos simulations.'
  },
  {
    id: 'games' as Section,
    label: 'Jeux Éducatifs',
    icon: <Gamepad2 className="h-10 w-10 mb-4 text-primary-foreground" />,
    description: 'Apprenez en vous amusant avec nos quiz et jeux.'
  },
];

const MainMenu: FC<MainMenuProps> = ({ setActiveSection }) => {
  return (
    <div className="text-center">
      <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">
        Bienvenue sur BacPro Éclair
      </h1>
      <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
        Votre compagnon tout-en-un pour réussir le Baccalauréat Professionnel au Maroc.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {menuItems.map((item) => (
            <Card
              key={item.id}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all transform hover:-translate-y-1 cursor-pointer shadow-lg hover:shadow-xl rounded-lg"
              onClick={() => setActiveSection(item.id)}
            >
              <CardContent className="p-8 flex flex-col items-center justify-center">
                {item.icon}
                <h2 className="text-2xl font-headline font-semibold mb-2">{item.label}</h2>
                <p className="text-primary-foreground/80">{item.description}</p>
              </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
};

export default MainMenu;
