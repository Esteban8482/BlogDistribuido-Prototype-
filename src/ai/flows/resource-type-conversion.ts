'use server';

/**
 * @fileOverview A resource type conversion AI agent.
 *
 * - convertResource - A function that handles the resource conversion process.
 * - ConvertResourceInput - The input type for the convertResource function.
 * - ConvertResourceOutput - The return type for the convertResource function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConvertResourceInputSchema = z.object({
  resourceDataUri: z
    .string()
    .describe(
      'The resource to convert, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'      
    ),
  targetType: z.string().describe('The target file type to convert the resource to.'),
});
export type ConvertResourceInput = z.infer<typeof ConvertResourceInputSchema>;

const ConvertResourceOutputSchema = z.object({
  convertedResourceDataUri: z
    .string()
    .describe(
      'The converted resource, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'      
    ),
});
export type ConvertResourceOutput = z.infer<typeof ConvertResourceOutputSchema>;

export async function convertResource(input: ConvertResourceInput): Promise<ConvertResourceOutput> {
  return convertResourceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'convertResourcePrompt',
  input: {schema: ConvertResourceInputSchema},
  output: {schema: ConvertResourceOutputSchema},
  prompt: `You are a file conversion expert. The user will provide you with a file in one format, and you will convert it to another format, returning it as a data URI.

Original Resource: {{media url=resourceDataUri}}
Target Type: {{{targetType}}}`,
});

const convertResourceFlow = ai.defineFlow(
  {
    name: 'convertResourceFlow',
    inputSchema: ConvertResourceInputSchema,
    outputSchema: ConvertResourceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
