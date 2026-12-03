import type { VocabularyLemma } from './types';
import type { FormProgress, QuizProgress, QuizQuestion } from './quiz';

export const RECENT_ANSWER_LIMIT = 20;

const emptyFormProgress: FormProgress = {
  seen: false,
  recentAnswers: [],
  correctCount: 0,
  attemptCount: 0,
};

/** Add one final answer to a form's progress without mutating the prior record. */
export function recordAnswer(
  progress: QuizProgress,
  question: Pick<QuizQuestion, 'id'>,
  correct: boolean,
): QuizProgress {
  const previous = progress[question.id] ?? emptyFormProgress;
  const recentAnswers = [...previous.recentAnswers, correct].slice(-RECENT_ANSWER_LIMIT);
  return {
    ...progress,
    [question.id]: {
      seen: true,
      recentAnswers,
      correctCount: previous.correctCount + (correct ? 1 : 0),
      attemptCount: previous.attemptCount + 1,
    },
  };
}

export interface LemmaMasterySummary {
  readonly lemmaId: string;
  readonly formCount: number;
  readonly seenFormCount: number;
  readonly correctCount: number;
  readonly attemptCount: number;
  readonly accuracy: number | null;
}

/** Summarize lemma mastery from its lemma question and each inflected form. */
export function summarizeLemmaMastery(
  vocabulary: readonly VocabularyLemma[],
  progress: QuizProgress,
): readonly LemmaMasterySummary[] {
  return vocabulary.map((lemma) => {
    const questionIds = [
      `${lemma.id}#0`,
      ...lemma.forms.map((_, index) => `${lemma.id}#${index + 1}`),
    ];
    const forms = questionIds.map((id) => progress[id]).filter((value): value is FormProgress => value !== undefined);
    const correctCount = forms.reduce((total, form) => total + form.correctCount, 0);
    const attemptCount = forms.reduce((total, form) => total + form.attemptCount, 0);
    return {
      lemmaId: lemma.id,
      formCount: questionIds.length,
      seenFormCount: forms.filter((form) => form.seen).length,
      correctCount,
      attemptCount,
      accuracy: attemptCount > 0 ? correctCount / attemptCount : null,
    };
  });
}
