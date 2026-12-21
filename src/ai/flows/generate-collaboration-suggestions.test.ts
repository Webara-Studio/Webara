import { describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  definePrompt: vi.fn((...args: [unknown]) => {
    void args;
    return vi.fn();
  }),
  defineFlow: vi.fn((...args: [unknown, unknown]) => {
    void args;
    return undefined;
  }),
}));

vi.mock('@/ai/genkit', () => ({ ai: mocks }));

import './generate-collaboration-suggestions';

describe('collaboration suggestions output schema', () => {
  it('accepts 10 suggestions and rejects 11', () => {
    const promptConfig = mocks.definePrompt.mock.calls[0]?.[0] as unknown as {
      output: { schema: { safeParse: (input: unknown) => { success: boolean } } };
    };
    const schema = promptConfig.output.schema;

    expect(
      schema.safeParse({
        suggestions: Array.from({ length: 10 }, (_, index) => `Suggestion ${index + 1}`),
      }).success
    ).toBe(true);
    expect(
      schema.safeParse({
        suggestions: Array.from({ length: 11 }, (_, index) => `Suggestion ${index + 1}`),
      }).success
    ).toBe(false);
  });
});
