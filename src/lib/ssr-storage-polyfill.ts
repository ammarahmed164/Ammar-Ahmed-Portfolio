/**
 * Must run before any library touches Web Storage during SSR.
 * Some Node runtimes expose a stub localStorage without getItem().
 */
const g = globalThis as typeof globalThis & {
  localStorage?: Storage;
  sessionStorage?: Storage;
};

function createMemoryStorage(): Storage {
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
}

if (typeof window === "undefined") {
  if (!g.localStorage || typeof g.localStorage.getItem !== "function") {
    g.localStorage = createMemoryStorage();
  }
  if (!g.sessionStorage || typeof g.sessionStorage.getItem !== "function") {
    g.sessionStorage = createMemoryStorage();
  }
}

export {};
