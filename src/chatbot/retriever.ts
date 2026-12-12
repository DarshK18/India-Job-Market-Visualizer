import { KNOWLEDGE_CORPUS, type KnowledgeDoc } from './knowledgeCorpus';

export interface RetrievedDoc {
  doc: KnowledgeDoc;
  score: number; // Normalized 0–1
  matchedAliases: string[];
}

export interface RetrievalResult {
  query: string;
  expandedTerms: string[];
  occupationDocs: RetrievedDoc[];
  policyDocs: RetrievedDoc[];
}

/**
 * Indian occupation & policy synonym map for query expansion and alias boosting.
 */
export const INDIAN_SYNONYM_MAP: Record<string, string[]> = {
  // Agriculture
  farmer: ['staple crop cultivators', 'agriculture', 'horticulture', 'dairy', 'agri'],
  farmers: ['staple crop cultivators', 'agriculture', 'horticulture', 'dairy', 'agri'],
  kisan: ['staple crop cultivators', 'agriculture', 'krishi', 'horticulture'],
  kheti: ['staple crop cultivators', 'agriculture', 'crop', 'farm'],
  krishi: ['staple crop cultivators', 'agriculture', 'agri-drone'],
  cultivator: ['staple crop cultivators', 'agriculture'],
  // IT / Software / GCC
  coder: ['software', 'developer', 'engineer', 'it', 'gcc', 'ai/ml'],
  coders: ['software', 'developer', 'engineer', 'it', 'gcc'],
  sde: ['software', 'developer', 'engineer', 'it', 'gcc'],
  developer: ['software', 'developer', 'engineer', 'it', 'gcc'],
  programmer: ['software', 'developer', 'engineer', 'it'],
  swe: ['software', 'developer', 'engineer', 'it'],
  'software engineer': ['software', 'developer', 'architect', 'it', 'gcc'],
  it: ['software', 'gcc', 'ai/ml', 'cloud', 'devops', 'qa'],
  gcc: ['it', 'software', 'ai/ml', 'architect', 'niti'],
  // BPO / Clerical
  'call center': ['bpo', 'voice', 'customer', 'support', 'kpo'],
  'call centre': ['bpo', 'voice', 'customer', 'support', 'kpo'],
  telecaller: ['bpo', 'voice', 'customer', 'sales'],
  'customer care': ['bpo', 'voice', 'customer', 'support'],
  bpo: ['bpo', 'kpo', 'voice', 'clerical', 'customer'],
  'data entry': ['data entry', 'kyc', 'clerk', 'back-office', 'clerical'],
  kyc: ['data entry', 'kyc', 'clerk', 'compliance'],
  // Cinema, Music, Arts
  'marathi actor': ['cinema', 'music', 'arts', 'marathiwood', 'actors', 'natak'],
  bollywood: ['cinema', 'music', 'arts', 'actors', 'film', 'director', 'vfx'],
  tollywood: ['cinema', 'music', 'arts', 'actors', 'film'],
  mollywood: ['cinema', 'music', 'arts', 'actors', 'film'],
  marathiwood: ['cinema', 'music', 'arts', 'marathi', 'natak', 'actors'],
  singer: ['cinema', 'music', 'arts', 'playback', 'singer', 'musician'],
  actor: ['cinema', 'music', 'arts', 'actors', 'film', 'natak'],
  dubbing: ['dubbing', 'voice', 'cinema', 'ficci', 'localization'],
  vfx: ['vfx', 'roto', 'animation', 'cinema', 'post-production'],
  // Finance & Legal
  ca: ['chartered accountant', 'tax', 'audit', 'finance'],
  accountant: ['chartered accountant', 'accountant', 'audit', 'finance'],
  lawyer: ['lawyer', 'corporate', 'legal', 'paralegal', 'advocate'],
  advocate: ['lawyer', 'legal', 'paralegal'],
  paralegal: ['paralegal', 'legal', 'contract'],
  // Retail, Kirana & Gig
  kirana: ['kirana', 'retail', 'merchant', 'shopkeeper', 'qbuse'],
  shopkeeper: ['kirana', 'retail', 'merchant'],
  dukan: ['kirana', 'retail', 'merchant'],
  delivery: ['quick-commerce', 'delivery', 'rider', 'gig', 'logistics'],
  zomato: ['quick-commerce', 'delivery', 'rider', 'gig'],
  swiggy: ['quick-commerce', 'delivery', 'rider', 'gig'],
  blinkit: ['quick-commerce', 'delivery', 'rider', 'gig'],
  driver: ['driver', 'truck', 'logistics', 'cab', 'transport'],
  // Healthcare
  doctor: ['doctor', 'physician', 'medical', 'surgeon', 'healthcare'],
  mbbs: ['doctor', 'physician', 'medical', 'healthcare'],
  nurse: ['nurse', 'nursing', 'asha', 'healthcare'],
  asha: ['asha', 'community health', 'healthcare'],
  // Education
  teacher: ['teacher', 'school', 'faculty', 'education', 'tutor'],
  professor: ['professor', 'university', 'faculty', 'education'],
  // Trades & Construction
  mason: ['mason', 'construction', 'bricklayer', 'trades'],
  mistri: ['mason', 'carpenter', 'construction', 'trades'],
  plumber: ['plumber', 'pipe', 'construction', 'trades'],
  electrician: ['electrician', 'wiring', 'solar', 'trades'],
  // Policy shortcuts
  plfs: ['plfs', '64.33', 'lfpr', 'unemployment', 'mospi'],
  parliament: ['parliament', 'standing committee', 'reskilling', 'ai labs'],
  niti: ['niti aayog', 'gcc', 'roadmap', 'tech services'],
  qbuse: ['qbuse', 'unincorporated', '15.03', 'cashless'],
  unfpa: ['unfpa', '147.7', 'population', 'census'],
  nasscom: ['nasscom', 'naukri', 'gpu', 'wage premium'],
  ficci: ['ficci', 'ey', '2.78t', 'dubbing', 'films'],
};

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'i', 'me', 'my', 'we', 'our', 'you', 'your', 'he', 'she', 'it', 'they',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'about', 'as',
  'how', 'what', 'which', 'who', 'whom', 'when', 'where', 'why',
  'will', 'would', 'can', 'could', 'should', 'do', 'does', 'did',
  'affect', 'impact', 'india', 'indian', 'job', 'jobs', 'role', 'roles', 'ai',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+/\-\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

// ── Precomputed BM25 Index ───────────────────────────────────

interface IndexedDoc {
  doc: KnowledgeDoc;
  tf: Map<string, number>;
  length: number;
  titleLower: string;
}

const BM25_K1 = 1.5;
const BM25_B = 0.75;

const INDEXED_CORPUS: IndexedDoc[] = KNOWLEDGE_CORPUS.map((doc) => {
  const tokens = [
    ...tokenize(doc.title),
    ...tokenize(doc.title), // 2x title weight
    ...doc.keywords.flatMap((k) => tokenize(k)),
    ...tokenize(doc.content),
  ];
  const tf = new Map<string, number>();
  for (const tok of tokens) {
    tf.set(tok, (tf.get(tok) ?? 0) + 1);
  }
  return {
    doc,
    tf,
    length: tokens.length,
    titleLower: doc.title.toLowerCase(),
  };
});

const AVG_DOC_LEN =
  INDEXED_CORPUS.reduce((sum, d) => sum + d.length, 0) / Math.max(INDEXED_CORPUS.length, 1);

const DOC_FREQ = new Map<string, number>();
for (const entry of INDEXED_CORPUS) {
  for (const term of entry.tf.keys()) {
    DOC_FREQ.set(term, (DOC_FREQ.get(term) ?? 0) + 1);
  }
}

function getIdf(term: string): number {
  const n = INDEXED_CORPUS.length;
  const df = DOC_FREQ.get(term) ?? 0;
  return Math.log(1 + (n - df + 0.5) / (df + 0.5));
}

function expandQuery(rawQuery: string): {
  queryTokens: string[];
  expandedTerms: string[];
  matchedAliases: string[];
} {
  const lower = rawQuery.toLowerCase();
  const baseTokens = tokenize(lower).filter((t) => !STOP_WORDS.has(t));
  const expanded = new Set<string>(baseTokens);
  const matchedAliases: string[] = [];

  // Multi-word & single-word alias matching
  for (const [alias, targets] of Object.entries(INDIAN_SYNONYM_MAP)) {
    const isMatch = alias.includes(' ')
      ? lower.includes(alias)
      : baseTokens.includes(alias) || lower.split(/\W+/).includes(alias);

    if (isMatch) {
      matchedAliases.push(alias);
      for (const target of targets) {
        for (const tok of tokenize(target)) {
          expanded.add(tok);
        }
      }
    }
  }

  return {
    queryTokens: baseTokens,
    expandedTerms: Array.from(expanded),
    matchedAliases,
  };
}

function scoreEntry(
  entry: IndexedDoc,
  queryTokens: string[],
  expandedTerms: string[],
  matchedAliases: string[],
): { rawScore: number; docMatchedAliases: string[] } {
  let bm25 = 0;

  for (const term of expandedTerms) {
    const freq = entry.tf.get(term) ?? 0;
    if (freq === 0) continue;

    const idf = getIdf(term);
    const denom = freq + BM25_K1 * (1 - BM25_B + BM25_B * (entry.length / AVG_DOC_LEN));
    const termScore = idf * ((freq * (BM25_K1 + 1)) / denom);

    // Original query tokens get full weight; alias-expanded tokens get 0.8x
    const weight = queryTokens.includes(term) ? 1.0 : 0.8;
    bm25 += termScore * weight;
  }

  // Title & alias boost
  const docMatchedAliases: string[] = [];
  let boost = 0;

  for (const alias of matchedAliases) {
    const targets = INDIAN_SYNONYM_MAP[alias] ?? [];
    for (const target of targets) {
      if (entry.titleLower.includes(target) || entry.doc.keywords.includes(target)) {
        boost += 2.5;
        if (!docMatchedAliases.includes(alias)) docMatchedAliases.push(alias);
        break;
      }
    }
  }

  for (const tok of queryTokens) {
    if (entry.titleLower.includes(tok)) {
      boost += 1.5;
    }
  }

  return {
    rawScore: bm25 + boost,
    docMatchedAliases,
  };
}

function normalizeScores(
  items: { doc: KnowledgeDoc; rawScore: number; matchedAliases: string[] }[],
  limit: number,
): RetrievedDoc[] {
  const sorted = items
    .filter((i) => i.rawScore > 0)
    .sort((a, b) => b.rawScore - a.rawScore)
    .slice(0, limit);

  if (sorted.length === 0) return [];
  const maxScore = sorted[0].rawScore;

  return sorted.map((item) => ({
    doc: item.doc,
    score: Math.round((item.rawScore / maxScore) * 1000) / 1000,
    matchedAliases: item.matchedAliases,
  }));
}

/**
 * Retrieve top-3 matching occupation docs and top-2 relevant policy docs
 * using hybrid BM25/TF-IDF + Indian occupation alias scoring.
 */
export function retrieveContext(
  query: string,
  topKOccupations = 3,
  topKPolicy = 2,
): RetrievalResult {
  const { queryTokens, expandedTerms, matchedAliases } = expandQuery(query);

  const occupationCandidates: { doc: KnowledgeDoc; rawScore: number; matchedAliases: string[] }[] = [];
  const policyCandidates: { doc: KnowledgeDoc; rawScore: number; matchedAliases: string[] }[] = [];

  for (const entry of INDEXED_CORPUS) {
    const { rawScore, docMatchedAliases } = scoreEntry(entry, queryTokens, expandedTerms, matchedAliases);
    if (entry.doc.type === 'occupation') {
      occupationCandidates.push({ doc: entry.doc, rawScore, matchedAliases: docMatchedAliases });
    } else {
      policyCandidates.push({ doc: entry.doc, rawScore, matchedAliases: docMatchedAliases });
    }
  }

  const occupationDocs = normalizeScores(occupationCandidates, topKOccupations);
  let policyDocs = normalizeScores(policyCandidates, topKPolicy);

  // Always include foundational PLFS + NCO caveat policy docs as fallback if no policy terms matched
  if (policyDocs.length === 0) {
    const fallbackIds = ['DOC-PLFS-26', 'DOC-NCO-15'];
    policyDocs = INDEXED_CORPUS
      .filter((e) => fallbackIds.includes(e.doc.id))
      .slice(0, topKPolicy)
      .map((e, idx) => ({
        doc: e.doc,
        score: idx === 0 ? 0.5 : 0.4,
        matchedAliases: [],
      }));
  }

  return {
    query,
    expandedTerms,
    occupationDocs,
    policyDocs,
  };
}

export const retrieveProjectDocs = retrieveContext;
