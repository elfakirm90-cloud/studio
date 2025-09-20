'use client';

import { useState } from 'react';
import { jeux } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Award, Check, RefreshCw, X } from 'lucide-react';

const game = jeux[0]; // Using the first game

const EducationalGames = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [answers, setAnswers] = useState<(string | null)[]>(Array(game.questions.length).fill(null));

  const score = answers.filter((answer, index) => answer === game.questions[index].respuestaCorrecta).length;
  const scorePercentage = (score / game.questions.length) * 100;

  const startGame = () => {
    setCurrentQuestionIndex(0);
    setIsFinished(false);
    setAnswers(Array(game.questions.length).fill(null));
    setSelectedOption(null);
  };

  const handleNext = () => {
    if (selectedOption !== null) {
      const newAnswers = [...answers];
      newAnswers[currentQuestionIndex!] = selectedOption;
      setAnswers(newAnswers);
      setSelectedOption(null);
      if (currentQuestionIndex! < game.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex! + 1);
      } else {
        setIsFinished(true);
        setCurrentQuestionIndex(null);
      }
    }
  };

  if (isFinished) {
    return (
      <Card className="max-w-2xl mx-auto text-center">
        <CardHeader>
          <div className="mx-auto bg-accent text-accent-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
            <Award className="h-8 w-8" />
          </div>
          <CardTitle className="font-headline text-3xl">Quiz Terminé !</CardTitle>
          <CardDescription>Voici vos résultats pour le {game.nom}.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-5xl font-bold mb-2">{scorePercentage.toFixed(0)}%</p>
          <p className="text-muted-foreground">Vous avez eu {score} sur {game.questions.length} bonnes réponses.</p>
           <div className="mt-6">
            {game.questions.map((q, index) => (
              <div key={index} className={`p-3 my-2 rounded-md text-left flex items-start gap-3 ${answers[index] === q.respuestaCorrecta ? 'bg-green-100' : 'bg-red-100'}`}>
                {answers[index] === q.respuestaCorrecta ? <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" /> : <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-1" />}
                <div>
                  <p className="font-semibold">{q.pregunta}</p>
                  {answers[index] !== q.respuestaCorrecta && <p className="text-sm text-green-700 font-medium">Réponse correcte : {q.respuestaCorrecta}</p>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="justify-center">
          <Button onClick={startGame}><RefreshCw className="mr-2 h-4 w-4" /> Rejouer</Button>
        </CardFooter>
      </Card>
    );
  }

  if (currentQuestionIndex === null) {
    return (
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-headline font-bold mb-4">{game.nom}</h1>
        <p className="text-lg text-muted-foreground mb-8">{game.descripcion}</p>
        <Button size="lg" onClick={startGame}>Commencer à jouer</Button>
      </div>
    );
  }

  const currentQuestion = game.questions[currentQuestionIndex];

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{game.nom}</CardTitle>
        <CardDescription>Question {currentQuestionIndex + 1} sur {game.questions.length}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-lg font-semibold mb-6">{currentQuestion.pregunta}</p>
        <RadioGroup value={selectedOption ?? undefined} onValueChange={setSelectedOption}>
          {currentQuestion.opciones.map((option, index) => (
            <div key={index} className="flex items-center space-x-2 p-3 rounded-md border has-[:checked]:border-primary has-[:checked]:bg-primary/5">
              <RadioGroupItem value={option} id={`game-option-${index}`} />
              <Label htmlFor={`game-option-${index}`} className="flex-1 cursor-pointer">{option}</Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter className="justify-end">
        <Button onClick={handleNext} disabled={selectedOption === null}>
          {currentQuestionIndex < game.questions.length - 1 ? 'Suivant' : 'Terminer'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EducationalGames;
