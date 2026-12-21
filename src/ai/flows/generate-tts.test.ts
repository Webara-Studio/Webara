import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  defineFlow: vi.fn((...args: unknown[]) => args[1]),
  generate: vi.fn(async (...args: unknown[]) => {
    void args;
    return { media: { url: 'data:audio/wav;base64,AAAA' } };
  }),
  currentModel: vi.fn((...args: [string]) => `current:${args[0]}`),
}));

vi.mock('@/ai/genkit', () => ({
  ai: {
    defineFlow: mocks.defineFlow,
    generate: mocks.generate,
  },
}));

vi.mock('@genkit-ai/google-genai', () => ({
  googleAI: { model: mocks.currentModel },
}));

import { generateTts } from './generate-tts';

describe('generateTts', () => {
  beforeEach(() => {
    mocks.defineFlow.mockClear();
    mocks.generate.mockClear();
    mocks.currentModel.mockClear();
  });

  it('uses the supported TTS model and returns its WAV media unchanged', async () => {
    const result = await generateTts('Hello from Webara.');

    expect(mocks.currentModel).toHaveBeenCalledWith('gemini-3.8-flash-tts');
    expect(mocks.generate).toHaveBeenCalledWith(
      expect.objectContaining({
        model: 'current:gemini-3.8-flash-tts',
        prompt: [{ text: 'Hello from Webara.' }],
        config: expect.objectContaining({
          speechConfig: expect.objectContaining({
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Algenib' },
            },
          }),
        }),
      })
    );
    expect(result).toEqual({ media: 'data:audio/wav;base64,AAAA' });
  });
});
