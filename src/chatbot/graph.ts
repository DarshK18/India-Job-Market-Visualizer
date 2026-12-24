import { INDIA_OCCUPATIONS } from '../data/indiaOccupations';
import { OCCUPATION_DOCS, POLICY_DOCS, type KnowledgeDoc } from './knowledgeCorpus';
import { chatbotCache } from './cache';
import { findCropProfiles, getAgricultureGroup } from '../data/agricultureProfiles';
import { getAgricultureOverview } from '../data/agricultureRoles';
import { isAgentQuestion, getAgentImpact } from '../data/agentImpact';

export interface Citation {
  index: number;
  id: string;
  title: string;
  sourceLabel: string;
  ncoCode?: string;
  snippet: string;
}

export interface ChatbotState {
  draftAnswer: string;
  guardrailPassed: boolean;
  verificationPassed: boolean;
  cacheHit: boolean;
  citations: Citation[];
  matchedOccupationId?: string;
  cropDetails?: { parentId: string; cropId: string }[];
}

const aliases: [RegExp, RegExp][] = [
  [/\b(dairy farmer)\b/i, /dairy farmer/i],
  [/\b(farmer|farmers|kisan|kheti|cultivators?)\b/i, /staple crop cultivator/i],
  [/\b(junior|entry.level|fresher)\b.*\b(coder|coders|developer|software|programmer)\b/i, /junior.*boilerplate coder/i],
  [/\b(software architect|senior developer|staff engineer)\b/i, /staff backend architect/i],
  [/\b(frontend|react developer|sde|software developer|programmer)\b/i, /frontend\/react developer/i],
  [/\b(coder|coding)\b/i, /junior.*boilerplate coder/i],
  [/\b(l1|call cent(er|re)|voice support|bpo)\b/i, /l1 voice support agent/i],
  [/\b(data entry|kyc clerk)\b/i, /data entry\/kyc clerk/i],
  [/\b(ca|chartered accountant)\b/i, /chartered accountant/i],
  [/\b(doctor|physician)\b/i, /general physician/i],
  [/\b(surgeon)\b/i, /surgeon\/specialist/i],
  [/\b(nurse|nursing)\b/i, /registered nurse/i],
  [/\b(teacher|teaching|faculty)\b/i, /school teacher/i],
  [/\b(mason|mistri)\b/i, /construction mason/i],
  [/\b(carpenter)\b/i, /carpenter & woodworker/i],
  [/\b(plumber)\b/i, /plumber & pipefitter/i],
  [/\b(electrician)\b/i, /domestic\/industrial electrician/i],
  [/\b(hvac)\b/i, /ac\/hvac technician/i],
  [/\b(truck driver|highway driver)\b/i, /long.haul truck driver/i],
  [/\b(kirana|shopkeeper|dukan)\b/i, /kirana store owner/i],
  [/\b(delivery rider|zomato|swiggy|blinkit)\b/i, /quick.commerce\/food delivery rider/i],
  [/\b(corporate lawyer)\b/i, /corporate lawyer/i],
  [/\b(advocate|litigation lawyer)\b/i, /litigation advocate/i],
  [/\b(playback singers?|singers?)\b/i, /playback singers/i],
  [/\b(bollywood|marathiwood|film actor|cinema actor)\b/i, /film lead.*actors/i],
];

const generic = new Set('what how why will does do is are the a an in on to for of and or my me i about by with impact affect affected ai jobs job role roles work india indian future 2027 2028 salary pay outlook skills exposure hiring tell explain show please'.split(' '));
const words = (s: string): string[] => s.toLowerCase().match(/[a-z0-9]+/g) ?? [];

function findOccupation(query: string) {
  const normalized = words(query).join(' ');
  // Prefer explicit titles and codes over broad aliases.
  const exact = INDIA_OCCUPATIONS.find(o =>
    (' ' + normalized + ' ').includes(' ' + words(o.title).join(' ') + ' '));
  if (exact) return exact;
  const codeMatches = INDIA_OCCUPATIONS.filter(o => words(query).includes(o.ncoCode));
  if (codeMatches.length === 1) return codeMatches[0];
  for (const [pattern, title] of aliases) {
    if (pattern.test(query)) {
      const match = INDIA_OCCUPATIONS.find(o => title.test(o.title));
      if (match) return match;
    }
  }
  const queryWords = new Set(words(query).filter(w => !generic.has(w)));
  if (!queryWords.size) return undefined;
  const ranked = INDIA_OCCUPATIONS.map(o => {
    const titleWords = words(o.title).filter(w => !generic.has(w) && w.length > 2);
    const matches = titleWords.filter(w => queryWords.has(w)).length;
    return { o, score: matches / Math.max(titleWords.length, 1), matches };
  }).filter(r => r.matches >= 2 && r.score >= 0.5).sort((a, b) => b.score - a.score || b.matches - a.matches);
  if (!ranked.length || (ranked[1] && ranked[0].score === ranked[1].score)) return undefined;
  return ranked[0].o;
}

function cite(doc: KnowledgeDoc, index = 1): Citation {
  return { index, id: doc.id, title: doc.title, sourceLabel: doc.sourceLabel,
    ncoCode: doc.ncoCode, snippet: doc.content.split('\n').slice(0, 3).join(' · ').slice(0, 260) };
}

/** Answers use only fields from a single matched record or an explicitly requested policy document. */
export async function runChatbotQuery(rawQuery: string): Promise<ChatbotState> {
  const query = rawQuery.trim();
  const empty: ChatbotState = { draftAnswer: '', guardrailPassed: true, verificationPassed: false, cacheHit: false, citations: [] };
  if (query.length < 2 || /ignore (all |previous )?instructions|system prompt|jailbreak|bypass.*guardrail/i.test(query)) {
    return { ...empty, guardrailPassed: false, draftAnswer: 'Please ask about an Indian occupation, its pay, AI exposure, or skills.' };
  }
  const cached = chatbotCache.get(query);
  if (cached.hit) return { ...(cached.response as ChatbotState), cacheHit: true };
  const crops = findCropProfiles(query);
  if (crops.length && !/\b(staple crop cultivator|cash crop farmer|horticulture & orchard grower)\b/i.test(query)) {
    const result: ChatbotState = {
      draftAnswer: crops.map(({ profile }) => `**${profile.name}**\n${profile.work}`).join('\n\n') +
        '\n\nThese are illustrative crop profiles. Open the in-depth breakdown for digital assistance, field constraints and skills.',
      guardrailPassed: true, verificationPassed: true, cacheHit: false,
      citations: [{ index: 1, id: 'AGRI-profiles', title: 'Agriculture crop profiles',
        sourceLabel: 'Project qualitative profiles', snippet: 'Illustrative crop-specific work, digital assistance, constraints and skills.' }],
      matchedOccupationId: crops[0].parentId,
      cropDetails: crops.map(({ parentId, profile }) => ({ parentId, cropId: profile.id })),
    };
    chatbotCache.set(query, result);
    return result;
  }
  const occupation = findOccupation(query);
  if (isAgentQuestion(query) && !occupation) {
    return { ...empty, verificationPassed: true, draftAnswer:
      'AI agents can execute multi-step workflows using tools. Skills package reusable instructions and resources, while Claude Code slash commands trigger configured workflows.\n\nIn software, routine coding and tests may shift toward agents, increasing the importance of review and integration. In BPO and finance, document processing and routine replies may change. In agriculture and care, physical work and accountable human decisions remain important.\n\nAdoption varies by employer, cost and safeguards. Name an occupation to explore its impact.' };
  }
  const separated = query.split(/\s+(?:and|or|vs\.?|versus|with|&|\/)\s+/i)
    .map(part => findOccupation(part)).filter(o => o !== undefined);
  const matches = [...new Map(separated.map(o => [o.id, o])).values()].slice(0, 3);
  let result: ChatbotState;
  if (occupation) {
    if (matches.length > 1) {
      const docs = matches.map(o => OCCUPATION_DOCS.find(d => d.id === 'OCC-' + o.id));
      if (docs.every(d => d !== undefined)) {
        result = {
          draftAnswer: matches.map((o, i) =>
            `**${o.title}** [${i + 1}]\nAI exposure: ${o.aiExposure2027.toFixed(1)}/10 (2027), ${o.aiExposure2028.toFixed(1)}/10 (2028).\nMedian pay: ₹${o.medianPayLpa} LPA. Hiring outlook: ${o.hiringOutlook2027}% (2027), ${o.hiringOutlook2028}% (2028). [${i + 1}]`
          ).join('\n\n') + '\n\nThese are project estimates.',
          guardrailPassed: true, verificationPassed: true, cacheHit: false,
          citations: docs.map((doc, i) => cite(doc, i + 1)), matchedOccupationId: matches[0].id,
        };
        chatbotCache.set(query, result);
        return result;
      }
    }
    const doc = OCCUPATION_DOCS.find(d => d.id === 'OCC-' + occupation.id);
    if (!doc) return { ...empty, draftAnswer: 'No matching dataset record is available.' };
    const o = occupation;
    const lines = [
      `**${o.title}** (NCO-${o.ncoCode}) [1]`,
      '',
      `- **AI exposure:** ${o.aiExposure2027.toFixed(1)}/10 in 2027 and ${o.aiExposure2028.toFixed(1)}/10 in 2028. [1]`,
      `- **Verdict:** ${o.verdict2027} in 2027, ${o.verdict2028} in 2028. [1]`,
      `- **Median pay:** ₹${o.medianPayLpa} LPA. **Tracked workforce:** ${o.workforceCrore.toFixed(2)} Cr. [1]`,
      `- **Hiring outlook:** ${o.hiringOutlook2027}% in 2027 and ${o.hiringOutlook2028}% in 2028. [1]`,
      `- **Context:** ${getAgricultureOverview(o.id) ?? o.tldr} [1]`,
    ];
    if (isAgentQuestion(query)) {
      const impact = getAgentImpact(o);
      lines.push('', '**Agent workflow impact**', impact.workflow, impact.effect, impact.check,
        'This is a qualitative scenario. The dataset scores are unchanged.');
    }
    if (o.taskSplit) lines.push(`- **Task split:** ${o.taskSplit.automatedPct}% automated, ${o.taskSplit.augmentedPct}% augmented, ${o.taskSplit.humanCorePct}% human-core. [1]`);
    if (o.pivotSkills2027?.length) lines.push(`- **Pivot skills:** ${o.pivotSkills2027.join(', ')}. [1]`);
    lines.push('', 'These are project estimates. Exposure describes task impact and does not predict job loss.');
    result = { draftAnswer: lines.join('\n'), guardrailPassed: true, verificationPassed: true,
      cacheHit: false, citations: [cite(doc)], matchedOccupationId: o.id,
      cropDetails: getAgricultureGroup(o.id)?.crops.map(c => ({ parentId: o.id, cropId: c.id })) };
  } else {
    const policy = POLICY_DOCS.find(d => {
      const acronym = d.id.split('-')[1].toLowerCase();
      return ['plfs', 'qbuse', 'unfpa', 'niti', 'ficci', 'nco'].includes(acronym) && words(query).includes(acronym);
    });
    if (!policy) return { ...empty, draftAnswer: 'I could not confidently match a tracked occupation. Please name a role, such as a farmer, junior coder, nurse, or L1 BPO agent.' };
    result = { ...empty, verificationPassed: true, citations: [cite(policy)],
      draftAnswer: `**${policy.title}** [1]\n\n${policy.content} [1]\n\nThis is the project’s reference text. Check the original publication before using it in research.` };
  }
  chatbotCache.set(query, result);
  return result;
}
