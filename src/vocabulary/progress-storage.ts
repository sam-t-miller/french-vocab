import { err, ok, type Result } from 'neverthrow';
import { appError, type AppError } from '../shared/app-error';
import type { FormProgress, QuizProgress } from './quiz';
import { RECENT_ANSWER_LIMIT } from './mastery';

export const PROGRESS_STORAGE_KEY = 'french-app.progress';
export const PROGRESS_VERSION = 1;

export interface SavedProgress {
  readonly version: typeof PROGRESS_VERSION;
  readonly progress: QuizProgress;
}

/** Minimal storage shape also permits safe in-memory adapters in callers. */
export interface ProgressStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFormProgress(value: unknown): value is FormProgress {
  if (!isRecord(value) || typeof value.seen !== 'boolean' ||
      !Number.isInteger(value.correctCount) || !Number.isInteger(value.attemptCount) ||
      !Array.isArray(value.recentAnswers)) return false;

  const { correctCount, attemptCount, recentAnswers } = value;
  const correct = Number(correctCount);
  const attempts = Number(attemptCount);
  const recentCorrect = recentAnswers.filter(Boolean).length;
  return correct >= 0 && attempts >= 0 && correct <= attempts &&
    (attempts === 0 || value.seen) && recentCorrect <= correct &&
    recentAnswers.length - recentCorrect <= attempts - correct &&
    recentAnswers.length <= RECENT_ANSWER_LIMIT && recentAnswers.length <= attempts &&
    recentAnswers.every((answer) => typeof answer === 'boolean');
}

/** Validate untrusted saved JSON; invalid records are never removed or rewritten. */
export function validateSavedProgress(value: unknown): Result<SavedProgress, AppError> {
  if (!isRecord(value) || !Number.isInteger(value.version)) {
    return err(appError('STORAGE_INVALID', 'Saved progress must be a versioned object'));
  }
  if (value.version !== PROGRESS_VERSION) {
    return err(appError('STORAGE_UNSUPPORTED', 'Saved progress uses an unsupported version', {
      version: Number(value.version),
    }));
  }
  if (!isRecord(value.progress)) {
    return err(appError('STORAGE_INVALID', 'Saved progress is missing its progress map'));
  }
  for (const [questionId, form] of Object.entries(value.progress)) {
    if (!questionId || !isFormProgress(form)) {
      return err(appError('STORAGE_INVALID', 'Saved progress contains an invalid form record', { questionId }));
    }
  }
  return ok(value as unknown as SavedProgress);
}

function unavailable(error: unknown, operation: string): AppError {
  return appError('STORAGE_UNAVAILABLE', `Local progress ${operation} is unavailable`, {
    detail: error instanceof Error ? error.message : String(error),
  });
}

function browserStorage(): ProgressStorage {
  if (typeof localStorage === 'undefined') throw new Error('localStorage is not available in this environment');
  return localStorage;
}

/** Load and validate local progress. Parse or validation failures leave the saved bytes untouched. */
export function loadProgress(storage?: ProgressStorage): Result<QuizProgress, AppError> {
  let raw: string | null;
  try {
    raw = (storage ?? browserStorage()).getItem(PROGRESS_STORAGE_KEY);
  } catch (error) {
    return err(unavailable(error, 'read'));
  }
  if (raw === null) return ok({});

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return err(appError('STORAGE_INVALID', 'Saved progress is not valid JSON'));
  }
  return validateSavedProgress(parsed).map((saved) => saved.progress);
}

/** Save a complete validated progress map as one versioned JSON value. */
export function saveProgress(progress: QuizProgress, storage?: ProgressStorage): Result<void, AppError> {
  const saved: SavedProgress = { version: PROGRESS_VERSION, progress };
  const valid = validateSavedProgress(saved);
  if (valid.isErr()) return err(valid.error);
  let target: ProgressStorage;
  try {
    target = storage ?? browserStorage();
    const existing = target.getItem(PROGRESS_STORAGE_KEY);
    if (existing !== null) {
      let parsed: unknown;
      try {
        parsed = JSON.parse(existing);
      } catch {
        return err(appError('STORAGE_INVALID', 'Saved progress is not valid JSON'));
      }
      const existingProgress = validateSavedProgress(parsed);
      if (existingProgress.isErr()) return err(existingProgress.error);
    }
    target.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(saved));
    return ok(undefined);
  } catch (error) {
    return err(unavailable(error, 'write'));
  }
}

/** Destructive reset is only callable with an explicit confirmation token. */
export function resetProgress(
  confirmation: { readonly confirmed: true },
  storage?: ProgressStorage,
): Result<void, AppError> {
  if (confirmation.confirmed !== true) {
    return err(appError('STORAGE_INVALID', 'Progress reset requires explicit confirmation'));
  }
  try {
    (storage ?? browserStorage()).removeItem(PROGRESS_STORAGE_KEY);
    return ok(undefined);
  } catch (error) {
    return err(unavailable(error, 'reset'));
  }
}
