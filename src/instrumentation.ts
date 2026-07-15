/**
 * Node (Cursor/runtime) may expose a broken localStorage stub where
 * getItem is undefined. Polyfill before any Next.js code runs.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const g = globalThis as typeof globalThis & {
    localStorage?: Storage;
    sessionStorage?: Storage;
  };

  const createMemoryStorage = (): Storage => {
    const store = new Map<string, string>();
    return {
      get length() {
        return store.size;
      },
      clear: () => store.clear(),
      getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
      key: (index: number) => Array.from(store.keys())[index] ?? null,
      removeItem: (key: string) => {
        store.delete(key);
      },
      setItem: (key: string, value: string) => {
        store.set(key, String(value));
      },
    };
  };

  if (!g.localStorage || typeof g.localStorage.getItem !== "function") {
    g.localStorage = createMemoryStorage();
  }

  if (!g.sessionStorage || typeof g.sessionStorage.getItem !== "function") {
    g.sessionStorage = createMemoryStorage();
  }
}
