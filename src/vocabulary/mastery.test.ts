import { describe, expect, it } from 'vitest';
import { sampleVocabulary } from './sample-data';
import { recordAnswer, RECENT_ANSWER_LIMIT, summarizeLemmaMastery } from './mastery';
import type { QuizProgress, QuizQuestion } from './quiz';

const question = { id: 'être:verb#1' } as Pick<QuizQuestion, 'id'>;

describe('form mastery', () => {
  it('marks a form seen and updates lifetime and recent answers immutably', () => {
    const initial = {};
    const afterWrong = recordAnswer(initial, question, false);
    const afterCorrect = recordAnswer(afterWrong, question, true);

    expect(initial).toEqual({});
    expect(afterWrong[question.id]).toEqual({
      seen: true, recentAnswers: [false], correctCount: 0, attemptCount: 1,
    });
    expect(afterCorrect[question.id]).toEqual({
      seen: true, recentAnswers: [false, true], correctCount: 1, attemptCount: 2,
    });
  });

  it('keeps only the bounded recent window while retaining lifetime counts', () => {
    let progress: QuizProgress = {};
    for (let index = 0; index < RECENT_ANSWER_LIMIT + 5; index += 1) {
      progress = recordAnswer(progress, question, index % 2 === 0);
    }

    expect(progress[question.id]?.recentAnswers).toHaveLength(RECENT_ANSWER_LIMIT);
    expect(progress[question.id]?.attemptCount).toBe(RECENT_ANSWER_LIMIT + 5);
    expect(progress[question.id]?.correctCount).toBe(Math.ceil((RECENT_ANSWER_LIMIT + 5) / 2));
  });

  it('summarizes lemma mastery across its lemma and inflected-form questions', () => {
    const summaries = summarizeLemmaMastery(sampleVocabulary, {
      'être:verb#0': { seen: true, recentAnswers: [true], correctCount: 2, attemptCount: 2 },
      'être:verb#1': { seen: true, recentAnswers: [false], correctCount: 0, attemptCount: 1 },
      'être:verb#2': { seen: false, recentAnswers: [], correctCount: 0, attemptCount: 0 },
    });

    expect(summaries[0]).toEqual({
      lemmaId: 'être:verb', formCount: 3, seenFormCount: 2,
      correctCount: 2, attemptCount: 3, accuracy: 2 / 3,
    });
    expect(summaries[1]?.accuracy).toBeNull();
  });
});
