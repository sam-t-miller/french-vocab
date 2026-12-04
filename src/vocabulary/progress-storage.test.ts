import { describe, expect, it } from 'vitest';
import {
  loadProgress, PROGRESS_STORAGE_KEY, PROGRESS_VERSION, resetProgress,
  saveProgress, validateSavedProgress, type ProgressStorage,
} from './progress-storage';
import { recordAnswer } from './mastery';
import { buildQuizSession, type QuizProgress, type QuizQuestion } from './quiz';
import { sampleVocabulary } from './sample-data';

class MemoryStorage implements ProgressStorage {
  readonly values = new Map<string, string>();
  getItem(key: string): string | null { return this.values.get(key) ?? null; }
  setItem(key: string, value: string): void { this.values.set(key, value); }
  removeItem(key: string): void { this.values.delete(key); }
}

const progress: QuizProgress = {
  'être:verb#1': { seen: true, recentAnswers: [false, true], correctCount: 1, attemptCount: 2 },
};

describe('local progress storage', () => {
  it('returns empty progress when no saved record exists and round-trips valid progress', () => {
    const storage = new MemoryStorage();
    expect(loadProgress(storage)._unsafeUnwrap()).toEqual({});
    expect(saveProgress(progress, storage).isOk()).toBe(true);
    expect(JSON.parse(storage.values.get(PROGRESS_STORAGE_KEY)!)).toEqual({ version: PROGRESS_VERSION, progress });
    expect(loadProgress(storage)._unsafeUnwrap()).toEqual(progress);
  });

  it('persists answers between sessions so they can feed the next weak-word quiz', () => {
    const storage = new MemoryStorage();
    const question = { id: 'être:verb#1' } as Pick<QuizQuestion, 'id'>;
    const nextSessionProgress = recordAnswer(recordAnswer({}, question, false), question, true);

    expect(saveProgress(nextSessionProgress, storage).isOk()).toBe(true);
    const restored = loadProgress(storage)._unsafeUnwrap();
    expect(restored).toEqual(nextSessionProgress);
    expect(buildQuizSession(sampleVocabulary, {
      mode: 'writing', tier: 1000, selection: 'missed', progress: restored,
    }).map((item) => item.id)).toContain(question.id);
  });

  it('returns typed errors for malformed JSON and preserves the original bytes', () => {
    const storage = new MemoryStorage();
    const malformed = '{ definitely not json';
    storage.values.set(PROGRESS_STORAGE_KEY, malformed);

    const loaded = loadProgress(storage);
    const saved = saveProgress(progress, storage);
    expect(loaded.isErr() && loaded.error.code).toBe('STORAGE_INVALID');
    expect(saved.isErr() && saved.error.code).toBe('STORAGE_INVALID');
    expect(storage.values.get(PROGRESS_STORAGE_KEY)).toBe(malformed);
  });

  it('rejects unsupported versions and invalid form counters without changing storage', () => {
    const storage = new MemoryStorage();
    const future = JSON.stringify({ version: PROGRESS_VERSION + 1, progress: {} });
    storage.values.set(PROGRESS_STORAGE_KEY, future);
    const unsupported = loadProgress(storage);
    expect(unsupported.isErr() && unsupported.error.code).toBe('STORAGE_UNSUPPORTED');
    expect(saveProgress(progress, storage).isErr()).toBe(true);
    expect(storage.values.get(PROGRESS_STORAGE_KEY)).toBe(future);

    expect(validateSavedProgress({
      version: PROGRESS_VERSION,
      progress: { 'être:verb#0': { seen: true, recentAnswers: [true], correctCount: 0, attemptCount: 0 } },
    }).isErr()).toBe(true);
  });

  it('reports unavailable storage and only clears data through confirmed reset', () => {
    const unavailable: ProgressStorage = {
      getItem: () => { throw new Error('blocked'); },
      setItem: () => { throw new Error('blocked'); },
      removeItem: () => { throw new Error('blocked'); },
    };
    const unavailableResult = loadProgress(unavailable);
    expect(unavailableResult.isErr() && unavailableResult.error.code).toBe('STORAGE_UNAVAILABLE');
    expect(saveProgress(progress, unavailable).isErr()).toBe(true);

    const storage = new MemoryStorage();
    storage.values.set(PROGRESS_STORAGE_KEY, 'invalid data retained until reset is confirmed');
    expect(resetProgress({ confirmed: true }, storage).isOk()).toBe(true);
    expect(storage.values.has(PROGRESS_STORAGE_KEY)).toBe(false);
  });
});
