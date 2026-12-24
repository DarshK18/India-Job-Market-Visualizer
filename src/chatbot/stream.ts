import { runChatbotQuery, type ChatbotState } from './graph';

export type ChatStreamEvent =
  | { type: 'start'; metadata: Omit<ChatbotState, 'draftAnswer'> }
  | { type: 'delta'; text: string }
  | { type: 'done' };

/**
 * Stream the grounded local answer in small chunks. No external model or
 * network request is involved. Aborting stops subsequent chunks.
 */
export async function* streamChatbotQuery(
  query: string,
  signal?: AbortSignal,
  intervalMs = 32,
): AsyncGenerator<ChatStreamEvent> {
  signal?.throwIfAborted();
  const answer = await runChatbotQuery(query);
  signal?.throwIfAborted();
  yield {
    type: 'start',
    metadata: {
      guardrailPassed: answer.guardrailPassed,
      verificationPassed: answer.verificationPassed,
      cacheHit: answer.cacheHit,
      citations: answer.citations,
      matchedOccupationId: answer.matchedOccupationId,
      cropDetails: answer.cropDetails,
    },
  };
  const words = answer.draftAnswer.match(/\S+\s*|\s+/g) ?? [];
  for (let i = 0; i < words.length; i += 4) {
    signal?.throwIfAborted();
    if (intervalMs > 0) await new Promise<void>(resolve => globalThis.setTimeout(resolve, intervalMs));
    signal?.throwIfAborted();
    yield { type: 'delta', text: words.slice(i, i + 4).join('') };
  }
  yield { type: 'done' };
}
