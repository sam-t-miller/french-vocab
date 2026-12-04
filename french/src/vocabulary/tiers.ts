import type { VocabularyLemma } from './types';

export const vocabularyTiers = [100, 250, 500, 1000] as const;
export type VocabularyTier = (typeof vocabularyTiers)[number];

/** Tiers that the supplied vocabulary can fill completely. */
export function availableVocabularyTiers(vocabulary: readonly VocabularyLemma[]): readonly VocabularyTier[] {
  return vocabularyTiers.filter((tier) => vocabulary.filter((entry) => entry.frequencyRank <= tier).length >= tier);
}

export function entriesForTier(vocabulary: readonly VocabularyLemma[], tier: VocabularyTier): readonly VocabularyLemma[] {
  return vocabulary
    .filter((entry) => entry.frequencyRank <= tier)
    .toSorted((a, b) => a.frequencyRank - b.frequencyRank);
}
