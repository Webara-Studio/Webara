import { describe, expect, it } from 'vitest';
import { QuoteFormSchema } from './types';

describe('QuoteFormSchema', () => {
  it('accepts a valid quote request', () => {
    expect(
      QuoteFormSchema.safeParse({
        name: 'Client Name',
        email: 'client@example.com',
        websiteNeeds: 'A clear description of the requested website work.',
        collaborationPreferences: 'Open to a short call.',
        budget: 'To be discussed.',
      }).success
    ).toBe(true);
  });

  it('rejects invalid email and undersized required fields', () => {
    expect(
      QuoteFormSchema.safeParse({
        name: 'A',
        email: 'not-an-email',
        websiteNeeds: 'Too short',
      }).success
    ).toBe(false);
  });
});
