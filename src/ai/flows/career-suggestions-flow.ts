'use server';

/**
 * @fileOverview A career suggestion AI agent based on student performance.
 *
 * - getCareerSuggestions - A function that provides career suggestions based on student performance.
 * - CareerSuggestionsInput - The input type for the getCareerSuggestions function.
 * - CareerSuggestionsOutput - The return type for the getCareerSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerSuggestionsInputSchema = z.object({
  modulesScore: z
    .number()
    .describe('The score achieved in the course modules (0-100).'),
  exercisesScore: z
    .number()
    .describe('The score achieved in the exercises (0-100).'),
  examScore: z
    .number()
    .describe('The score achieved in the exam simulations (0-100).'),
  interests: z
    .string()
    .describe('The student interests, separated by commas, e.g. programming,design,math.'),
});
export type CareerSuggestionsInput = z.infer<typeof CareerSuggestionsInputSchema>;

const CareerSuggestionsOutputSchema = z.object({
  careerSuggestions: z
    .string()
    .describe(
      'A list of career suggestions based on the student performance and interests.'
    ),
});
export type CareerSuggestionsOutput = z.infer<typeof CareerSuggestionsOutputSchema>;

export async function getCareerSuggestions(
  input: CareerSuggestionsInput
): Promise<CareerSuggestionsOutput> {
  return careerSuggestionsFlow(input);
}

const careerSuggestionsPrompt = ai.definePrompt({
  name: 'careerSuggestionsPrompt',
  input: {schema: CareerSuggestionsInputSchema},
  output: {schema: CareerSuggestionsOutputSchema},
  prompt: `You are an expert career counselor for BacPro students in Morocco.

Based on the student's performance in different areas and their stated interests, provide a list of relevant career suggestions.

Modules Score: {{modulesScore}}
Exercises Score: {{exercisesScore}}
Exam Score: {{examScore}}
Interests: {{interests}}

Consider that good scores means above 70, and low scores means below 50. Use all available information to make a determination.
Also, take into account that BacPro is a vocational training program that focuses on providing students with the skills and knowledge they need to enter the workforce.
Therefore, the career suggestions should be practical and relevant to the job market in Morocco.
`,
});

const careerSuggestionsFlow = ai.defineFlow(
  {
    name: 'careerSuggestionsFlow',
    inputSchema: CareerSuggestionsInputSchema,
    outputSchema: CareerSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await careerSuggestionsPrompt(input);
    return output!;
  }
);
