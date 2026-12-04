import type { VocabularyLemma } from './types';

/**
 * Small domain fixture for validating the model before importing a sourced
 * frequency-ranked vocabulary release. Entries are hand-authored examples.
 */
export const sampleVocabulary: readonly VocabularyLemma[] = [
  {
    id: 'être:verb',
    lemma: 'être',
    frequencyRank: 12,
    partOfSpeech: 'verb',
    glosses: [{ text: 'to be' }],
    writingPrompts: [{ english: 'to be', acceptedAnswers: [{ text: 'être' }] }],
    forms: [
      {
        form: 'suis',
        grammaticalCue: 'present, first-person singular',
        writingPrompt: {
          english: 'I am',
          acceptedAnswers: [{ text: 'je suis' }],
        },
      },
      {
        form: 'sommes',
        grammaticalCue: 'present, first-person plural',
        writingPrompt: {
          english: 'we are',
          acceptedAnswers: [{ text: 'nous sommes' }],
        },
      },
    ],
    sources: [],
  },
  {
    id: 'livre:noun',
    lemma: 'livre',
    frequencyRank: 190,
    partOfSpeech: 'noun',
    gender: 'masculine',
    article: 'le',
    glosses: [{ text: 'book' }],
    writingPrompts: [{ english: 'book', acceptedAnswers: [{ text: 'livre' }, { text: 'bouquin', note: 'colloquial' }] }],
    forms: [
      {
        form: 'livres',
        grammaticalCue: 'plural',
        writingPrompt: {
          english: 'books',
          acceptedAnswers: [{ text: 'livres' }],
        },
      },
    ],
    sources: [],
  },
  {
    id: 'livrer:verb',
    lemma: 'livrer',
    frequencyRank: 340,
    partOfSpeech: 'verb',
    glosses: [{ text: 'to deliver' }],
    writingPrompts: [{ english: 'to deliver', acceptedAnswers: [{ text: 'livrer' }] }],
    forms: [
      {
        form: 'livre',
        grammaticalCue: 'present, first-person singular or third-person singular',
      },
    ],
    sources: [],
  },
  {
    id: 'beau:adjective',
    lemma: 'beau',
    frequencyRank: 670,
    partOfSpeech: 'adjective',
    glosses: [{ text: 'beautiful', senseCue: 'masculine singular' }],
    writingPrompts: [{ english: 'beautiful (masculine singular)', acceptedAnswers: [{ text: 'beau' }] }],
    forms: [
      {
        form: 'belle',
        grammaticalCue: 'feminine singular',
        writingPrompt: {
          english: 'beautiful (feminine singular)',
          acceptedAnswers: [{ text: 'belle' }],
        },
      },
      {
        form: 'beaux',
        grammaticalCue: 'masculine plural',
        writingPrompt: {
          english: 'beautiful (masculine plural)',
          acceptedAnswers: [{ text: 'beaux' }],
        },
      },
    ],
    sources: [],
  },
  {
    id: 'et:conjunction',
    lemma: 'et',
    frequencyRank: 980,
    partOfSpeech: 'conjunction',
    glosses: [{ text: 'and' }],
    writingPrompts: [{ english: 'and', acceptedAnswers: [{ text: 'et' }] }],
    forms: [],
    sources: [],
  },
];
