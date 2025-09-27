
'use server';

import { getSuggestedProducts, SuggestedProductsInput, SuggestedProductsOutput } from '@/ai/flows/ai-suggested-products';

type SuggestionsResult = SuggestedProductsOutput | { error: string };

export async function getSuggestions(input: SuggestedProductsInput): Promise<SuggestionsResult> {
  if (process.env.NODE_ENV === 'development' && !process.env.GOOGLE_API_KEY) {
    console.log("Skipping AI suggestions in development without GOOGLE_API_KEY.");
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      suggestedProducts: ['ErgoFlex Office Chair', 'Nomad Leather Backpack'],
      reasoning: "These products are suggested because they complement your current selection and are popular among our customers."
    };
  }

  try {
    const result = await getSuggestedProducts(input);
    return result;
  } catch (error) {
    console.error("Error getting AI suggestions:", error);
    return { error: 'Failed to get suggestions at this time.' };
  }
}
