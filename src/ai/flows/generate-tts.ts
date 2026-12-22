'use server';
/**
 * @fileOverview A Text-to-Speech (TTS) generation flow.
 *
 * - generateTts - A function that converts text to speech.
 * - TtsInput - The input type for the generateTts function.
 * - TtsOutput - The return type for the generateTts function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const TtsInputSchema = z.string();
export type TtsInput = z.infer<typeof TtsInputSchema>;

const TtsOutputSchema = z.object({
  media: z.string().describe('The base64-encoded WAV audio data URI.'),
});
export type TtsOutput = z.infer<typeof TtsOutputSchema>;

export async function generateTts(input: TtsInput): Promise<TtsOutput> {
  return generateTtsFlow(input);
}

const generateTtsFlow = ai.defineFlow(
  {
    name: 'generateTtsFlow',
    inputSchema: TtsInputSchema,
    outputSchema: TtsOutputSchema,
  },
  async (query) => {
    const { media } = await ai.generate({
      model: googleAI.model('gemini-3.8-flash-tts'),
      config: {
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: [{ text: query }],
    });
    if (!media?.url) {
      throw new Error('no media returned');
    }
    return { media: media.url };
  }
);
