import { exercices } from '@/lib/data';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';

const ExerciseBank = () => {
  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8 text-center">Banque d'Exercices</h1>
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {exercices.map((exo) => (
            <AccordionItem value={`item-${exo.id}`} key={exo.id}>
              <AccordionTrigger className="text-left hover:no-underline">
                <div className="flex items-center gap-4">
                  <Badge variant="secondary">{exo.materia}</Badge>
                  <span className="font-semibold">{exo.pregunta}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 bg-secondary/50 rounded-md">
                <p className="text-sm text-muted-foreground mb-4">Options : {exo.opciones.join(', ')}</p>
                <div className="flex items-start gap-2 p-3 bg-background rounded-md border border-green-200">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mt-1" />
                    <div>
                        <p className="font-bold text-green-700">Réponse Correcte : {exo.respuestaCorrecta}</p>
                        <p className="text-muted-foreground mt-1">{exo.explicacion}</p>
                    </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default ExerciseBank;
