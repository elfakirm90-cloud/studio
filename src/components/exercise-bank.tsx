import { exercices } from '@/lib/data';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Lightbulb } from 'lucide-react';

const ExerciseBank = () => {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">Banque d'Exercices</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Mettez vos connaissances à l'épreuve avec une grande variété d'exercices corrigés et d'explications détaillées.</p>
      </div>
      <div className="max-w-4xl mx-auto">
        <Accordion type="single" collapsible className="w-full space-y-4">
          {exercices.map((exo) => (
            <AccordionItem value={`item-${exo.id}`} key={exo.id} className="border-b-0">
              <AccordionTrigger className="text-left hover:no-underline bg-card border rounded-lg p-4 data-[state=open]:rounded-b-none data-[state=open]:border-b-0 transition-all">
                <div className="flex items-center gap-4 w-full">
                  <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">{exo.materia}</Badge>
                  <span className="font-semibold flex-1">{exo.pregunta}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 bg-card border border-t-0 rounded-lg rounded-t-none">
                <p className="text-sm text-muted-foreground mb-4">Options : {exo.opciones.join(' | ')}</p>
                <div className="flex items-start gap-3 p-4 bg-green-50 text-green-800 rounded-md border border-green-200 mb-4">
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="font-bold">Réponse Correcte :</p>
                        <p>{exo.respuestaCorrecta}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3 p-4 bg-amber-50 text-amber-800 rounded-md border border-amber-200">
                    <Lightbulb className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="font-bold">Explication :</p>
                        <p className="mt-1">{exo.explicacion}</p>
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
