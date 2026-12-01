import { describe, expect, it } from 'vitest';
import { sampleVocabulary } from './sample-data';
import { buildQuizSession, gradeAnswer, isCorrectChoice, normalizeAnswer } from './quiz';

const predictable = () => 0.37;

describe('answer normalization and grading', () => {
  const writing = buildQuizSession(sampleVocabulary, {
    mode: 'writing', tier: 1000, selection: 'all', random: predictable,
  });
  const sommes = writing.find((question) => question.french === 'sommes')!;
  const etre = writing.find((question) => question.french === 'être')!;

  it.each([
    ['  NOUS   SOMMES! ', true, 'case, repeated spaces, and outer punctuation are harmless'],
    ['nous sommes', true, 'the curated target form is accepted'],
    ['nous sont', false, 'a wrong person/form is rejected'],
    ['etre', false, 'missing accents remain significant'],
    ['nous-sommes', false, 'internal hyphens remain significant'],
    ["l'ami", false, 'internal apostrophes remain significant'],
  ])('grades %j as %s (%s)', (answer, expected) => {
    expect(gradeAnswer(sommes, answer).correct).toBe(expected);
  });

  it('normalizes canonically equivalent Unicode and curly apostrophes', () => {
    expect(normalizeAnswer('  ÊTRE. ')).toBe('être');
    expect(normalizeAnswer('l’ami')).toBe("l'ami");
    expect(gradeAnswer(etre, 'ÊTRE!').correct).toBe(true);
  });

  it('accepts explicitly curated alternatives only', () => {
    const alternative = {
      ...etre,
      acceptedAnswers: ['être', 'être là'],
    };
    expect(gradeAnswer(alternative, 'être là').correct).toBe(true);
    expect(gradeAnswer(alternative, 'être ici').correct).toBe(false);
  });
});

describe('quiz generation', () => {
  it('is repeatable with a seeded random source and stays in the selected tier', () => {
    const options = { mode: 'writing' as const, tier: 250, count: 10, random: predictable };
    const first = buildQuizSession(sampleVocabulary, options);
    const second = buildQuizSession(sampleVocabulary, options);
    expect(first.map((question) => question.id)).toEqual(second.map((question) => question.id));
    expect(first.every((question) => question.lemmaId === 'être:verb' || question.lemmaId === 'livre:noun')).toBe(true);
    expect(new Set(first.map((question) => question.id)).size).toBe(first.length);
  });

  it('creates four distinct reading choices when four distinct glosses exist', () => {
    const question = buildQuizSession(sampleVocabulary, {
      mode: 'reading', tier: 1000, count: 1, random: predictable,
    })[0];
    expect(question.choices).toHaveLength(4);
    expect(new Set(question.choices.map((choice) => normalizeAnswer(choice.text))).size).toBe(4);
    expect(question.choices.filter((choice) => isCorrectChoice(question, choice))).toHaveLength(1);
  });

  it('keeps same-spelling entries separate and gives inflected forms a cue', () => {
    const questions = buildQuizSession(sampleVocabulary, {
      mode: 'reading', tier: 1000, count: 20, random: predictable,
    });
    const noun = questions.find((question) => question.lemmaId === 'livre:noun' && question.french === 'livre')!;
    const verb = questions.find((question) => question.lemmaId === 'livrer:verb' && question.french === 'livre')!;
    expect(noun.id).not.toBe(verb.id);
    expect(verb.prompt).toContain('present');
    expect(noun.choices.find((choice) => isCorrectChoice(noun, choice))?.text).toBe('book');
    expect(verb.choices.find((choice) => isCorrectChoice(verb, choice))?.text).toBe('to deliver');
  });

  it('targets weak and unseen items, and can select previously missed items', () => {
    const writing = buildQuizSession(sampleVocabulary, {
      mode: 'writing', tier: 1000, count: 10, selection: 'weak-new',
      progress: {
        'être:verb#0': { seen: true, recentAnswers: [false, false], correctCount: 1, attemptCount: 5 },
        'être:verb#1': { seen: true, recentAnswers: [false], correctCount: 0, attemptCount: 1 },
        'livre:noun#0': { seen: true, recentAnswers: [true], correctCount: 4, attemptCount: 4 },
      },
      random: predictable,
    });
    expect(writing.map((question) => question.id)).toContain('être:verb#0');
    expect(writing.map((question) => question.id)).toContain('être:verb#1');
    const missed = buildQuizSession(sampleVocabulary, {
      mode: 'writing', tier: 1000, selection: 'missed',
      progress: { 'être:verb#1': { seen: true, recentAnswers: [false], correctCount: 0, attemptCount: 1 } },
      random: predictable,
    });
    expect(missed.map((question) => question.id)).toEqual(['être:verb#1']);
  });

  it('returns a shorter session when fewer eligible prompts exist', () => {
    const questions = buildQuizSession(sampleVocabulary, {
      mode: 'writing', tier: 100, count: 10, random: predictable,
    });
    expect(questions.length).toBeLessThan(10);
    expect(questions.length).toBeGreaterThan(0);
  });
});
