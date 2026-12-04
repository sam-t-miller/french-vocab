import type { VocabularyLemma, WritingPrompt } from './types';

export type QuizMode = 'reading' | 'writing';
export type QuizSelection = 'all' | 'weak-new' | 'missed';

export interface QuizOption {
  readonly text: string;
  readonly lemmaId: string;
}

export interface QuizQuestion {
  readonly id: string;
  readonly lemmaId: string;
  readonly lemma: string;
  readonly partOfSpeech: VocabularyLemma['partOfSpeech'];
  readonly french: string;
  readonly grammaticalCue: string;
  readonly mode: QuizMode;
  readonly prompt: string;
  readonly readingAnswer: string;
  readonly acceptedAnswers: readonly string[];
  readonly choices: readonly QuizOption[];
}

export interface FormProgress {
  readonly seen: boolean;
  readonly recentAnswers: readonly boolean[];
  readonly correctCount: number;
  readonly attemptCount: number;
}

export type QuizProgress = Readonly<Record<string, FormProgress>>;

export interface BuildQuizOptions {
  readonly mode: QuizMode;
  readonly tier: number;
  readonly count?: number;
  readonly selection?: QuizSelection;
  readonly progress?: QuizProgress;
  /** Inject a seeded random source to make selection and order reproducible. */
  readonly random?: () => number;
}

const defaultRandom = Math.random;

function shuffle<T>(values: readonly T[], random: () => number): T[] {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function questionPool(vocabulary: readonly VocabularyLemma[], mode: QuizMode, tier: number): QuizQuestion[] {
  const entries = vocabulary.filter((entry) => entry.frequencyRank <= tier);
  return entries.flatMap((entry) => {
    const forms = [
      { form: entry.lemma, cue: 'lemma', prompt: entry.writingPrompts[0] },
      ...entry.forms.map((form) => ({ form: form.form, cue: form.grammaticalCue, prompt: form.writingPrompt })),
    ];
    return forms.flatMap(({ form, cue, prompt }, index) => {
      if (mode === 'writing' && !prompt) return [];
      const resolvedPrompt: WritingPrompt | undefined = prompt;
      return [{
        id: `${entry.id}#${index}`,
        lemmaId: entry.id,
        lemma: entry.lemma,
        partOfSpeech: entry.partOfSpeech,
        french: form,
        grammaticalCue: cue,
        mode,
        prompt: mode === 'writing'
          ? resolvedPrompt!.english
          : `${form}${cue === 'lemma' ? '' : ` (${cue})`}`,
        readingAnswer: entry.glosses.map((gloss) => gloss.text).join('; '),
        acceptedAnswers: mode === 'writing'
          ? resolvedPrompt!.acceptedAnswers.map((answer) => answer.text)
          : [],
        choices: [],
      }];
    });
  });
}

function withReadingChoices(
  questions: readonly QuizQuestion[],
  distractorPool: readonly QuizQuestion[],
  random: () => number,
): QuizQuestion[] {
  return questions.map((question) => {
    const correct = question.lemmaId;
    const correctText = question.readingAnswer;
    const unique = new Map<string, QuizOption>();
    unique.set(correct, { text: correctText, lemmaId: correct });
    for (const distractor of shuffle(distractorPool.filter((candidate) => candidate.lemmaId !== correct), random)) {
      const text = distractor.readingAnswer;
      const key = normalizeAnswer(text);
      if (!unique.has(key) && normalizeAnswer(text) !== normalizeAnswer(correctText)) {
        unique.set(key, { text, lemmaId: distractor.lemmaId });
      }
      if (unique.size === 4) break;
    }
    return { ...question, choices: shuffle([...unique.values()], random) };
  });
}

function weakScore(progress: FormProgress | undefined): number {
  if (!progress || progress.attemptCount === 0) return 0;
  const recentErrors = progress.recentAnswers.length
    ? 1 - progress.recentAnswers.filter(Boolean).length / progress.recentAnswers.length
    : progress.correctCount / progress.attemptCount;
  const lifetimeErrors = 1 - progress.correctCount / progress.attemptCount;
  // Stryker disable next-line ArithmeticOperator: positive scaling preserves weakness ordering and its > 0 check.
  return (recentErrors + lifetimeErrors) / 2;
}

/** Build one tier-scoped quiz. Short pools return fewer than the requested count. */
export function buildQuizSession(
  vocabulary: readonly VocabularyLemma[],
  options: BuildQuizOptions,
): readonly QuizQuestion[] {
  const random = options.random ?? defaultRandom;
  const count = Math.max(0, Math.floor(options.count ?? 10));
  // Stryker disable next-line StringLiteral: any non-special selection uses the same all-items branch.
  const selection = options.selection ?? 'all';
  const pool = questionPool(vocabulary, options.mode, options.tier);

  let selected: QuizQuestion[];
  if (selection === 'weak-new') {
    const unseen = shuffle(pool.filter((item) => !options.progress?.[item.id]?.seen), random);
    // Stryker disable OptionalChaining: the sorted list contains only questions with seen progress records.
    const weak = shuffle(pool.filter((item) => {
      const progress = options.progress?.[item.id];
      return Boolean(progress?.seen && weakScore(progress) > 0);
    }).sort((a, b) => weakScore(options.progress?.[b.id]) - weakScore(options.progress?.[a.id])), random);
    // Stryker restore OptionalChaining
    const weakTarget = Math.min(8, count);
    const newTarget = Math.min(2, count - weakTarget);
    selected = [...weak.slice(0, weakTarget), ...unseen.slice(0, newTarget)];
    const chosen = new Set(selected.map((item) => item.id));
    selected.push(...shuffle(pool.filter((item) => !chosen.has(item.id)), random).slice(0, count - selected.length));
  } else if (selection === 'missed') {
    selected = shuffle(pool.filter((item) => {
      const progress = options.progress?.[item.id];
      return Boolean(progress && progress.attemptCount > progress.correctCount);
    }), random).slice(0, count);
  } else {
    selected = shuffle(pool, random).slice(0, count);
  }

  const result = shuffle(selected, random);
  return options.mode === 'reading' ? withReadingChoices(result, pool, random) : result;
}

/** Normalize only harmless outer punctuation and whitespace; accents and internal punctuation remain significant. */
export function normalizeAnswer(answer: string): string {
  // Stryker disable next-line MethodExpression: trim is redundant with the later whitespace and boundary cleanup.
  return answer.normalize('NFC')
    .replace(/[’‘ʼ]/g, "'")
    .trim()
    .replace(/\s+/gu, ' ')
    .replace(/^[\s.,!?;:¡¿«»“”"()[\]{}]+|[\s.,!?;:¡¿«»“”"()[\]{}]+$/gu, '')
    .toLocaleLowerCase('fr');
}

export interface AnswerGrade {
  readonly correct: boolean;
  readonly acceptedAnswer?: string;
}

export function gradeAnswer(question: QuizQuestion, answer: string): AnswerGrade {
  const normalized = normalizeAnswer(answer);
  const acceptedAnswer = question.acceptedAnswers.find((candidate) => normalizeAnswer(candidate) === normalized);
  return acceptedAnswer ? { correct: true, acceptedAnswer } : { correct: false };
}

export function isCorrectChoice(question: QuizQuestion, option: QuizOption): boolean {
  return option.lemmaId === question.lemmaId;
}
