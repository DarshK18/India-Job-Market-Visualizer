const DEFAULT_TTL_MS = 24 * 60 * 60 * 1000;
const DEFAULT_MAX_ENTRIES = 100;
const STORAGE_KEY = 'india_jobs_grounded_cache_v2';

// Preserve intent, word order and years so different questions cannot share answers.
export function normalizeQuery(rawQuery: string): string {
  return rawQuery.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');
}

interface CacheEntry<T> {
  key: string;
  response: T;
  cachedAt: number;
}

export type CacheLookupResult<T> =
  | { hit: true; cachedAt: number; response: T }
  | { hit: false };

export class QueryCache<T = unknown> {
  private readonly memory = new Map<string, CacheEntry<T>>();
  private readonly ttlMs: number;
  private readonly maxEntries: number;
  private readonly storageKey: string;
  private hydrated = false;

  constructor(
    ttlMs = DEFAULT_TTL_MS,
    maxEntries = DEFAULT_MAX_ENTRIES,
    storageKey = STORAGE_KEY,
  ) {
    this.ttlMs = ttlMs;
    this.maxEntries = maxEntries;
    this.storageKey = storageKey;
  }

  private hasLocalStorage(): boolean {
    try {
      return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
    } catch {
      return false;
    }
  }

  private hydrateFromStorage(): void {
    if (this.hydrated || !this.hasLocalStorage()) {
      this.hydrated = true;
      return;
    }
    this.hydrated = true;
    try {
      const raw = window.localStorage.getItem(this.storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as CacheEntry<T>[];
      if (!Array.isArray(parsed)) return;

      const now = Date.now();
      for (const entry of parsed) {
        if (entry && typeof entry.key === 'string' && now - entry.cachedAt < this.ttlMs) {
          this.memory.set(entry.key, entry);
        }
      }
      this.enforceLimit();
    } catch {
      // Ignore corrupted localStorage cache
    }
  }

  private persistToStorage(): void {
    if (!this.hasLocalStorage()) return;
    try {
      const entries = Array.from(this.memory.values());
      window.localStorage.setItem(this.storageKey, JSON.stringify(entries));
    } catch {
      // Ignore quota exceeded / private browsing errors
    }
  }

  private enforceLimit(): void {
    while (this.memory.size > this.maxEntries) {
      const oldestKey = this.memory.keys().next().value;
      if (oldestKey === undefined) break;
      this.memory.delete(oldestKey);
    }
  }

  get(rawQuery: string): CacheLookupResult<T> {
    this.hydrateFromStorage();
    const key = normalizeQuery(rawQuery);
    if (!key) return { hit: false };

    const entry = this.memory.get(key);
    if (!entry) return { hit: false };

    if (Date.now() - entry.cachedAt >= this.ttlMs) {
      this.memory.delete(key);
      this.persistToStorage();
      return { hit: false };
    }

    // Refresh insertion order for LRU eviction
    this.memory.delete(key);
    this.memory.set(key, entry);

    return {
      hit: true,
      cachedAt: entry.cachedAt,
      response: entry.response,
    };
  }

  set(rawQuery: string, response: T): void {
    this.hydrateFromStorage();
    const key = normalizeQuery(rawQuery);
    if (!key) return;

    const entry: CacheEntry<T> = {
      key,
      response,
      cachedAt: Date.now(),
    };

    if (this.memory.has(key)) {
      this.memory.delete(key);
    }
    this.memory.set(key, entry);
    this.enforceLimit();
    this.persistToStorage();
  }

  clear(): void {
    this.memory.clear();
    if (this.hasLocalStorage()) {
      try {
        window.localStorage.removeItem(this.storageKey);
      } catch {
        // Ignore
      }
    }
  }

  size(): number {
    this.hydrateFromStorage();
    return this.memory.size;
  }
}

export const chatbotCache = new QueryCache();
