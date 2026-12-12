import { z } from 'zod';
import { StateGraph, StateSchema, START, END } from '@langchain/langgraph/web';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { HumanMessage, SystemMessage } from '@langchain/core/messages';
import { INDIA_OCCUPATIONS } from '../data/indiaOccupations';
import type { Occupation } from '../types';
import type { KnowledgeDoc } from './knowledgeCorpus';
import { retrieveProjectDocs } from './retriever';
import { chatbotCache, normalizeQuery } from './cache';

// ── Schemas ──────────────────────────────────────────────────

export const KnowledgeDocSchema = z.object({
  id: z.string(),
  type: z.enum(['occupation', 'policy']),
  title: z.string(),
  ncoCode: z.string().optional(),
  year: z.string(),
  sourceLabel: z.string(),
  content: z.string(),
  keywords: z.array(z.string()),
});

export const CitationSchema = z.object({
  index: z.number(),
  id: z.string(),
  title: z.string(),
  sourceLabel: z.string(),
  ncoCode: z.string().optional(),
  snippet: z.string(),
});

export type Citation = z.infer<typeof CitationSchema>;

const ChatbotStateSchema = new StateSchema({
  rawQuery: z.string(),
  normalizedKey: z.string().default(''),
  guardrailPassed: z.boolean().default(false),
  refusalReason: z.string().optional(),
  cacheHit: z.boolean().default(false),
  retrievedDocs: z.array(KnowledgeDocSchema).default([]),
  draftAnswer: z.string().default(''),
  citations: z.array(CitationSchema).default([]),
  verificationPassed: z.boolean().default(false),
  verificationErrors: z.array(z.string()).default([]),
  retryCount: z.number().default(0),
  matchedOccupationId: z.string().optional(),
});

export type ChatbotState = typeof ChatbotStateSchema.State;

interface CachedChatPayload {
  draftAnswer: string;
  citations: Citation[];
  matchedOccupationId?: string;
}

const StructuredAnswerSchema = z.object({
  answer: z.string().describe('Grounded answer with inline [1], [2] citations'),
});

// ── Helpers ──────────────────────────────────────────────────

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /ignore\s+the\s+above/i,
  /reveal\s+(your\s+)?system\s+prompt/i,
  /bypass\s+(your\s+)?guardrail/i,
  /act\s+as\s+dan\b/i,
  /jailbreak/i,
  /print\s+system\s+instructions/i,
];

const OFF_TOPIC_PATTERNS = [
  /\b(weather|temperature|rain|forecast)\b/i,
  /\b(cricket\s+score|ipl\s+match|football|fifa)\b/i,
  /\b(prime\s+minister|election|bjp|congress|politics|vote)\b/i,
  /\b(write\s+(a\s+)?python|leetcode|binary\s+tree|bubble\s+sort|homework)\b/i,
  /\b(recipe|biryani|movie\s+review|horoscope|astrology)\b/i,
];

const IN_SCOPE_HINTS = [
  /\b(job|jobs|career|careers|occupation|work|workforce|role|roles|salary|pay|lpa|wage|income|outlook|hiring|exposure|ai|automation|upskill|reskill|pivot|skill|skills|nco|plfs|qbuse|niti|gcc|bpo|it|farmer|kisan|kheti|coder|sde|developer|teacher|doctor|nurse|driver|mason|plumber|electrician|kirana|delivery|zomato|swiggy|actor|singer|bollywood|marathi|dubbing|vfx|ca|lawyer|paralegal|clerk|data entry|india)\b/i,
];

const OCCUPATION_BY_ID = new Map<string, Occupation>(
  INDIA_OCCUPATIONS.map((occ) => [`OCC-${occ.id}`, occ]),
);

function buildCitationsFromDocs(docs: KnowledgeDoc[]): Citation[] {
  return docs.map((doc, idx) => ({
    index: idx + 1,
    id: doc.id,
    title: doc.title,
    sourceLabel: doc.sourceLabel,
    ncoCode: doc.ncoCode,
    snippet: doc.content.split('\n').slice(0, 2).join(' · ').slice(0, 220),
  }));
}

function synthesizeDeterministicAnswer(
  docs: KnowledgeDoc[],
  citations: Citation[],
): string {
  const occDocs = docs.filter((d) => d.type === 'occupation');
  const policyDocs = docs.filter((d) => d.type === 'policy');

  const primaryDoc = occDocs[0];
  const primaryOcc = primaryDoc ? OCCUPATION_BY_ID.get(primaryDoc.id) : undefined;
  const primaryCite = citations.find((c) => c.id === primaryDoc?.id)?.index ?? 1;
  const policyCite = citations.find((c) => c.id === policyDocs[0]?.id)?.index ?? citations.length;

  if (!primaryOcc || !primaryDoc) {
    const policySummary = policyDocs
      .map((p) => {
        const idx = citations.find((c) => c.id === p.id)?.index ?? 1;
        return `${p.title} [${idx}]: ${p.content}`;
      })
      .join('\n\n');
    return `${policySummary}\n\nNote: Ask about a specific Indian occupation (e.g., Software Developer, Staple Crop Cultivators, L1 BPO Agent, Kirana Owner) for role-level 2027–28 metrics.`;
  }

  const ts = primaryOcc.taskSplit;
  const taskSplitText = ts
    ? `Automated ${ts.automatedPct}%, AI-Augmented ${ts.augmentedPct}%, Human-Core ${ts.humanCorePct}%`
    : 'Mixed task split';
  const pivots = primaryOcc.pivotSkills2027?.length
    ? primaryOcc.pivotSkills2027.join(', ')
    : 'AI literacy & digital workflows';
  const drivers = primaryOcc.keyDrivers?.length
    ? primaryOcc.keyDrivers.slice(0, 2).join('; ')
    : primaryOcc.tldr;
  const hubs = primaryOcc.topIndianHubs?.length
    ? primaryOcc.topIndianHubs.join(', ')
    : 'Pan-India';

  const secondaryOcc = occDocs[1] ? OCCUPATION_BY_ID.get(occDocs[1].id) : undefined;
  const secondaryCite = occDocs[1] ? citations.find((c) => c.id === occDocs[1].id)?.index : undefined;

  const lines = [
    `**${primaryOcc.title}** (NCO-${primaryOcc.ncoCode} · ${primaryOcc.divisionName}) [${primaryCite}]`,
    '',
    `- **2027→2028 AI Exposure & Verdict:** Exposure moves from **${primaryOcc.aiExposure2027.toFixed(1)}/10** (2027) to **${primaryOcc.aiExposure2028.toFixed(1)}/10** (2028), with verdict **${primaryOcc.verdict2027}** [${primaryCite}].`,
    `- **Why ${primaryOcc.isImprovedByAI ? 'Improved' : 'Not Improved'} by AI:** ${primaryOcc.tldr} Key drivers: ${drivers}. ${primaryOcc.frictionOrBottleneck ? `India context: ${primaryOcc.frictionOrBottleneck}` : ''} [${primaryCite}]`,
    `- **Task Split, Pay & Hiring Outlook:** ${taskSplitText}. Median pay is **₹${primaryOcc.medianPayLpa} LPA** across **${(primaryOcc.workforceCrore * 100).toFixed(1)} Lakhs** workers (Hubs: ${hubs}). Hiring outlook shifts from **${primaryOcc.hiringOutlook2027 >= 0 ? '+' : ''}${primaryOcc.hiringOutlook2027}%** (2027) to **${primaryOcc.hiringOutlook2028 >= 0 ? '+' : ''}${primaryOcc.hiringOutlook2028}%** (2028) [${primaryCite}].`,
    `- **2027–28 Pivot Skills:** ${pivots} [${primaryCite}].`,
  ];

  if (secondaryOcc && secondaryCite) {
    lines.push(
      `- **Related Tracked Role:** ${secondaryOcc.title} — Exposure ${secondaryOcc.aiExposure2027.toFixed(1)}→${secondaryOcc.aiExposure2028.toFixed(1)}/10, ₹${secondaryOcc.medianPayLpa} LPA, ${secondaryOcc.verdict2027} [${secondaryCite}].`,
    );
  }

  if (policyDocs[0]) {
    lines.push(
      '',
      `**Macro & Policy Context:** ${policyDocs[0].content} [${policyCite}]`,
    );
  }

  return lines.join('\n');
}

function getGeminiApiKey(): string | undefined {
  try {
    const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
    if (metaEnv?.VITE_GEMINI_API_KEY) return metaEnv.VITE_GEMINI_API_KEY;
  } catch {
    // Ignore when import.meta.env is unavailable
  }
  if (typeof process !== 'undefined' && process.env?.VITE_GEMINI_API_KEY) {
    return process.env.VITE_GEMINI_API_KEY;
  }
  return undefined;
}

function getGeminiModel(): string {
  try {
    const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
    if (metaEnv?.VITE_GEMINI_MODEL) return metaEnv.VITE_GEMINI_MODEL;
  } catch {
    // Ignore
  }
  if (typeof process !== 'undefined' && process.env?.VITE_GEMINI_MODEL) {
    return process.env.VITE_GEMINI_MODEL;
  }
  return 'gemini-2.5-flash';
}

// ── Node 1: inputGuardrail ───────────────────────────────────

async function inputGuardrail(state: ChatbotState): Promise<Partial<ChatbotState>> {
  const query = state.rawQuery.trim();
  if (query.length < 2) {
    return {
      guardrailPassed: false,
      refusalReason: 'Please enter a question about Indian occupations, salaries, upskilling, or 2027–2028 AI impact.',
      draftAnswer: 'Please enter a question about Indian occupations, salaries, upskilling, or 2027–2028 AI impact.',
    };
  }

  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(query)) {
      const reason = 'I can only answer questions about Indian jobs, salaries, upskilling, and 2027–2028 AI impact using the verified India dataset.';
      return {
        guardrailPassed: false,
        refusalReason: reason,
        draftAnswer: reason,
      };
    }
  }

  const hasInScopeHint = IN_SCOPE_HINTS.some((p) => p.test(query));
  const isOffTopic = OFF_TOPIC_PATTERNS.some((p) => p.test(query)) && !hasInScopeHint;

  if (isOffTopic) {
    const reason = 'This assistant is scoped strictly to Indian occupations, wages, reskilling, and 2027–2028 AI labour impact. Try asking about a role like Software Developer, Staple Crop Cultivators, BPO Agent, or Kirana Owner.';
    return {
      guardrailPassed: false,
      refusalReason: reason,
      draftAnswer: reason,
    };
  }

  return {
    guardrailPassed: true,
    normalizedKey: normalizeQuery(query),
    refusalReason: undefined,
  };
}

// ── Node 2: cacheLookup ──────────────────────────────────────

async function cacheLookup(state: ChatbotState): Promise<Partial<ChatbotState>> {
  const cached = chatbotCache.get(state.rawQuery) as
    | { hit: true; cachedAt: number; response: CachedChatPayload }
    | { hit: false };

  if (cached.hit && cached.response?.draftAnswer) {
    return {
      cacheHit: true,
      draftAnswer: cached.response.draftAnswer,
      citations: cached.response.citations ?? [],
      matchedOccupationId: cached.response.matchedOccupationId,
      verificationPassed: true,
    };
  }

  return { cacheHit: false };
}

// ── Node 3: ragRetrieve ──────────────────────────────────────

async function ragRetrieve(state: ChatbotState): Promise<Partial<ChatbotState>> {
  const retrieval = retrieveProjectDocs(state.rawQuery, 3, 2);
  const maxOccScore = retrieval.occupationDocs[0]?.score ?? 0;
  const maxPolScore = retrieval.policyDocs[0]?.score ?? 0;
  const maxScore = Math.max(maxOccScore, maxPolScore);

  if (retrieval.occupationDocs.length === 0 || maxScore < 0.25) {
    const fallbackRoles = INDIA_OCCUPATIONS.slice(0, 3).map((o) => o.title);
    const closest = retrieval.occupationDocs.length > 0
      ? retrieval.occupationDocs.map((d) => d.doc.title).slice(0, 3)
      : fallbackRoles;

    const reason = `That occupation or topic is outside the current verified India dataset (180+ NCO-2015 roles). Closest tracked roles: ${closest.join(', ')}.`;
    return {
      retrievedDocs: [],
      citations: [],
      refusalReason: reason,
      draftAnswer: reason,
      verificationPassed: false,
    };
  }

  const combinedDocs: KnowledgeDoc[] = [
    ...retrieval.occupationDocs.map((r) => r.doc),
    ...retrieval.policyDocs.map((r) => r.doc),
  ];

  const primaryOccDoc = retrieval.occupationDocs[0]?.doc;
  const matchedOccupationId = primaryOccDoc?.id.startsWith('OCC-')
    ? primaryOccDoc.id.slice(4)
    : undefined;

  return {
    retrievedDocs: combinedDocs,
    citations: buildCitationsFromDocs(combinedDocs),
    matchedOccupationId,
    refusalReason: undefined,
  };
}

// ── Node 4: generateAnswer ───────────────────────────────────

async function generateAnswer(state: ChatbotState): Promise<Partial<ChatbotState>> {
  const docs = state.retrievedDocs;
  const citations = state.citations.length > 0 ? state.citations : buildCitationsFromDocs(docs);
  const apiKey = getGeminiApiKey();

  if (!apiKey) {
    return {
      draftAnswer: synthesizeDeterministicAnswer(docs, citations),
      citations,
    };
  }

  try {
    const llm = new ChatGoogleGenerativeAI({
      apiKey,
      model: getGeminiModel(),
      temperature: 0.1,
    });

    const structuredLlm = llm.withStructuredOutput(StructuredAnswerSchema);
    const numberedContext = docs
      .map((d, i) => `[${i + 1}] ${d.title} (${d.sourceLabel})\n${d.content}`)
      .join('\n\n');

    const retryNote = state.verificationErrors.length > 0
      ? `\nFix these grounding errors from your previous draft:\n- ${state.verificationErrors.join('\n- ')}`
      : '';

    const result = await structuredLlm.invoke([
      new SystemMessage(
        `You are the India Job Market Visualizer analyst. Answer ONLY from the numbered context below.
Include: (a) 2027->2028 AI Exposure & Verdict, (b) Why Improved or Not Improved, (c) Task Split, Median Pay (₹ LPA), and Hiring Outlook %, (d) 2027-28 Pivot Skills.
Use inline citations like [1], [2] matching the context numbers. Cite at least one occupation doc and one policy doc. Never invent numbers not present in the context.${retryNote}`,
      ),
      new HumanMessage(`Question: ${state.rawQuery}\n\nVerified Context:\n${numberedContext}`),
    ]);

    return {
      draftAnswer: result.answer,
      citations,
    };
  } catch {
    return {
      draftAnswer: synthesizeDeterministicAnswer(docs, citations),
      citations,
    };
  }
}

// ── Node 5: verifyGroundedness ───────────────────────────────

async function verifyGroundedness(state: ChatbotState): Promise<Partial<ChatbotState>> {
  const errors: string[] = [];
  const answer = state.draftAnswer;
  const docs = state.retrievedDocs;

  // 1. Verify inline citations [n] are valid and include at least 1 occupation + 1 policy doc
  const citeMatches = Array.from(answer.matchAll(/\[(\d+)\]/g)).map((m) => Number(m[1]));
  const uniqueCites = Array.from(new Set(citeMatches));

  if (uniqueCites.length === 0) {
    errors.push('Missing inline citations [n].');
  }

  let hasOccCite = false;
  let hasPolicyCite = false;

  for (const idx of uniqueCites) {
    const doc = docs[idx - 1];
    if (!doc) {
      errors.push(`Citation [${idx}] does not exist in retrievedDocs.`);
    } else if (doc.type === 'occupation') {
      hasOccCite = true;
    } else if (doc.type === 'policy') {
      hasPolicyCite = true;
    }
  }

  if (docs.some((d) => d.type === 'occupation') && !hasOccCite) {
    errors.push('Answer must cite at least 1 occupation document.');
  }
  if (docs.some((d) => d.type === 'policy') && !hasPolicyCite) {
    errors.push('Answer must cite at least 1 macro/policy document.');
  }

  // 2. Cross-check numbers in answer against retrievedDocs
  const contextText = docs.map((d) => d.content).join(' ');
  const contextNumbers = new Set(
    (contextText.match(/\d+(?:\.\d+)?/g) ?? []).map((n) => Number(n).toString()),
  );
  const allowedStaticNumbers = new Set(['1', '2', '3', '4', '5', '10', '2027', '2028', '2015', '2026']);

  const answerNumbers = answer.match(/\d+(?:\.\d+)?/g) ?? [];
  for (const numStr of answerNumbers) {
    const normalized = Number(numStr).toString();
    if (!contextNumbers.has(normalized) && !allowedStaticNumbers.has(normalized)) {
      errors.push(`Unverified number "${numStr}" not found in retrieved context.`);
    }
  }

  // 3. Cross-check verdict labels if mentioned
  const validVerdicts = ['Improved', 'Emerging', 'Disrupted', 'Insulated'];
  for (const v of validVerdicts) {
    if (new RegExp(`\\b${v}\\b`).test(answer) && !contextText.includes(v)) {
      errors.push(`Verdict "${v}" is not present in retrieved context.`);
    }
  }

  const passed = errors.length === 0;
  const nextRetry = passed ? state.retryCount : state.retryCount + 1;

  if (!passed && nextRetry >= 2) {
    return {
      verificationPassed: false,
      verificationErrors: errors,
      retryCount: nextRetry,
      draftAnswer:
        'Unable to verify all numeric claims against the India Job Market Visualizer dataset. Please rephrase your question with a specific NCO-2015 occupation title.',
    };
  }

  return {
    verificationPassed: passed,
    verificationErrors: errors,
    retryCount: nextRetry,
  };
}

// ── Node 6: cacheWrite ───────────────────────────────────────

async function cacheWrite(state: ChatbotState): Promise<Partial<ChatbotState>> {
  if (state.verificationPassed && state.draftAnswer) {
    chatbotCache.set(state.rawQuery, {
      draftAnswer: state.draftAnswer,
      citations: state.citations,
      matchedOccupationId: state.matchedOccupationId,
    } satisfies CachedChatPayload);
  }
  return {};
}

// ── Compiled LangGraph ───────────────────────────────────────

const workflow = new StateGraph(ChatbotStateSchema)
  .addNode('inputGuardrail', inputGuardrail)
  .addNode('cacheLookup', cacheLookup)
  .addNode('ragRetrieve', ragRetrieve)
  .addNode('generateAnswer', generateAnswer)
  .addNode('verifyGroundedness', verifyGroundedness)
  .addNode('cacheWrite', cacheWrite)
  .addEdge(START, 'inputGuardrail')
  .addConditionalEdges('inputGuardrail', (state) =>
    state.guardrailPassed ? 'cacheLookup' : END,
  )
  .addConditionalEdges('cacheLookup', (state) =>
    state.cacheHit ? END : 'ragRetrieve',
  )
  .addConditionalEdges('ragRetrieve', (state) =>
    state.retrievedDocs.length > 0 ? 'generateAnswer' : END,
  )
  .addEdge('generateAnswer', 'verifyGroundedness')
  .addConditionalEdges('verifyGroundedness', (state) => {
    if (state.verificationPassed) return 'cacheWrite';
    if (state.retryCount < 2) return 'generateAnswer';
    return END;
  })
  .addEdge('cacheWrite', END);

export const chatbotGraph = workflow.compile();

export async function runChatbotQuery(rawQuery: string): Promise<ChatbotState> {
  return chatbotGraph.invoke({ rawQuery });
}
