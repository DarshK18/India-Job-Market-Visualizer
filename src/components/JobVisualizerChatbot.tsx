import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Trash2, X, Send, ChevronDown, ChevronRight } from 'lucide-react';
import { runChatbotQuery, type Citation } from '../chatbot/graph';
import { chatbotCache } from '../chatbot/cache';

interface JobVisualizerChatbotProps {
  onSelectOccupation: (id: string) => void;
  dark?: boolean;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  guardrailPassed?: boolean;
  verificationPassed?: boolean;
  cacheHit?: boolean;
  citations?: Citation[];
  matchedOccupationId?: string;
}

const QUICK_CHIPS = [
  'I am a farmer — how much will AI affect me?',
  'What happens to Junior Software Coders in 2027–28?',
  'How does AI impact Bollywood / Marathiwood actors & singers?',
  'Is L1 BPO support safe or disrupted by AI?',
];

function renderFormattedLine(
  line: string,
  onCiteClick: (index: number) => void,
  chipBg: string,
  chipBorder: string,
  chipText: string,
) {
  const parts = line.split(/(\[\d+\]|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    const citeMatch = part.match(/^\[(\d+)\]$/);
    if (citeMatch) {
      const idx = Number(citeMatch[1]);
      return (
        <button
          key={i}
          type="button"
          onClick={() => onCiteClick(idx)}
          className="inline-flex items-center px-1 py-0 mx-0.5 text-[10px] font-mono rounded-sm hover:opacity-80 transition-opacity align-baseline"
          style={{ background: chipBg, border: `1px solid ${chipBorder}`, color: chipText }}
          title={`View source [${idx}]`}
        >
          [{idx}]
        </button>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function JobVisualizerChatbot({
  onSelectOccupation,
  dark = true,
}: JobVisualizerChatbotProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({});
  const [highlightedCite, setHighlightedCite] = useState<{ msgId: string; idx: number } | null>(null);
  const [cacheClearedNote, setCacheClearedNote] = useState(false);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const msgIdRef = useRef(0);
  const nextId = (prefix: string) => {
    msgIdRef.current += 1;
    return `${prefix}-${msgIdRef.current}`;
  };

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  const palette = dark
    ? {
        surface: '#181A20',
        panelBg: '#14161B',
        border: '#2A2D35',
        text: '#E5E7EB',
        muted: '#94A3B8',
        faint: '#64748B',
        inputBg: '#101216',
        userBubble: '#1F222A',
        assistantBubble: '#181A20',
        chipBg: '#1F222A',
      }
    : {
        surface: '#FFFFFF',
        panelBg: '#F8F9FA',
        border: '#E2E8F0',
        text: '#0F172A',
        muted: '#475569',
        faint: '#64748B',
        inputBg: '#FFFFFF',
        userBubble: '#E2E8F0',
        assistantBubble: '#FFFFFF',
        chipBg: '#F1F5F9',
      };

  const handleSend = async (queryText?: string) => {
    const q = (queryText ?? input).trim();
    if (!q || loading) return;

    const userMsg: ChatMessage = {
      id: nextId('u'),
      role: 'user',
      text: q,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInput('');
    setLoading(true);

    try {
      const state = await runChatbotQuery(q);
      const assistantMsg: ChatMessage = {
        id: nextId('a'),
        role: 'assistant',
        text: state.draftAnswer || state.refusalReason || 'No verified response available.',
        guardrailPassed: state.guardrailPassed,
        verificationPassed: state.verificationPassed,
        cacheHit: state.cacheHit,
        citations: state.citations,
        matchedOccupationId: state.matchedOccupationId,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId('e'),
          role: 'assistant',
          text: 'Unable to process query right now. Please try again with an Indian occupation name.',
          guardrailPassed: true,
          verificationPassed: false,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearCache = () => {
    chatbotCache.clear();
    setCacheClearedNote(true);
    setTimeout(() => setCacheClearedNote(false), 1800);
  };

  const handleCiteClick = (msgId: string, idx: number) => {
    setExpandedSources((prev) => ({ ...prev, [msgId]: true }));
    setHighlightedCite({ msgId, idx });
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 px-3.5 py-2 rounded-full text-[12px] font-medium transition-opacity hover:opacity-90"
        style={{
          background: palette.surface,
          border: `1px solid ${palette.border}`,
          color: palette.text,
        }}
      >
        <MessageSquare size={14} style={{ color: palette.muted }} />
        <span>Ask India Job Visualizer Chatbot</span>
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[400px] h-[75vh] sm:h-[540px] z-50 flex flex-col rounded-md overflow-hidden"
      style={{
        background: palette.panelBg,
        border: `1px solid ${palette.border}`,
        color: palette.text,
      }}
    >
      {/* Header */}
      <div
        className="px-3.5 py-2.5 border-b flex items-center justify-between shrink-0"
        style={{ background: palette.surface, borderColor: palette.border }}
      >
        <div className="min-w-0">
          <div className="text-[13px] font-semibold leading-tight truncate">
            India Job Visualizer Chatbot
          </div>
          <div className="text-[10px] mt-0.5 truncate" style={{ color: palette.faint }}>
            {cacheClearedNote ? 'Cache cleared' : 'LangGraph · Verified RAG · Citations Only'}
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleClearCache}
            title="Clear Cache"
            className="flex items-center gap-1 px-1.5 py-1 text-[10px] rounded hover:opacity-80 transition-opacity"
            style={{ color: palette.muted, border: `1px solid ${palette.border}` }}
          >
            <Trash2 size={11} />
            <span>Clear Cache</span>
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            title="Close"
            className="p-1 rounded hover:opacity-80 transition-opacity"
            style={{ color: palette.muted }}
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
        {messages.length === 0 ? (
          <div className="space-y-3 pt-2">
            <p className="text-[12px] leading-relaxed" style={{ color: palette.muted }}>
              Ask about any of the 180+ tracked Indian occupations, 2027–28 AI exposure, median pay, or pivot skills.
            </p>
            <div className="space-y-1.5">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSend(chip)}
                  className="block w-full text-left text-[11px] px-2.5 py-2 rounded transition-opacity hover:opacity-85"
                  style={{
                    background: palette.surface,
                    border: `1px solid ${palette.border}`,
                    color: palette.text,
                  }}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            if (msg.role === 'user') {
              return (
                <div key={msg.id} className="flex justify-end">
                  <div
                    className="max-w-[85%] px-3 py-2 rounded text-[12px] leading-relaxed"
                    style={{ background: palette.userBubble, color: palette.text }}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            }

            const isOutOfScope = msg.guardrailPassed === false;
            const isVerified = msg.verificationPassed === true && !isOutOfScope;
            const hasCitations = (msg.citations?.length ?? 0) > 0;
            const isSourcesOpen = !!expandedSources[msg.id];

            return (
              <div
                key={msg.id}
                className="p-3 rounded space-y-2.5 text-[12px] leading-relaxed"
                style={{
                  background: palette.assistantBubble,
                  border: `1px solid ${palette.border}`,
                }}
              >
                {/* Status Badges */}
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium">
                  {isOutOfScope ? (
                    <span style={{ color: '#F87171' }}>⊘ Out of Scope</span>
                  ) : isVerified ? (
                    <span style={{ color: '#34D399' }}>✓ Grounded &amp; Verified</span>
                  ) : (
                    <span style={{ color: palette.faint }}>Dataset Scope Notice</span>
                  )}

                  {msg.cacheHit && (
                    <span style={{ color: '#FBBF24' }}>⚡ From Cache</span>
                  )}
                </div>

                {/* Answer Body */}
                <div className="space-y-1.5" style={{ color: palette.text }}>
                  {msg.text.split('\n').map((line, lineIdx) => {
                    if (!line.trim()) return <div key={lineIdx} className="h-1" />;
                    return (
                      <div key={lineIdx}>
                        {renderFormattedLine(
                          line,
                          (citeIdx) => handleCiteClick(msg.id, citeIdx),
                          palette.chipBg,
                          palette.border,
                          palette.text,
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Locate Role on Treemap */}
                {msg.matchedOccupationId && (
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectOccupation(msg.matchedOccupationId!)}
                      className="text-[11px] font-medium underline underline-offset-2 hover:opacity-80 transition-opacity"
                      style={{ color: palette.text }}
                    >
                      Locate Role on Treemap →
                    </button>
                  </div>
                )}

                {/* Collapsible Sources & Citations Footer */}
                {hasCitations && (
                  <div className="pt-2 border-t" style={{ borderColor: palette.border }}>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSources((prev) => ({ ...prev, [msg.id]: !isSourcesOpen }))
                      }
                      className="flex items-center gap-1 text-[10px] font-medium hover:opacity-80 transition-opacity"
                      style={{ color: palette.muted }}
                    >
                      {isSourcesOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                      <span>Sources &amp; Citations ({msg.citations!.length})</span>
                    </button>

                    {isSourcesOpen && (
                      <div className="mt-2 space-y-1.5">
                        {msg.citations!.map((cite) => {
                          const isHighlighted =
                            highlightedCite?.msgId === msg.id &&
                            highlightedCite?.idx === cite.index;
                          return (
                            <div
                              key={cite.id}
                              className="p-2 rounded text-[10px] leading-snug"
                              style={{
                                background: palette.panelBg,
                                border: `1px solid ${isHighlighted ? palette.muted : palette.border}`,
                                color: palette.muted,
                              }}
                            >
                              <div className="font-semibold" style={{ color: palette.text }}>
                                [{cite.index}] {cite.title}
                                {cite.ncoCode ? ` (NCO-${cite.ncoCode})` : ''}
                              </div>
                              <div className="mt-0.5" style={{ color: palette.faint }}>
                                {cite.sourceLabel}
                              </div>
                              <div className="mt-1">{cite.snippet}</div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}

        {loading && (
          <div className="text-[11px] px-2 py-1" style={{ color: palette.faint }}>
            Verifying against India 2027–28 dataset…
          </div>
        )}
        <div ref={listEndRef} />
      </div>

      {/* Input Bar + Guardrail Scope Note */}
      <div
        className="p-3 border-t shrink-0 space-y-1.5"
        style={{ background: palette.surface, borderColor: palette.border }}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-1.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about an Indian role, salary, or AI impact..."
            className="flex-1 text-[12px] px-2.5 py-1.5 rounded outline-none"
            style={{
              background: palette.inputBg,
              border: `1px solid ${palette.border}`,
              color: palette.text,
            }}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-1.5 rounded transition-opacity hover:opacity-80 disabled:opacity-40"
            style={{
              background: palette.chipBg,
              border: `1px solid ${palette.border}`,
              color: palette.text,
            }}
            title="Send"
          >
            <Send size={13} />
          </button>
        </form>
        <p className="text-[10px] leading-tight" style={{ color: palette.faint }}>
          Answers strictly from verified India 2027–28 project data. Unverified or off-topic queries are blocked.
        </p>
      </div>
    </div>
  );
}
