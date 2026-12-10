/**
 * Recovery from a stale build.
 *
 * After a deploy the hashed chunk files of the previous build are gone. A tab that is still
 * running the old HTML asks for a chunk that no longer exists, the dynamic import rejects, and
 * the visitor is left staring at an error card. The right answer is one automatic reload, because
 * the new HTML points at chunks that do exist.
 *
 * The reload is guarded so a genuinely broken build cannot turn into a reload loop: one attempt
 * per tab, and never twice inside RELOAD_WINDOW_MS.
 */
export const RELOAD_STORAGE_KEY = 'activerehab:stale-chunk-reload';
export const RELOAD_WINDOW_MS = 60_000;

const CHUNK_ERROR_PATTERNS = [
  /failed to fetch dynamically imported module/i,
  /error loading dynamically imported module/i,
  /importing a module script failed/i,
  /chunkloaderror/i,
  /loading chunk \d+ failed/i,
  /unable to preload css/i,
];

export function isChunkLoadError(error: unknown): boolean {
  const message =
    typeof error === 'string'
      ? error
      : error instanceof Error
        ? `${error.name}: ${error.message}`
        : String((error as {message?: unknown})?.message ?? '');
  return CHUNK_ERROR_PATTERNS.some((pattern) => pattern.test(message));
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

/**
 * Reloads the page once to pick up the current build. Returns true when a reload was started,
 * false when the guard says this tab already tried and the caller should show its error state.
 */
export function recoverFromStaleChunk(
  storage: StorageLike | null = safeSessionStorage(),
  reload: () => void = () => window.location.reload(),
  now: () => number = () => Date.now(),
): boolean {
  if (!storage) return false;

  const previous = Number(storage.getItem(RELOAD_STORAGE_KEY) ?? 0);
  const current = now();
  if (Number.isFinite(previous) && previous > 0 && current - previous < RELOAD_WINDOW_MS) {
    return false;
  }

  try {
    storage.setItem(RELOAD_STORAGE_KEY, String(current));
  } catch {
    return false;
  }
  reload();
  return true;
}

function safeSessionStorage(): StorageLike | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}
