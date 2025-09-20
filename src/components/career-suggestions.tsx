'use client';

import { useFormState, useFormStatus } from 'react-dom';
import type { FC } from 'react';
import { BrainCircuit, Loader2, Sparkles } from 'lucide-react';
import { getCareerSuggestionsAction } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface CareerSuggestionsProps {
  scores: {
    modulesScore: number;
    exercisesScore: number;
    examScore: number;
  } | null;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Génération en cours...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Obtenir des Suggestions
        </>
      )}
    </Button>
  );
};

const CareerSuggestions: FC<CareerSuggestionsProps> = ({ scores }) => {
  const initialState = { suggestions: undefined, error: undefined, fieldErrors: {} };
  const [state, dispatch] = useFormState(getCareerSuggestionsAction, initialState);

  if (!scores) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Suggestions de Carrière</CardTitle>
          <CardDescription>
            Veuillez d'abord compléter une simulation d'examen pour obtenir des suggestions de carrière personnalisées.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (state.suggestions) {
     return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <div className="mx-auto bg-accent text-accent-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
                    <BrainCircuit className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-3xl text-center">Vos Suggestions de Carrière</CardTitle>
                <CardDescription className="text-center">Basé sur vos performances et vos intérêts, voici quelques pistes :</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="prose prose-sm md:prose-base max-w-none whitespace-pre-wrap bg-secondary/50 p-4 rounded-md">
                   {state.suggestions.split('\n').map((line, index) => {
                      if (line.startsWith('*') || line.startsWith('-')) {
                        return <p key={index} className="flex items-start"><span className="mr-2 mt-1">✓</span>{line.substring(1).trim()}</p>
                      }
                      return <p key={index}>{line}</p>
                   })}
                </div>
            </CardContent>
             <CardFooter>
                 <form action={dispatch} className="w-full">
                    {/* Re-add hidden fields if another submission is needed */}
                 </form>
             </CardFooter>
        </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Suggestions de Carrière IA</CardTitle>
        <CardDescription>
          Saisissez vos centres d'intérêt pour recevoir des suggestions de carrière personnalisées basées sur vos résultats.
        </CardDescription>
      </CardHeader>
      <form action={dispatch}>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-3 bg-secondary rounded-lg">
                <p className="text-sm text-muted-foreground">Score Modules</p>
                <p className="text-2xl font-bold">{scores.modulesScore}%</p>
            </div>
            <div className="p-3 bg-secondary rounded-lg">
                <p className="text-sm text-muted-foreground">Score Exercices</p>
                <p className="text-2xl font-bold">{scores.exercisesScore}%</p>
            </div>
            <div className="p-3 bg-secondary rounded-lg">
                <p className="text-sm text-muted-foreground">Score Examen</p>
                <p className="text-2xl font-bold">{scores.examScore}%</p>
            </div>
          </div>

          <input type="hidden" name="modulesScore" value={scores.modulesScore} />
          <input type="hidden" name="exercisesScore" value={scores.exercisesScore} />
          <input type="hidden" name="examScore" value={scores.examScore} />

          <div className="space-y-2">
            <Label htmlFor="interests">Vos intérêts</Label>
            <Input
              id="interests"
              name="interests"
              placeholder="Ex: programmation, design, mathématiques"
              required
            />
             {state.fieldErrors?.interests && (
                <p className="text-sm font-medium text-destructive">{state.fieldErrors.interests.join(', ')}</p>
            )}
            <p className="text-sm text-muted-foreground">Séparez plusieurs intérêts par une virgule.</p>
          </div>
          {state.error && !state.fieldErrors && (
            <Alert variant="destructive">
                <AlertTitle>Erreur</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter>
            <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
};

export default CareerSuggestions;
