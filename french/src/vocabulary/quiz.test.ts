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
    expect(normalizeAnswer('E\u0302TRE')).toBe('être');
    expect(normalizeAnswer('l’ami')).toBe("l'ami");
    expect(gradeAnswer(etre, 'ÊTRE!').correct).toBe(true);
  });

  it.each([
    ['  « ÊTRE?! »  ', 'être'],
    ["l‘ami", "l'ami"],
    ["lʼami", "l'ami"],
    ['bonjour,', 'bonjour'],
    ['«bonjour»', 'bonjour'],
    ['un-deux', 'un-deux'],
    ['a,b', 'a,b'],
    ['a (b)', 'a (b'],
  ])('normalizes %j to %j', (input, expected) => {
    expect(normalizeAnswer(input)).toBe(expected);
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
  const twoLemmaPool = [
    { ...sampleVocabulary[0], forms: [], frequencyRank: 1 },
    { ...sampleVocabulary[1], forms: [], frequencyRank: 2 },
  ];
  const twelveLemmaPool = Array.from({ length: 12 }, (_, index) => ({
    ...sampleVocabulary[0],
    id: `item-${index}`,
    lemma: `item-${index}`,
    frequencyRank: index + 1,
    glosses: [{ text: `word ${index}` }],
    writingPrompts: [{ english: `word ${index}`, acceptedAnswers: [{ text: `item-${index}` }] }],
    forms: [],
  }));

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

  it('keeps the tier boundary inclusive and shuffles selected questions', () => {
    const values = [0, 0.75];
    let call = 0;
    const questions = buildQuizSession(twoLemmaPool, {
      mode: 'reading', tier: 2, count: 2, random: () => values[call++] ?? 0.75,
    });
    expect(questions.map((question) => question.lemmaId)).toEqual(['livre:noun', 'être:verb']);
    expect(buildQuizSession(twoLemmaPool, {
      mode: 'reading', tier: 1, count: 5, random: predictable,
    }).map((question) => question.lemmaId)).toEqual(['être:verb']);
  });

  it('uses the exact reading prompt, answer, and empty writing-answer data', () => {
    const questions = buildQuizSession(sampleVocabulary, {
      mode: 'reading', tier: 1000, count: 20, random: predictable,
    });
    const inflected = questions.find((question) => question.id === 'être:verb#2')!;
    expect(inflected.prompt).toBe('sommes (present, first-person plural)');
    expect(inflected.readingAnswer).toBe('to be');
    expect(inflected.acceptedAnswers).toEqual([]);
    expect(questions.find((question) => question.id === 'être:verb#0')?.prompt).toBe('être');

    const writing = buildQuizSession(sampleVocabulary, {
      mode: 'writing', tier: 1000, count: 20, random: predictable,
    });
    expect(writing.find((question) => question.id === 'être:verb#2')?.prompt).toBe('we are');
    expect(writing.find((question) => question.id === 'être:verb#2')?.acceptedAnswers).toEqual(['nous sommes']);
    expect(writing.every((question) => question.choices.length === 0)).toBe(true);
    expect(buildQuizSession(sampleVocabulary, {
      mode: 'writing', tier: 1000, count: 20, random: predictable,
    }).map((question) => question.id)).toEqual(writing.map((question) => question.id));
  });

  it('excludes same-lemma choices and duplicate normalized glosses', () => {
    const sameGloss = {
      ...sampleVocabulary[0],
      glosses: [{ text: 'to be' }],
      forms: [],
    };
    const duplicateCorrect = {
      ...sampleVocabulary[1], id: 'être-copy:verb', lemma: 'être-copy',
      glosses: [{ text: ' TO BE! ' }], forms: [],
    };
    const question = buildQuizSession([sameGloss, duplicateCorrect, sampleVocabulary[1]], {
      mode: 'reading', tier: 1000, count: 1, random: () => 0.99,
    })[0];
    expect(question.choices.map((choice) => normalizeAnswer(choice.text))).toEqual(['to be', 'book']);
    expect(question.choices).toHaveLength(2);
    expect(question.choices.every((choice) => choice.lemmaId !== question.lemmaId || choice.text === question.readingAnswer)).toBe(true);

    const multipleGlosses = buildQuizSession([{
      ...sampleVocabulary[0], forms: [], glosses: [{ text: 'to be' }, { text: 'to exist' }],
    }], { mode: 'reading', tier: 1000, count: 1, random: predictable })[0];
    expect(multipleGlosses.readingAnswer).toBe('to be; to exist');
  });

  it('keeps only the first choice for each normalized distractor answer', () => {
    const entries = [
      { ...sampleVocabulary[0], forms: [], glosses: [{ text: 'to be' }] },
      { ...sampleVocabulary[1], id: 'book-a:noun', lemma: 'book-a', forms: [], glosses: [{ text: 'book' }] },
      { ...sampleVocabulary[1], id: 'book-b:noun', lemma: 'book-b', forms: [], glosses: [{ text: ' BOOK! ' }] },
      { ...sampleVocabulary[1], id: 'cat:noun', lemma: 'cat', forms: [], glosses: [{ text: 'cat' }] },
    ];
    const question = buildQuizSession(entries, {
      mode: 'reading', tier: 1000, count: 1, random: () => 0.99,
    })[0];
    expect(question.choices.map((choice) => choice.text)).toEqual(['to be', 'book', 'cat']);
    expect(question.choices.map((choice) => choice.lemmaId)).toEqual(['être:verb', 'book-a:noun', 'cat:noun']);
    expect(new Set(question.choices.map((choice) => normalizeAnswer(choice.text))).size).toBe(3);
  });

  it('does not use a same-lemma form as a reading distractor', () => {
    const vocabulary = [
      { ...sampleVocabulary[0], forms: [{ form: 'suis', grammaticalCue: 'present' }] },
      { ...sampleVocabulary[1], forms: [] },
    ];
    const values = [0.99, 0.99, 0, 0.99];
    let call = 0;
    const question = buildQuizSession(vocabulary, {
      mode: 'reading', tier: 1000, count: 1, random: () => values[call++] ?? 0.99,
    })[0];
    expect(question.lemmaId).toBe('être:verb');
    expect(question.choices).toEqual([
      { text: 'book', lemmaId: 'livre:noun' },
      { text: 'to be', lemmaId: 'être:verb' },
    ]);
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
      random: () => 0.99,
    });
    expect(writing.map((question) => question.id)).toContain('être:verb#0');
    expect(writing.map((question) => question.id)).toContain('être:verb#1');
    const missed = buildQuizSession(sampleVocabulary, {
      mode: 'writing', tier: 1000, selection: 'missed',
      progress: { 'être:verb#1': { seen: true, recentAnswers: [false], correctCount: 0, attemptCount: 1 } },
      random: () => 0.99,
    });
    expect(missed.map((question) => question.id)).toEqual(['être:verb#1']);
  });

  it('allocates weak-new sessions to up to eight weak and two unseen questions', () => {
    const progress = Object.fromEntries(twelveLemmaPool.slice(0, 10).map((entry) => [
      `${entry.id}#0`, { seen: true, recentAnswers: [false], correctCount: 0, attemptCount: 1 },
    ]));
    const questions = buildQuizSession(twelveLemmaPool, {
      mode: 'writing', tier: 12, count: 10, selection: 'weak-new', progress,
      random: () => 0.99,
    });
    expect(questions).toHaveLength(10);
    expect(questions.filter((question) => progress[question.id as keyof typeof progress])).toHaveLength(8);
    expect(questions.filter((question) => !progress[question.id as keyof typeof progress])).toHaveLength(2);
    expect(new Set(questions.map((question) => question.id)).size).toBe(10);
    expect(buildQuizSession(twelveLemmaPool, {
      mode: 'writing', tier: 12, count: 5, selection: 'weak-new', progress, random: () => 0.99,
    })).toHaveLength(5);
  });

  it('prioritizes the weakest seen form and falls back to lifetime accuracy without recent answers', () => {
    const questions = buildQuizSession(twoLemmaPool, {
      mode: 'writing', tier: 1000, count: 1, selection: 'weak-new',
      progress: {
        'être:verb#0': { seen: true, recentAnswers: [], correctCount: 0, attemptCount: 4 },
        'livre:noun#0': { seen: true, recentAnswers: [true], correctCount: 1, attemptCount: 2 },
      },
      random: () => 0.99,
    });
    expect(questions.map((question) => question.id)).toEqual(['être:verb#0']);
  });

  it('ranks weak questions using both recent and lifetime errors', () => {
    const pool = [twelveLemmaPool[0], twelveLemmaPool[2], twelveLemmaPool[1]];
    const questions = buildQuizSession(pool, {
      mode: 'writing', tier: 3, count: 3, selection: 'weak-new',
      progress: {
        'item-0#0': { seen: true, recentAnswers: [false], correctCount: 4, attemptCount: 4 },
        'item-1#0': { seen: true, recentAnswers: [false, false, false], correctCount: 3, attemptCount: 4 },
        'item-2#0': { seen: true, recentAnswers: [], correctCount: 1, attemptCount: 4 },
      },
      random: () => 0.99,
    });
    expect(questions.map((question) => question.id)).toEqual(['item-1#0', 'item-0#0', 'item-2#0']);
  });

  it('weights the fraction of correct recent answers within the recent window', () => {
    const questions = buildQuizSession(twelveLemmaPool.slice(0, 2), {
      mode: 'writing', tier: 2, count: 1, selection: 'weak-new',
      progress: {
        'item-0#0': { seen: true, recentAnswers: [false], correctCount: 4, attemptCount: 4 },
        'item-1#0': { seen: true, recentAnswers: [true, false], correctCount: 0, attemptCount: 4 },
      },
      random: () => 0.99,
    });
    expect(questions.map((question) => question.id)).toEqual(['item-1#0']);
  });

  it('does not promote zero-attempt history to weak review', () => {
    const questions = buildQuizSession(twelveLemmaPool.slice(0, 2), {
      mode: 'writing', tier: 2, count: 1, selection: 'weak-new',
      progress: {
        'item-0#0': { seen: true, recentAnswers: [false], correctCount: -1, attemptCount: 0 },
        'item-1#0': { seen: true, recentAnswers: [false], correctCount: 0, attemptCount: 1 },
      },
      random: () => 0.99,
    });
    expect(questions.map((question) => question.id)).toEqual(['item-1#0']);
  });

  it('handles missing progress in weak-new selection', () => {
    expect(buildQuizSession(twoLemmaPool, {
      mode: 'writing', tier: 1000, count: 2, selection: 'weak-new', random: predictable,
    }).map((question) => question.lemmaId)).toEqual(['être:verb', 'livre:noun']);
  });

  it('fills a weak-new session with unselected questions without duplicates', () => {
    const questions = buildQuizSession(twelveLemmaPool.slice(0, 4), {
      mode: 'writing', tier: 4, count: 3, selection: 'weak-new',
      progress: {
        'item-0#0': { seen: true, recentAnswers: [false], correctCount: 0, attemptCount: 1 },
        'item-1#0': { seen: true, recentAnswers: [true], correctCount: 1, attemptCount: 1 },
        'item-2#0': { seen: false, recentAnswers: [], correctCount: 0, attemptCount: 0 },
        'item-3#0': { seen: false, recentAnswers: [], correctCount: 0, attemptCount: 0 },
      },
      random: () => 0.99,
    });
    expect(questions).toHaveLength(3);
    expect(questions.map((question) => question.id)).toContain('item-0#0');
    expect(new Set(questions.map((question) => question.id)).size).toBe(3);
  });

  it('treats zero attempts as not weak and zero or negative counts as empty', () => {
    const progress = {
      'être:verb#0': { seen: true, recentAnswers: [false], correctCount: 0, attemptCount: 0 },
      'livre:noun#0': { seen: true, recentAnswers: [true], correctCount: 0, attemptCount: 1 },
    };
    expect(buildQuizSession(twoLemmaPool, {
      mode: 'writing', tier: 1000, count: 1, selection: 'weak-new', progress, random: predictable,
    }).map((question) => question.id)).toEqual(['livre:noun#0']);
    expect(buildQuizSession(twoLemmaPool, {
      mode: 'writing', tier: 1000, count: 0, random: predictable,
    })).toEqual([]);
    expect(buildQuizSession(twoLemmaPool, {
      mode: 'writing', tier: 1000, count: -2, random: predictable,
    })).toEqual([]);
  });

  it('selects only items with missed attempts and leaves reading choices empty for no distractors', () => {
    const missed = buildQuizSession(twoLemmaPool, {
      mode: 'writing', tier: 1000, selection: 'missed',
      progress: {
        'être:verb#0': { seen: true, recentAnswers: [false], correctCount: 1, attemptCount: 1 },
        'livre:noun#0': { seen: true, recentAnswers: [false], correctCount: 0, attemptCount: 1 },
      }, random: predictable,
    });
    expect(missed.map((question) => question.id)).toEqual(['livre:noun#0']);
    expect(buildQuizSession(twoLemmaPool, {
      mode: 'writing', tier: 1000, selection: 'missed', random: predictable,
    })).toEqual([]);
    const missedSubset = buildQuizSession(twelveLemmaPool.slice(0, 4), {
      mode: 'writing', tier: 4, count: 2, selection: 'missed',
      progress: {
        'item-0#0': { seen: true, recentAnswers: [false], correctCount: 0, attemptCount: 1 },
        'item-1#0': { seen: true, recentAnswers: [true], correctCount: 1, attemptCount: 1 },
        'item-2#0': { seen: true, recentAnswers: [false], correctCount: 1, attemptCount: 2 },
        'item-3#0': { seen: true, recentAnswers: [false], correctCount: 0, attemptCount: 1 },
      }, random: () => 0.99,
    });
    expect(missedSubset.map((question) => question.id)).toEqual(['item-0#0', 'item-2#0']);
    const solo = buildQuizSession([twoLemmaPool[0]], {
      mode: 'reading', tier: 1, count: 1, random: predictable,
    })[0];
    expect(solo.choices).toEqual([{ text: 'to be', lemmaId: 'être:verb' }]);
  });

  it('returns a shorter session when fewer eligible prompts exist', () => {
    const questions = buildQuizSession(sampleVocabulary, {
      mode: 'writing', tier: 100, count: 10, random: predictable,
    });
    expect(questions.length).toBeLessThan(10);
    expect(questions.length).toBeGreaterThan(0);
  });
});
