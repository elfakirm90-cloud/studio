'use client';

import { useState } from 'react';
import type { FC } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

import MainMenu from '@/components/main-menu';
import CourseModules from '@/components/course-modules';
import ExerciseBank from '@/components/exercise-bank';
import ExamSimulation from '@/components/exam-simulation';
import EducationalGames from '@/components/educational-games';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import CareerSuggestions from '@/components/career-suggestions';
import ModuleDetails from '@/components/module-details';
import type { Materia } from '@/lib/data';

export type Section = 'menu' | 'modules' | 'exercises' | 'exam' | 'games' | 'career';

type Scores = {
  modulesScore: number;
  exercisesScore: number;
  examScore: number;
};

const PageContent: FC<{
  activeSection: Section;
  setActiveSection: (section: Section) => void;
  scores: Scores | null;
  setScores: (scores: Scores | null) => void;
  selectedMateria: Materia | null;
  setSelectedMateria: (materia: Materia | null) => void;
}> = ({ activeSection, setActiveSection, scores, setScores, selectedMateria, setSelectedMateria }) => {
  switch (activeSection) {
    case 'menu':
      return <MainMenu setActiveSection={setActiveSection} />;
    case 'modules':
        if (selectedMateria) {
            return <ModuleDetails materia={selectedMateria} />;
        }
      return <CourseModules onSelectMateria={setSelectedMateria} />;
    case 'exercises':
      return <ExerciseBank />;
    case 'exam':
      return (
        <ExamSimulation
          onExamFinish={(examScores) => {
            setScores(examScores);
            setActiveSection('career');
          }}
        />
      );
    case 'games':
      return <EducationalGames />;
    case 'career':
      return <CareerSuggestions scores={scores} />;
    default:
      return <MainMenu setActiveSection={setActiveSection} />;
  }
};

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>('menu');
  const [scores, setScores] = useState<Scores | null>(null);
  const [selectedMateria, setSelectedMateria] = useState<Materia | null>(null);
  
  const FADE_DURATION = 0.3;

  const variants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const handleBack = () => {
    if (selectedMateria) {
      setSelectedMateria(null);
      return;
    }
    if(activeSection === 'career') {
      setActiveSection('exam');
    } else {
      setActiveSection('menu');
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col">
        <div className="relative flex-grow">
          {activeSection !== 'menu' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: FADE_DURATION }}
              className="mb-6"
            >
              <Button variant="ghost" onClick={handleBack}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Button>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection + (selectedMateria?.id || '')}
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: FADE_DURATION, ease: 'easeInOut' }}
              className="w-full"
            >
              <PageContent 
                activeSection={activeSection} 
                setActiveSection={setActiveSection} 
                scores={scores}
                setScores={setScores}
                selectedMateria={selectedMateria}
                setSelectedMateria={setSelectedMateria}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>
  );
}
