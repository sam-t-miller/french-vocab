import { describe, expect, it } from 'vitest';
import { sampleVocabulary } from './sample-data';
import { availableVocabularyTiers, entriesForTier } from './tiers';
import { top1000Vocabulary } from './top1000-data';
import { validateVocabulary } from './vocabulary';
import type { VocabularyLemma } from './types';

function rankedVocabulary(count: number): VocabularyLemma[] {
  return Array.from({ length: count }, (_, index) => ({
    ...sampleVocabulary[0],
    id: `word-${index + 1}:noun`,
    lemma: `word-${index + 1}`,
    frequencyRank: index + 1,
  }));
}

describe('vocabulary tiers', () => {
  it('only enables tiers fully backed by the bundled data', () => {
    expect(availableVocabularyTiers(top1000Vocabulary)).toEqual([100, 250, 500, 1000]);
    expect(availableVocabularyTiers(rankedVocabulary(500))).toEqual([100, 250, 500]);
  });

  it('bundles exactly the entries needed by every advertised tier', () => {
    expect(validateVocabulary(top1000Vocabulary).isOk()).toBe(true);
    expect(top1000Vocabulary).toHaveLength(1000);
    for (const tier of [100, 250, 500, 1000] as const) {
      expect(entriesForTier(top1000Vocabulary, tier)).toHaveLength(tier);
    }
    expect(top1000Vocabulary[999].sourceRank).toBe(1009);
  });

  it('does not treat a large but out-of-tier list as complete tier coverage', () => {
    const laterRanks = rankedVocabulary(1000).map((entry, index) => ({
      ...entry,
      frequencyRank: index + 1001,
    }));

    expect(availableVocabularyTiers(laterRanks)).toEqual([]);
  });

  it('returns exactly the ranked entries requested for a tier', () => {
    const vocabulary = rankedVocabulary(1000);

    expect(entriesForTier(vocabulary, 100)).toHaveLength(100);
    expect(entriesForTier(vocabulary, 250)).toHaveLength(250);
    expect(entriesForTier(vocabulary, 500)).toHaveLength(500);
    expect(entriesForTier(vocabulary, 1000)).toHaveLength(1000);
    expect(entriesForTier([...vocabulary].reverse(), 250).map((entry) => entry.frequencyRank))
      .toEqual(Array.from({ length: 250 }, (_, index) => index + 1));
  });
});
