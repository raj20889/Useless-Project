'use server';
/**
 * @fileOverview Generates a useless friend match based on uploaded images.
 *
 * - generateUselessFriendMatch - A function that generates a useless friend match.
 * - GenerateUselessFriendMatchInput - The input type for the generateUselessFriendMatch function.
 * - GenerateUselessFriendMatchOutput - The return type for the generateUselessFriendMatch function.
 */

import {z} from 'genkit';

// Note: The AI flow is disabled. This file defines the types for the random matcher.

export const GenerateUselessFriendMatchInputSchema = z.object({
  image1DataUri: z.string(),
  image2DataUri: z.string(),
  image3DataUri: z.string(),
  scenario: z.enum(['girls-seeking-boy', 'boys-seeking-girl']),
});
export type GenerateUselessFriendMatchInput = z.infer<typeof GenerateUselessFriendMatchInputSchema>;

export const GenerateUselessFriendMatchOutputSchema = z.object({
  uselessFriend: z.object({
    index: z.number(),
    reason: z.string(),
  }),
  beautifulCouple: z.object({
    index1: z.number(),
    index2: z.number(),
    reason: z.string(),
  }),
});
export type GenerateUselessFriendMatchOutput = z.infer<typeof GenerateUselessFriendMatchOutputSchema>;

// This function is not called directly. It's here to satisfy type imports.
export async function generateUselessFriendMatch(
  input: GenerateUselessFriendMatchInput
): Promise<GenerateUselessFriendMatchOutput> {
  throw new Error('This function is disabled. Use the random matcher in actions.ts');
}
