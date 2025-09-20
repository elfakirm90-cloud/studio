import type { FC } from 'react';
import { BookOpen, Pencil, FileText, Gamepad2, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import type { Section } from '@/app/page';

interface MainMenuProps {
  setActiveSection: (section: Section) => void;
}

const menuItems = [
  {
    id: 'modules' as Section,
    label: 'Modules de Cours',
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    description: 'Explorez les supports de cours et les résumés.'
  },
  {
    id: 'exercises' as Section,
    label: 'Banque d\'Exercices',
    icon: <Pencil className="h-8 w-8 text-primary" />,
    description: 'Entraînez-vous avec des centaines d\'exercices corrigés.'
  },
  {
    id: 'exam' as Section,
    label: 'Simulation d\'Examens',
    icon: <FileText className="h-8 w-8 text-primary" />,
    description: 'Mettez-vous en condition d\'examen avec nos simulations.'
  },
  {
    id: 'games' as Section,
    label: 'Jeux Éducatifs',
    icon: <Gamepad2 className="h-8 w-8 text-primary" />,
    description: 'Apprenez en vous amusant avec nos quiz et jeux.'
  },
];

const MainMenu: FC<MainMenuProps> = ({ setActiveSection }) => {
  return (
    <div className="text-center">
      <div className="mb-16">
        <div className="inline-block bg-primary text-primary-foreground p-4 rounded-full mb-6 shadow-lg">
          <Award className="h-10 w-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">
          Bienvenue sur BacPro Éclair
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
          Votre compagnon tout-en-un pour réussir le Baccalauréat Professionnel au Maroc. Nous offrons des outils interactifs, des ressources complètes et des conseils personnalisés pour vous aider à atteindre l'excellence académique et à préparer votre avenir professionnel.
        </p>
      </div>

      <h2 className="text-3xl font-headline font-bold mb-8">Explorez nos Outils</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {menuItems.map((item) => (
            <Card
              key={item.id}
              className="hover:shadow-xl hover:-translate-y-2 transition-all cursor-pointer group"
              onClick={() => setActiveSection(item.id)}
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  {item.icon}
                  <CardTitle className="font-headline text-xl text-left">{item.label}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-left">{item.description}</p>
              </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
};

export default MainMenu;
