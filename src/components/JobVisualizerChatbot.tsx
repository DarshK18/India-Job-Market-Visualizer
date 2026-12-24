import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Trash2, X, Send, ChevronDown, ChevronRight, History, Square } from 'lucide-react';
import type { Citation } from '../chatbot/graph';
import { streamChatbotQuery } from '../chatbot/stream';
import { chatbotCache } from '../chatbot/cache';
import { getAgricultureGroup } from '../data/agricultureProfiles';
import { CropDetailContent } from './AgricultureExplorer';

interface JobVisualizerChatbotProps {
  onSelectOccupation: (id: string, cropId?: string) => void;
  dark?: boolean;
  onNotify?: (message: string) => void;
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
  cropDetails?: { parentId: string; cropId: string }[];
  status?: 'streaming' | 'complete' | 'stopped';
}

const QUICK_CHIPS = [
  'I am a farmer — how much will AI affect me?',
  'What happens to Junior Software Coders in 2027–28?',
  'How does AI impact Bollywood / Marathiwood actors & singers?',
  'Is L1 BPO support safe or disrupted by AI?',
];

const HISTORY_KEY = 'india-jobs-chat-history-v1';
function nextMessageId(prefix: string) {
  return `${prefix}-${globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2)}`;
}
function loadHistory(): ChatMessage[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]');
    return Array.isArray(value) ? value.filter((m): m is ChatMessage =>
      m && typeof m.id === 'string' && typeof m.text === 'string' &&
      (m.role === 'user' || m.role === 'assistant')).slice(-100) : [];
  } catch { return []; }
}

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
  onNotify,
}: JobVisualizerChatbotProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(loadHistory);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const requestVersion = useRef(0);
  const controllerRef = useRef<AbortController | null>(null);
  const messagesAreaRef = useRef<HTMLDivElement | null>(null);
  const pinnedToBottom = useRef(true);
  const lastSavedHistory = useRef('');
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({});
  const [expandedCrops, setExpandedCrops] = useState<Record<string, boolean>>({});
  const [highlightedCite, setHighlightedCite] = useState<{ msgId: string; idx: number } | null>(null);

  useEffect(() => {
    try {
      const serialized = JSON.stringify(messages.filter(m => m.status !== 'streaming').slice(-100));
      if (serialized !== lastSavedHistory.current) {
        localStorage.setItem(HISTORY_KEY, serialized);
        lastSavedHistory.current = serialized;
      }
    } catch { /* storage unavailable */ }
  }, [messages]);

  useEffect(() => {
    if (open && pinnedToBottom.current && messagesAreaRef.current) {
      messagesAreaRef.current.scrollTop = messagesAreaRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  useEffect(() => () => { controllerRef.current?.abort(); }, []);

  const palette = dark
    ? {
        surface: '#142a42',
        panelBg: '#0c192b',
        border: '#2b4a64',
        text: '#eaf4ff',
        muted: '#afc8df',
        faint: '#91adc5',
        inputBg: '#10253b',
        userBubble: '#194d86',
        assistantBubble: '#14352f',
        chipBg: '#1b3852',
      }
    : {
        surface: '#e2f2ff',
        panelBg: '#f2f8ff',
        border: '#b9d4e5',
        text: '#16334b',
        muted: '#365b74',
        faint: '#47667c',
        inputBg: '#ffffff',
        userBubble: '#d4e8ff',
        assistantBubble: '#e9f8ef',
        chipBg: '#d8ebfb',
      };

  const stopStream = () => {
    requestVersion.current++;
    controllerRef.current?.abort();
    controllerRef.current = null;
    setLoading(false);
    setMessages(prev => prev.map(m => m.status === 'streaming'
      ? { ...m, status: 'stopped', text: m.text || 'Response stopped.' } : m));
  };

  const handleSend = async (queryText?: string) => {
    const q = (queryText ?? input).trim();
    if (!q || controllerRef.current) return;

    const answerId = nextMessageId('a');
    const userMsg: ChatMessage = {
      id: nextMessageId('u'),
      role: 'user',
      text: q,
    };

    setMessages(prev => [...prev, userMsg, { id: answerId, role: 'assistant', text: '', status: 'streaming' }]);
    setInput('');
    setLoading(true);
    pinnedToBottom.current = true;
    const version = ++requestVersion.current;
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      for await (const event of streamChatbotQuery(q, controller.signal)) {
        if (version !== requestVersion.current) return;
        setMessages(prev => prev.map(m => {
          if (m.id !== answerId) return m;
          if (event.type === 'start') return { ...m, ...event.metadata };
          if (event.type === 'delta') return { ...m, text: m.text + event.text };
          return { ...m, status: 'complete' };
        }));
      }
    } catch {
      if (version !== requestVersion.current) return;
      setMessages(prev => prev.map(m => m.id === answerId ? {
          ...m,
          text: 'Unable to process query right now. Please try again with an Indian occupation name.',
          guardrailPassed: true,
          verificationPassed: false,
          status: 'complete',
        } : m));
    } finally {
      if (version === requestVersion.current) {
        controllerRef.current = null;
        setLoading(false);
      }
    }
  };

  const handleClearHistory = () => {
    stopStream();
    setMessages([]);
    setExpandedSources({});
    setExpandedCrops({});
    setHighlightedCite(null);
    setConfirmDelete(false);
    setHistoryOpen(false);
    chatbotCache.clear();
    onNotify?.('Chat history and answer cache deleted');
  };

  const deleteMessage = (id: string) => {
    if (controllerRef.current) stopStream();
    setMessages(prev => prev.filter(message => message.id !== id));
    onNotify?.('Message deleted');
  };

  const handleCiteClick = (msgId: string, idx: number) => {
    setExpandedSources((prev) => ({ ...prev, [msgId]: true }));
    setHighlightedCite({ msgId, idx });
  };

  if (!open) {
    return (
      <button
        type="button"
        data-guide="chat"
        onClick={() => setOpen(true)}
        className="chat-launcher fixed bottom-4 right-4 z-40 flex items-center gap-2 px-3.5 py-2 rounded-full text-[12px] font-medium transition-opacity hover:opacity-90"
      >
        <MessageSquare size={16} />
        <span>Ask India Job Visualizer Chatbot</span>
      </button>
    );
  }

  return (
    <div
      data-guide="chat"
      className="chat-shell fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[420px] h-[75vh] sm:h-[580px] z-50 flex flex-col rounded-2xl overflow-hidden"
      style={{
        background: palette.panelBg,
        border: `1px solid ${palette.border}`,
        color: palette.text,
      }}
    >
      {/* Header */}
      <div
        className="chat-header px-3.5 py-3 border-b flex items-center justify-between shrink-0"
        style={{ background: palette.surface, borderColor: palette.border }}
      >
        <div className="min-w-0">
          <div className="text-[13px] font-semibold leading-tight truncate">
            India Job Visualizer Chatbot
          </div>
          <div className="text-[10px] mt-0.5 truncate" style={{ color: palette.faint }}>
            Grounded in project data · Live responses
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => { setHistoryOpen(!historyOpen); setConfirmDelete(false); }}
            title="Chat history"
            aria-expanded={historyOpen}
            className="flex items-center gap-1 px-1.5 py-1 text-[10px] rounded hover:opacity-80 transition-opacity"
            style={{ color: palette.muted, border: `1px solid ${palette.border}` }}
          >
            <History size={12} />
            <span>History</span>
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

      {historyOpen && <div className="chat-history" style={{ background: palette.surface, borderColor: palette.border }}>
        <div className="flex items-center justify-between gap-2">
          <strong>Chat history · {messages.length} messages</strong>
          {messages.length > 0 && !confirmDelete && <button onClick={() => setConfirmDelete(true)}><Trash2 size={13} /> Delete all</button>}
        </div>
        {confirmDelete && <div className="flex items-center gap-2 mt-2">
          <span>Delete all messages?</span><button onClick={handleClearHistory}>Confirm</button>
          <button onClick={() => setConfirmDelete(false)}>Cancel</button>
        </div>}
        <div className="history-list">
          {messages.map(m => <div key={m.id} className="history-row">
            <span>{m.role}: {m.text}</span>
            <button aria-label="Delete message" onClick={() => deleteMessage(m.id)}><Trash2 size={13} /></button>
          </div>)}
          {!messages.length && <p>No saved messages.</p>}
        </div>
      </div>}

      {/* Messages Area */}
      <div ref={messagesAreaRef} className="chat-messages flex-1 overflow-y-auto p-3.5 space-y-3"
        onScroll={e => {
          const el = e.currentTarget;
          pinnedToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
        }}>
        {messages.length === 0 ? (
          <div className="space-y-3 pt-2">
            <p className="text-[12px] leading-relaxed" style={{ color: palette.muted }}>
              Ask about the 180 tracked Indian occupations, 2027–28 AI exposure, median pay, or pivot skills.
            </p>
            <div className="space-y-1.5">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSend(chip)}
                  className="chat-chip block w-full text-left text-[11px] px-2.5 py-2 rounded-lg transition-opacity hover:opacity-85"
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
                    className="chat-user-bubble max-w-[85%] px-3 py-2 rounded-xl text-[12px] leading-relaxed"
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
                className="chat-answer p-3 rounded-xl space-y-2.5 text-[12px] leading-relaxed"
                style={{
                  background: palette.assistantBubble,
                  border: `1px solid ${palette.border}`,
                }}
              >
                {/* Status Badges */}
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium">
                  {msg.status === 'streaming' ? (
                    <span className="stream-status" role="status"><i /> Writing response</span>
                  ) : msg.status === 'stopped' ? (
                    <span className="stream-stopped">Response stopped</span>
                  ) : isOutOfScope ? (
                    <span style={{ color: '#F87171' }}>⊘ Out of Scope</span>
                  ) : isVerified ? (
                    <span style={{ color: '#34D399' }}>✓ Grounded &amp; Verified</span>
                  ) : (
                    <span style={{ color: palette.faint }}>Dataset scope notice</span>
                  )}

                  {msg.cacheHit && (
                    <span style={{ color: '#FBBF24' }}>⚡ From Cache</span>
                  )}
                </div>

                {/* Answer Body */}
                <div className={`space-y-1.5 ${msg.status === 'streaming' ? 'stream-text' : ''}`} style={{ color: palette.text }}>
                  {msg.text.split('\n').map((line, lineIdx) => {
                    if (!line.trim()) return <div key={lineIdx} className="h-1" />;
                    return (
                      <div key={lineIdx}>
                        {renderFormattedLine(
                          msg.status === 'streaming' && (line.match(/\*\*/g)?.length ?? 0) % 2
                            ? line.replace(/\*\*([^*]*)$/, '$1') : line,
                          (citeIdx) => handleCiteClick(msg.id, citeIdx),
                          palette.chipBg,
                          palette.border,
                          dark ? '#f3ce67' : '#795400',
                        )}
                      </div>
                    );
                  })}
                  {msg.status === 'streaming' && <span className="stream-caret" aria-hidden="true" />}
                </div>

                {msg.status !== 'streaming' && !!msg.cropDetails?.length && <div className="chat-crop-details">
                  <button className="crop-expand" aria-expanded={!!expandedCrops[msg.id]}
                    onClick={() => setExpandedCrops(prev => ({ ...prev, [msg.id]: !prev[msg.id] }))}>
                    {expandedCrops[msg.id] ? 'Hide in-depth details' : 'Want an in-depth breakdown?'}
                    {expandedCrops[msg.id] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </button>
                  {expandedCrops[msg.id] && msg.cropDetails.map(({ parentId, cropId }) => {
                    const profile = getAgricultureGroup(parentId)?.crops.find(c => c.id === cropId);
                    return profile && <div key={parentId + cropId} className="chat-crop-profile">
                      <strong>{profile.name}</strong><CropDetailContent profile={profile} />
                    </div>;
                  })}
                </div>}

                {/* Locate Role on Treemap */}
                {msg.status !== 'streaming' && msg.matchedOccupationId && (
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectOccupation(msg.matchedOccupationId!, msg.cropDetails?.[0]?.cropId)}
                      className="text-[11px] font-medium underline underline-offset-2 hover:opacity-80 transition-opacity"
                      style={{ color: palette.text }}
                    >
                      {msg.cropDetails?.length ? 'Open crop explorer →' : 'Locate Role on Treemap →'}
                    </button>
                  </div>
                )}

                {/* Collapsible Sources & Citations Footer */}
                {msg.status !== 'streaming' && hasCitations && (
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

      </div>

      {/* Input Bar + Guardrail Scope Note */}
      <div
        className="chat-compose p-3 border-t shrink-0 space-y-1.5"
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
          {loading ? <button type="button" className="chat-stop p-2 rounded-lg" onClick={stopStream} aria-label="Stop response">
            <Square size={13} />
          </button> : <button
            type="submit"
            disabled={loading || !input.trim()}
            className="chat-send p-2 rounded-lg transition-opacity hover:opacity-80 disabled:opacity-40"
            title="Send"
            aria-label="Send message"
          >
            <Send size={13} />
          </button>}
        </form>
        <p className="text-[10px] leading-tight" style={{ color: palette.faint }}>
          Answers use project records and estimates. Check cited sources before relying on forecasts.
        </p>
      </div>
    </div>
  );
}
