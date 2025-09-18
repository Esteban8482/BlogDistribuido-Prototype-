'use server';

/**
 * @fileOverview This file defines a Genkit flow for summarizing uploaded resources.
 *
 * - summarizeResource - A function that takes resource content and returns a summary.
 * - SummarizeResourceInput - The input type for the summarizeResource function, including the resource content.
 * - SummarizeResourceOutput - The return type for the summarizeResource function, which is the summary text.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeResourceInputSchema = z.object({
  resourceContent: z
    .string()
    .describe('The content of the resource to be summarized.'),
});
export type SummarizeResourceInput = z.infer<typeof SummarizeResourceInputSchema>;

const SummarizeResourceOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the resource content.'),
});
export type SummarizeResourceOutput = z.infer<typeof SummarizeResourceOutputSchema>;

export async function summarizeResource(input: SummarizeResourceInput): Promise<SummarizeResourceOutput> {
  return summarizeResourceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeResourcePrompt',
  input: {schema: SummarizeResourceInputSchema},
  output: {schema: SummarizeResourceOutputSchema},
  prompt: `You are an expert summarizer, skilled at extracting the core essence of documents. Please provide a concise summary of the following resource content:\n\nResource Content: {{{resourceContent}}}`,
});

const summarizeResourceFlow = ai.defineFlow(
  {
    name: 'summarizeResourceFlow',
    inputSchema: SummarizeResourceInputSchema,
    outputSchema: SummarizeResourceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
