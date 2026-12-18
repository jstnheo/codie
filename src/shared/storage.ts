// Small wrapper around localStorage. Everything stays on the device.
const PREFIX = 'codie.';

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked in private browsing. The app still works without it.
  }
}

/** Forget every saved key except the ones listed (settings a grown-up chose, like sound). */
export function clearAllExcept(keep: string[]): void {
  try {
    const doomed: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(PREFIX) && !keep.includes(k.slice(PREFIX.length))) doomed.push(k);
    }
    doomed.forEach((k) => localStorage.removeItem(k));
  } catch {
    // Storage can be blocked. Nothing to forget then.
  }
}
