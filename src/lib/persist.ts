/**
 * A `localStorage`-backed store, shaped for `useSyncExternalStore`.
 *
 * Two features need exactly this — the order list (`cart.ts`) and the saved
 * pieces (`saved.ts`) — and every one of the four rules below is a documented
 * way to break React or the page:
 *
 * 1. **`getSnapshot` must return the same reference until the value really
 *    changes.** `JSON.parse` on every call hands React a fresh array each
 *    time, which it reads as "changed" and re-renders forever — the
 *    "The result of getSnapshot should be cached" error. Hence `cachedRaw`:
 *    the parse is keyed on the raw string, not on the call.
 * 2. **The server snapshot is a stable constant and is the empty state.**
 *    Nothing in `localStorage` exists while prerendering, and returning a
 *    new `[]` per call breaks hydration the same way.
 * 3. **Every access can throw.** Safari private mode and blocked site data
 *    make `localStorage` itself a getter that raises. A cart must never be
 *    able to take a page down, so a failed *write* drops the store into
 *    memory-only mode and the session keeps working unpersisted.
 * 4. **Two open tabs are one shopper.** The `storage` event is the only way
 *    the other tab hears a change; it never fires in the tab that wrote, so
 *    it cannot loop.
 *
 * Anything read back is treated as untrusted: it was written by an older
 * version of this code, or by hand in DevTools. `revive` is where a stored
 * value becomes a typed one, and it must never throw.
 */
export type Store<T> = {
  subscribe: (onChange: () => void) => () => void;
  /** The browser snapshot. Stable reference between real changes. */
  get: () => T;
  /** The prerender snapshot: always the empty state, always the same object. */
  getServer: () => T;
  set: (next: T) => void;
};

export function createStore<T>(
  key: string,
  empty: T,
  revive: (raw: unknown) => T,
): Store<T> {
  const listeners = new Set<() => void>();
  let cached: T = empty;
  let cachedRaw: string | null = null;
  let primed = false;
  let memoryOnly = false;

  const readRaw = (): string | null => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const emit = () => {
    for (const listener of listeners) listener();
  };

  const get = (): T => {
    if (memoryOnly) return cached;
    const raw = readRaw();
    if (primed && raw === cachedRaw) return cached;
    cachedRaw = raw;
    primed = true;
    if (raw === null) {
      cached = empty;
      return cached;
    }
    try {
      cached = revive(JSON.parse(raw));
    } catch {
      cached = empty;
    }
    return cached;
  };

  const set = (next: T) => {
    cached = next;
    primed = true;
    if (!memoryOnly) {
      try {
        const raw = JSON.stringify(next);
        localStorage.setItem(key, raw);
        cachedRaw = raw;
      } catch {
        // Storage is unavailable or full. Keep serving the in-memory value
        // rather than snapping back to empty on the next read.
        memoryOnly = true;
      }
    }
    emit();
  };

  const subscribe = (onChange: () => void) => {
    listeners.add(onChange);
    const onStorage = (event: StorageEvent) => {
      // `key === null` is a cleared storage area.
      if (event.key === key || event.key === null) onChange();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(onChange);
      window.removeEventListener("storage", onStorage);
    };
  };

  return { subscribe, get, getServer: () => empty, set };
}
