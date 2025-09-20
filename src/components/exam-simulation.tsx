'use client';

import { useState } from 'react';
import type { FC } from 'react';
import { examens } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Check, X, Award, BrainCircuit } from 'lucide-react';

type Scores = {
  modulesScore: number;
  exercisesScore: number;
  examScore: number;
};

interface ExamSimulationProps {
  onExamFinish: (scores: Scores) => void;
}

const exam = examens[0]; // For simplicity, we use the first exam simulation

const ExamSimulation: FC<ExamSimulationProps> = ({ onExamFinish }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(Array(exam.questions.length).fill(null));
  const [isFinished, setIsFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const currentQuestion = exam.questions[currentQuestionIndex];
  const score = answers.filter((answer, index) => answer === exam.questions[index].respuestaCorrecta).length;
  const scorePercentage = (score / exam.questions.length) * 100;
  
  const handleNext = () => {
    if (selectedOption !== null) {
      const newAnswers = [...answers];
      newAnswers[currentQuestionIndex] = selectedOption;
      setAnswers(newAnswers);
      setSelectedOption(null);
      if (currentQuestionIndex < exam.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        setIsFinished(true);
      }
    }
  };

  const restartExam = () => {
    setCurrentQuestionIndex(0);
    setAnswers(Array(exam.questions.length).fill(null));
    setIsFinished(false);
    setSelectedOption(null);
  };

  const handleFinishAndSuggest = () => {
    // These are mock scores for modules and exercises.
    // In a real app, these would be calculated based on user performance.
    const mockScores: Scores = {
        modulesScore: Math.floor(Math.random() * 31) + 70, // Random score between 70-100
        exercisesScore: Math.floor(Math.random() * 31) + 70, // Random score between 70-100
        examScore: Math.round(scorePercentage)
    };
    onExamFinish(mockScores);
  }

  if (isFinished) {
    return (
      <Card className="max-w-2xl mx-auto text-center">
        <CardHeader>
          <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
            <Award className="h-8 w-8" />
          </div>
          <CardTitle className="font-headline text-3xl">Résultats de la Simulation</CardTitle>
          <CardDescription>Bravo, vous avez terminé l'examen !</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-5xl font-bold mb-2">{scorePercentage.toFixed(0)}%</p>
          <p className="text-muted-foreground">Vous avez répondu correctement à {score} sur {exam.questions.length} questions.</p>
          <div className="mt-6">
            {exam.questions.map((q, index) => (
              <div key={index} className={`p-3 my-2 rounded-md text-left flex items-start gap-3 ${answers[index] === q.respuestaCorrecta ? 'bg-green-100 border-l-4 border-green-500' : 'bg-red-100 border-l-4 border-red-500'}`}>
                {answers[index] === q.respuestaCorrecta ? <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" /> : <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-1" />}
                <div>
                  <p className="font-semibold">{q.pregunta}</p>
                  <p className="text-sm">Votre réponse : {answers[index] || "Non répondu"}</p>
                  <p className="text-sm text-green-700 font-medium">Réponse correcte : {q.respuestaCorrecta}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row justify-center gap-4">
            <Button onClick={restartExam} variant="outline">Recommencer</Button>
            <Button onClick={handleFinishAndSuggest} className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <BrainCircuit className="mr-2 h-4 w-4" />
              Obtenir des suggestions de carrière
            </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{exam.nom}</CardTitle>
        <CardDescription>Question {currentQuestionIndex + 1} sur {exam.questions.length}</CardDescription>
        <Progress value={((currentQuestionIndex + 1) / exam.questions.length) * 100} className="mt-2" />
      </CardHeader>
      <CardContent>
        <p className="text-lg font-semibold mb-6">{currentQuestion.pregunta}</p>
        <RadioGroup value={selectedOption ?? undefined} onValueChange={setSelectedOption}>
          {currentQuestion.opciones.map((option, index) => (
            <div key={index} className="flex items-center space-x-2 p-3 rounded-md border has-[:checked]:border-primary has-[:checked]:bg-primary/5">
              <RadioGroupItem value={option} id={`option-${index}`} />
              <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">{option}</Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter className="justify-end">
        <Button onClick={handleNext} disabled={selectedOption === null}>
          {currentQuestionIndex < exam.questions.length - 1 ? 'Suivant' : 'Terminer'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ExamSimulation;
