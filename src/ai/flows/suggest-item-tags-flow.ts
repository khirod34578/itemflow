'use server';
/**
 * @fileOverview A Genkit flow that suggests relevant tags or categories for an item based on its name and description.
 *
 * - suggestItemTags - A function that handles the item tag suggestion process.
 * - SuggestItemTagsInput - The input type for the suggestItemTags function.
 * - SuggestItemTagsOutput - The return type for the suggestItemTags function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SuggestItemTagsInputSchema = z.object({
  name: z.string().describe("The name of the item for which to suggest tags."),
  description: z.string().describe("A detailed description of the item for which to suggest tags."),
});
export type SuggestItemTagsInput = z.infer<typeof SuggestItemTagsInputSchema>;

const SuggestItemTagsOutputSchema = z.object({
  tags: z.array(z.string()).describe("An array of relevant tags or categories suggested for the item."),
});
export type SuggestItemTagsOutput = z.infer<typeof SuggestItemTagsOutputSchema>;

export async function suggestItemTags(input: SuggestItemTagsInput): Promise<SuggestItemTagsOutput> {
  return suggestItemTagsFlow(input);
}

const suggestItemTagsPrompt = ai.definePrompt({
  name: 'suggestItemTagsPrompt',
  input: { schema: SuggestItemTagsInputSchema },
  output: { schema: SuggestItemTagsOutputSchema },
  prompt: `You are an expert at categorizing items and suggesting relevant tags.

Based on the item's name and description, suggest a list of 3-5 concise, relevant tags or categories. The tags should be comma-separated strings. Do not include any additional text or explanations, just the JSON output.

Item Name: {{{name}}}
Item Description: {{{description}}}`,
});

const suggestItemTagsFlow = ai.defineFlow(
  {
    name: 'suggestItemTagsFlow',
    inputSchema: SuggestItemTagsInputSchema,
    outputSchema: SuggestItemTagsOutputSchema,
  },
  async (input) => {
    const { output } = await suggestItemTagsPrompt(input);
    return output!;
  }
);
