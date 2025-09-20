'use server';

import { getCareerSuggestions } from '@/ai/flows/career-suggestions-flow';
import type { CareerSuggestionsInput } from '@/ai/flows/career-suggestions-flow';
import { z } from 'zod';

const ActionInputSchema = z.object({
  modulesScore: z.number(),
  exercisesScore: z.number(),
  examScore: z.number(),
  interests: z.string().min(3, { message: 'Veuillez saisir au moins un intérêt.' }),
});

type ActionState = {
  suggestions?: string;
  error?: string;
  fieldErrors?: {
    interests?: string[];
  }
};

export async function getCareerSuggestionsAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  
  const validatedFields = ActionInputSchema.safeParse({
    modulesScore: Number(formData.get('modulesScore')),
    exercisesScore: Number(formData.get('exercisesScore')),
    examScore: Number(formData.get('examScore')),
    interests: formData.get('interests'),
  });
  
  if (!validatedFields.success) {
    return {
      error: 'Veuillez corriger les erreurs ci-dessous.',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const input: CareerSuggestionsInput = validatedFields.data;

  try {
    const result = await getCareerSuggestions(input);
    return { suggestions: result.careerSuggestions };
  } catch (e) {
    console.error(e);
    return { error: "Une erreur est survenue lors de la génération des suggestions. Veuillez réessayer." };
  }
}
