const DEFAULT_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const DEFAULT_MAX_ENTRIES = 100;
const STORAGE_KEY = 'india_jobs_rag_cache_v1';

const FILLER_WORDS = new Set([
  'i', 'am', 'im', 'me', 'my', 'myself', 'we', 'our', 'you', 'your',
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'how', 'what', 'which', 'who', 'whom', 'when', 'where', 'why',
  'will', 'would', 'can', 'could', 'should', 'shall', 'may', 'might',
  'do', 'does', 'did', 'have', 'has', 'had',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'about', 'as', 'into',
  'and', 'or', 'but', 'if', 'then', 'than', 'that', 'this', 'these', 'those',
  'tell', 'explain', 'please', 'give', 'show', 'know',
  'ai', 'artificial', 'intelligence', 'affect', 'affects', 'affected',
  'impact', 'impacts', 'impacted', 'effect', 'effects', 'happen', 'happens',
  'india', 'indian', 'indians', 'job', 'jobs', 'work', 'career', 'role', 'roles',
  'future', '2027', '2028',
]);

const ROLE_CANONICAL_ALIASES: Record<string, string> = {
  farmer: 'role:staple_crop_cultivators',
  farmers: 'role:staple_crop_cultivators',
  kisan: 'role:staple_crop_cultivators',
  kheti: 'role:staple_crop_cultivators',
  krishi: 'role:staple_crop_cultivators',
  cultivator: 'role:staple_crop_cultivators',
  cultivators: 'role:staple_crop_cultivators',
  coder: 'role:software_developer',
  coders: 'role:software_developer',
  sde: 'role:software_developer',
  developer: 'role:software_developer',
  developers: 'role:software_developer',
  programmer: 'role:software_developer',
  programmers: 'role:software_developer',
  swe: 'role:software_developer',
  'software engineer': 'role:software_developer',
  'call center': 'role:bpo_voice_agent',
  'call centre': 'role:bpo_voice_agent',
  telecaller: 'role:bpo_voice_agent',
  'customer care': 'role:bpo_voice_agent',
  bpo: 'role:bpo_voice_agent',
  'data entry': 'role:data_entry_clerk',
  kyc: 'role:data_entry_clerk',
  'marathi actor': 'role:cinema_arts_actor',
  bollywood: 'role:cinema_arts_actor',
  tollywood: 'role:cinema_arts_actor',
  mollywood: 'role:cinema_arts_actor',
  marathiwood: 'role:cinema_arts_actor',
  singer: 'role:playback_singer',
  singers: 'role:playback_singer',
  kirana: 'role:kirana_owner',
  shopkeeper: 'role:kirana_owner',
  dukan: 'role:kirana_owner',
  delivery: 'role:quick_commerce_rider',
  zomato: 'role:quick_commerce_rider',
  swiggy: 'role:quick_commerce_rider',
  blinkit: 'role:quick_commerce_rider',
  rider: 'role:quick_commerce_rider',
  ca: 'role:chartered_accountant',
  lawyer: 'role:corporate_lawyer',
  advocate: 'role:corporate_lawyer',
  doctor: 'role:doctor_physician',
  doctors: 'role:doctor_physician',
  nurse: 'role:nurse_healthcare',
  nurses: 'role:nurse_healthcare',
  teacher: 'role:school_teacher',
  teachers: 'role:school_teacher',
  mason: 'role:construction_mason',
  mistri: 'role:construction_mason',
  plumber: 'role:plumber_trades',
  electrician: 'role:electrician_trades',
  driver: 'role:highway_truck_driver',
  drivers: 'role:highway_truck_driver',
};

/**
 * Normalize a user query by stripping filler/question words and canonicalizing
 * Indian occupation aliases so semantically equivalent queries share a cache key.
 */
export function normalizeQuery(rawQuery: string): string {
  let cleaned = rawQuery.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';

  // Replace multi-word aliases first
  for (const [alias, canonical] of Object.entries(ROLE_CANONICAL_ALIASES)) {
    if (alias.includes(' ') && cleaned.includes(alias)) {
      cleaned = cleaned.replaceAll(alias, ` ${canonical} `);
    }
  }

  const tokens = cleaned
    .split(/\s+/)
    .filter((tok) => tok.length > 0 && !FILLER_WORDS.has(tok))
    .map((tok) => ROLE_CANONICAL_ALIASES[tok] ?? tok);

  const uniqueSorted = Array.from(new Set(tokens)).sort();
  return uniqueSorted.join('|') || rawQuery.toLowerCase().trim();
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
