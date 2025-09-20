'use client';

import { useState } from 'react';
import { exercices } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle2, Lightbulb, RefreshCw, XCircle } from 'lucide-react';

const ExerciseBank = () => {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentExercise = exercices[currentExerciseIndex];

  const handleCheckAnswer = () => {
    if (!selectedOption) return;
    setIsAnswered(true);
    if (selectedOption === currentExercise.respuestaCorrecta) {
      setIsCorrect(true);
    } else {
      setIsCorrect(false);
    }
  };

  const handleNext = () => {
    setIsAnswered(false);
    setIsCorrect(false);
    setSelectedOption(null);
    setCurrentExerciseIndex((prevIndex) => (prevIndex + 1) % exercices.length);
  };
  
  const restart = () => {
    setIsAnswered(false);
    setIsCorrect(false);
    setSelectedOption(null);
    setCurrentExerciseIndex(0);
  }

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">Banque d'Exercices</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Mettez vos connaissances à l'épreuve avec une grande variété d'exercices corrigés.</p>
      </div>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-xl">
            Exercice {currentExerciseIndex + 1}/{exercices.length} - {currentExercise.materia}
          </CardTitle>
          <CardDescription>Lisez la question et sélectionnez la bonne réponse.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg font-semibold">{currentExercise.pregunta}</p>
          <RadioGroup 
            value={selectedOption ?? undefined} 
            onValueChange={setSelectedOption}
            disabled={isAnswered}
          >
            {currentExercise.opciones.map((option, index) => (
              <div key={index} className="flex items-center space-x-2 p-3 rounded-md border has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">{option}</Label>
              </div>
            ))}
          </RadioGroup>

          {isAnswered && (
            <Alert variant={isCorrect ? "default" : "destructive"} className={isCorrect ? "border-green-500 bg-green-50/50" : ""}>
               {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
              <AlertTitle>{isCorrect ? "Bonne Réponse !" : "Réponse Incorrecte"}</AlertTitle>
              <AlertDescription className='mt-4'>
                <div className="flex items-start gap-3 p-4 bg-amber-50 text-amber-800 rounded-md border border-amber-200">
                    <Lightbulb className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="font-bold">Explication :</p>
                        <p className="mt-1">{currentExercise.explicacion}</p>
                    </div>
                </div>
              </AlertDescription>
            </Alert>
          )}

        </CardContent>
        <CardFooter className="justify-between">
           <Button variant="outline" onClick={restart}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Recommencer
          </Button>
          {isAnswered ? (
             <Button onClick={handleNext}>
              {currentExerciseIndex === exercices.length - 1 ? "Terminer" : "Exercice Suivant"}
            </Button>
          ) : (
             <Button onClick={handleCheckAnswer} disabled={!selectedOption}>
              Vérifier la réponse
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
};

export default ExerciseBank;
