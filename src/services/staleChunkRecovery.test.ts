import {describe, expect, it, vi} from 'vitest';
import {RELOAD_STORAGE_KEY, RELOAD_WINDOW_MS, isChunkLoadError, recoverFromStaleChunk} from './staleChunkRecovery';

function memoryStorage(initial: Record<string, string> = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => void map.set(key, value),
  };
}

describe('isChunkLoadError', () => {
  it('recognises the Vite and webpack stale-chunk messages', () => {
    expect(isChunkLoadError(new Error('Failed to fetch dynamically imported module: https://x/assets/a.js'))).toBe(true);
    expect(isChunkLoadError(new TypeError('error loading dynamically imported module'))).toBe(true);
    expect(isChunkLoadError('ChunkLoadError: Loading chunk 12 failed')).toBe(true);
  });

  it('leaves unrelated errors alone', () => {
    expect(isChunkLoadError(new Error('Cannot read properties of undefined'))).toBe(false);
    expect(isChunkLoadError('')).toBe(false);
  });
});

describe('recoverFromStaleChunk', () => {
  it('reloads once and records the attempt', () => {
    const storage = memoryStorage();
    const reload = vi.fn();
    expect(recoverFromStaleChunk(storage, reload, () => 1_000)).toBe(true);
    expect(reload).toHaveBeenCalledTimes(1);
    expect(storage.getItem(RELOAD_STORAGE_KEY)).toBe('1000');
  });

  it('refuses a second reload inside the window so a broken build cannot loop', () => {
    const storage = memoryStorage({[RELOAD_STORAGE_KEY]: '1000'});
    const reload = vi.fn();
    expect(recoverFromStaleChunk(storage, reload, () => 1_000 + RELOAD_WINDOW_MS - 1)).toBe(false);
    expect(reload).not.toHaveBeenCalled();
  });

  it('allows a fresh attempt after the window', () => {
    const storage = memoryStorage({[RELOAD_STORAGE_KEY]: '1000'});
    const reload = vi.fn();
    expect(recoverFromStaleChunk(storage, reload, () => 1_000 + RELOAD_WINDOW_MS + 1)).toBe(true);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it('does nothing when storage is unavailable', () => {
    const reload = vi.fn();
    expect(recoverFromStaleChunk(null, reload, () => 5)).toBe(false);
    expect(reload).not.toHaveBeenCalled();
  });
});
