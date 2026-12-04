import { describe, expect, it } from 'vitest';
import { sampleVocabulary } from './sample-data';
import { findLemma, findLemmaById, validateVocabulary } from './vocabulary';

function expectInvalid(input: unknown, message: string, expectedIndex = 0): void {
  const result = validateVocabulary(input);
  expect(result.isErr()).toBe(true);
  if (result.isErr()) {
    expect(result.error.message).toBe(message);
    if (Array.isArray(input) && input.length > 0) expect(result.error.context).toEqual({ index: expectedIndex });
  }
}

describe('vocabulary model', () => {
  const validEntry = { ...sampleVocabulary[0], partOfSpeech: 'adjective' as const, gender: undefined, article: undefined };

  it('validates the curated sample', () => {
    expect(validateVocabulary(sampleVocabulary).isOk()).toBe(true);
  });

  it('rejects malformed entries with a useful typed error', () => {
    const result = validateVocabulary([{ id: 'chat:noun', lemma: 'chat', frequencyRank: 1, partOfSpeech: 'noun' }]);

    expect(result.isErr()).toBe(true);
    if (result.isErr()) {
      expect(result.error.code).toBe('DATA_INVALID');
      expect(result.error.message).toContain('English gloss');
      expect(result.error.context).toEqual({ index: 0 });
    }
  });

  it('requires nouns to include gender and an article', () => {
    const result = validateVocabulary([{
      id: 'chat:noun', lemma: 'chat', frequencyRank: 1, partOfSpeech: 'noun',
      glosses: [{ text: 'cat' }], writingPrompts: [], forms: [], sources: [],
    }]);

    expect(result.isErr()).toBe(true);
    if (result.isErr()) expect(result.error.message).toBe('Nouns need a gender and article');
  });

  it('requires a positive integer frequency rank', () => {
    for (const frequencyRank of [0, 1.5]) {
      const result = validateVocabulary([{ ...sampleVocabulary[0], frequencyRank }]);

      expect(result.isErr()).toBe(true);
      if (result.isErr()) expect(result.error.message).toBe('Each entry needs a positive integer frequency rank');
    }
  });

  it('validates the optional published source rank', () => {
    expect(validateVocabulary([{ ...validEntry, sourceRank: 1009 }]).isOk()).toBe(true);
    for (const sourceRank of [0, 1.5, Number.NaN, '1009']) {
      expectInvalid([{ ...validEntry, sourceRank }], 'Source rank must be a positive integer when provided');
    }
  });

  it('requires a non-empty array of entry objects', () => {
    for (const input of [null, {}, []]) expectInvalid(input, 'Vocabulary data must be a non-empty array');
    for (const input of [[null], ['entry']]) expectInvalid(input, 'Each vocabulary entry must be an object');
    for (const input of [null, {}, []]) {
      const result = validateVocabulary(input);
      if (result.isErr()) expect(result.error.context).toBeUndefined();
    }
    expect(validateVocabulary([validEntry]).isOk()).toBe(true);
  });

  it('validates required identifiers, rank, and supported parts of speech', () => {
    const invalidEntries = [
      { ...validEntry, id: '' },
      { ...validEntry, id: '   ' },
      { ...validEntry, id: null },
      { ...validEntry, lemma: '' },
      { ...validEntry, lemma: '   ' },
      { ...validEntry, lemma: 17 },
      { ...validEntry, frequencyRank: -1 },
      { ...validEntry, frequencyRank: '1' },
      { ...validEntry, frequencyRank: Number.NaN },
      { ...validEntry, frequencyRank: 0 },
      { ...validEntry, sourceRank: 0 },
      { ...validEntry, partOfSpeech: 'unknown' },
    ];
    const errors = [
      'Each entry needs a non-empty id and lemma', 'Each entry needs a non-empty id and lemma',
      'Each entry needs a non-empty id and lemma', 'Each entry needs a non-empty id and lemma',
      'Each entry needs a non-empty id and lemma', 'Each entry needs a non-empty id and lemma',
      'Each entry needs a positive integer frequency rank', 'Each entry needs a positive integer frequency rank',
      'Each entry needs a positive integer frequency rank',
      'Each entry needs a positive integer frequency rank',
      'Source rank must be a positive integer when provided',
      'Entry has an unsupported part of speech',
    ];
    invalidEntries.forEach((entry, index) => expectInvalid([entry], errors[index]));

    const partsOfSpeech = [
      'adjective', 'adverb', 'article', 'conjunction', 'contraction', 'determiner',
      'interjection', 'numeral', 'noun', 'particle', 'preposition', 'pronoun', 'phrase', 'verb',
    ] as const;
    for (const partOfSpeech of partsOfSpeech) {
      const entry = partOfSpeech === 'noun'
        ? { ...validEntry, partOfSpeech, gender: 'feminine' as const, article: 'la' }
        : { ...validEntry, partOfSpeech };
      expect(validateVocabulary([entry]).isOk()).toBe(true);
    }
  });

  it('rejects duplicate ids', () => {
    expectInvalid([validEntry, validEntry], 'Duplicate vocabulary id: être:verb', 1);
  });

  it('validates glosses, writing prompts, forms, and source attribution', () => {
    const invalidEntries: [unknown, string][] = [
      [{ ...validEntry, glosses: [] }, 'Each entry needs at least one non-empty English gloss'],
      [{ ...validEntry, glosses: [{ text: '' }] }, 'Each entry needs at least one non-empty English gloss'],
      [{ ...validEntry, glosses: [{ text: '   ' }] }, 'Each entry needs at least one non-empty English gloss'],
      [{ ...validEntry, glosses: [null] }, 'Each entry needs at least one non-empty English gloss'],
      [{ ...validEntry, glosses: [{ text: 'good' }, { text: '' }] }, 'Each entry needs at least one non-empty English gloss'],
      [{ ...validEntry, writingPrompts: [null] }, 'Entry has an invalid writing prompt'],
      [{ ...validEntry, writingPrompts: [{ english: '', acceptedAnswers: [{ text: 'ok' }] }] }, 'Entry has an invalid writing prompt'],
      [{ ...validEntry, writingPrompts: [{ english: 'ok', acceptedAnswers: [] }] }, 'Entry has an invalid writing prompt'],
      [{ ...validEntry, writingPrompts: [{ english: 'ok', acceptedAnswers: [null] }] }, 'Entry has an invalid writing prompt'],
      [{ ...validEntry, writingPrompts: [{ english: 'ok', acceptedAnswers: [{ text: '' }] }] }, 'Entry has an invalid writing prompt'],
      [{ ...validEntry, writingPrompts: [{ english: 'ok', acceptedAnswers: [{ text: 'good' }, { text: '' }] }] }, 'Entry has an invalid writing prompt'],
      [{ ...validEntry, forms: [null] }, 'Entry has an invalid inflected form'],
      [{ ...validEntry, forms: [{ form: '', grammaticalCue: 'plural' }] }, 'Entry has an invalid inflected form'],
      [{ ...validEntry, forms: [{ form: 'chats', grammaticalCue: '' }] }, 'Entry has an invalid inflected form'],
      [{ ...validEntry, forms: [{ form: 'chats', grammaticalCue: 'plural', writingPrompt: null }] }, 'Entry has an invalid inflected form'],
      [{ ...validEntry, sources: [null] }, 'Entry has invalid source attribution'],
      [{ ...validEntry, sources: [{ name: '', url: 'https://example.com', license: 'CC' }] }, 'Entry has invalid source attribution'],
      [{ ...validEntry, sources: [{ name: 'source', url: '', license: 'CC' }] }, 'Entry has invalid source attribution'],
      [{ ...validEntry, sources: [{ name: 'source', url: 'https://example.com', license: '' }] }, 'Entry has invalid source attribution'],
    ];
    for (const [entry, message] of invalidEntries) expectInvalid([entry], message);
  });

  it('accepts a valid source and an inflected form without a writing prompt', () => {
    const entry = {
      ...validEntry,
      forms: [{ form: 'chats', grammaticalCue: 'plural' }],
      sources: [{ name: 'TLFi', url: 'https://example.com', license: 'CC BY-SA' }],
    };
    expect(validateVocabulary([entry]).isOk()).toBe(true);
  });

  it('validates noun gender and article independently', () => {
    const noun = { ...validEntry, partOfSpeech: 'noun' as const, gender: 'feminine' as const, article: 'la' };
    expect(validateVocabulary([noun]).isOk()).toBe(true);
    expectInvalid([{ ...noun, gender: 'neutral' }], 'Nouns need a gender and article');
    expectInvalid([{ ...noun, gender: undefined }], 'Nouns need a gender and article');
    expectInvalid([{ ...noun, article: '' }], 'Nouns need a gender and article');
  });

  it('reports the index of the first invalid item', () => {
    const result = validateVocabulary([validEntry, { ...validEntry, id: '' }]);
    expect(result.isErr()).toBe(true);
    if (result.isErr()) expect(result.error.context).toEqual({ index: 1 });
  });

  it('keeps same-spelling entries distinct by lemma and part of speech', () => {
    const noun = findLemma(sampleVocabulary, 'livre', 'noun');
    const verb = findLemma(sampleVocabulary, 'livrer', 'verb');

    expect(noun._unsafeUnwrap().id).toBe('livre:noun');
    expect(verb._unsafeUnwrap().id).toBe('livrer:verb');
    expect(findLemmaById(sampleVocabulary, 'livrer:verb')._unsafeUnwrap().lemma).toBe('livrer');
  });

  it('returns a typed error for missing entries', () => {
    const result = findLemma(sampleVocabulary, 'inconnu', 'noun');

    expect(result.isErr()).toBe(true);
    if (result.isErr()) {
      expect(result.error.code).toBe('DATA_NOT_FOUND');
      expect(result.error.message).toBe('Vocabulary lemma was not found');
      expect(result.error.context).toEqual({ lemma: 'inconnu', partOfSpeech: 'noun' });
    }
    const missingId = findLemmaById(sampleVocabulary, 'inconnu');
    expect(missingId.isErr()).toBe(true);
    if (missingId.isErr()) {
      expect(missingId.error.code).toBe('DATA_NOT_FOUND');
      expect(missingId.error.message).toBe('Vocabulary entry was not found');
      expect(missingId.error.context).toEqual({ id: 'inconnu' });
    }
  });

  it('finds entries by exact id, lemma, and part of speech', () => {
    expect(findLemma(sampleVocabulary, 'livre', 'noun')._unsafeUnwrap().id).toBe('livre:noun');
    expect(findLemmaById(sampleVocabulary, 'livre:noun')._unsafeUnwrap().partOfSpeech).toBe('noun');
    expect(findLemma(sampleVocabulary, 'livre', 'verb').isErr()).toBe(true);
    expect(findLemmaById(sampleVocabulary, 'missing').isErr()).toBe(true);
  });
});
