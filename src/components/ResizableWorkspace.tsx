import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';

interface Props {
  left: React.ReactNode;
  right: React.ReactNode;
}

const STORAGE_KEY = 'workspace-split';

export default function ResizableWorkspace({ left, right }: Props) {
  const [splitRatio, setSplitRatio] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? Math.max(0.25, Math.min(0.75, parseFloat(saved))) : 0.6;
    } catch {
      return 0.6;
    }
  });
  const [expandedPanel, setExpandedPanel] = useState<'left' | 'right' | null>(null);
  const [handleActive, setHandleActive] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const splitRatioRef = useRef(splitRatio);
  useLayoutEffect(() => { splitRatioRef.current = splitRatio; }, [splitRatio]);

  const setSplit = useCallback((ratio: number) => {
    setSplitRatio(ratio);
    setExpandedPanel(null);
    try { localStorage.setItem(STORAGE_KEY, ratio.toString()); } catch { /* storage unavailable */ }
  }, []);

  const toggleExpand = useCallback((panel: 'left' | 'right') => {
    setExpandedPanel(prev => (prev === panel ? null : panel));
  }, []);

  // Drag handlers
  const startDrag = useCallback(() => {
    draggingRef.current = true;
    setHandleActive(true);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!draggingRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const ratio = (e.clientX - rect.left) / rect.width;
      const clamped = Math.max(0.25, Math.min(0.75, ratio));
      setSplitRatio(clamped);
    };

    const handleMouseUp = () => {
      if (draggingRef.current) {
        draggingRef.current = false;
        setHandleActive(false);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        try { localStorage.setItem(STORAGE_KEY, splitRatioRef.current.toString()); } catch { /* storage unavailable */ }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const leftPct = expandedPanel === 'left' ? 100 : expandedPanel === 'right' ? 0 : splitRatio * 100;
  const rightPct = expandedPanel === 'right' ? 100 : expandedPanel === 'left' ? 0 : (1 - splitRatio) * 100;

  const pillBtn = (label: string, ratio: number) => (
    <button
      onClick={() => setSplit(ratio)}
      className={`px-1.5 py-0.5 rounded text-[8px] font-mono transition-colors ${
        Math.abs(splitRatio - ratio) < 0.01 && expandedPanel === null
          ? 'bg-[#1E2738] text-[#F1F5F9]'
          : 'text-[#475569] hover:text-[#94A3B8]'
      }`}
    >
      {label}
    </button>
  );

  const expandBtn = (panel: 'left' | 'right') => (
    <button
      onClick={() => toggleExpand(panel)}
      className="px-1.5 py-0.5 rounded text-[8px] text-[#475569] hover:text-[#94A3B8] transition-colors whitespace-nowrap"
    >
      {expandedPanel === panel ? '⤡ Restore' : '⤢ Expand'}
    </button>
  );

  return (
    <div ref={containerRef} className="flex-1 flex overflow-hidden relative">
      {/* Left panel */}
      <div style={{ width: `${leftPct}%` }} className="flex flex-col overflow-hidden min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between px-3 py-1 border-b border-[#1E2738] bg-[#0B0E14] shrink-0">
          <span className="text-[9px] uppercase tracking-wider text-[#475569]">Treemap Canvas</span>
          <div className="flex items-center gap-1">
            {pillBtn('60/40', 0.6)}
            {pillBtn('75/25', 0.75)}
            {pillBtn('40/60', 0.4)}
            {expandBtn('left')}
          </div>
        </div>
        {/* Content */}
        <div className="flex-1 overflow-hidden">{left}</div>
      </div>

      {/* Drag handle */}
      {expandedPanel === null && (
        <div
          onMouseDown={startDrag}
          onMouseEnter={() => setHandleActive(true)}
          onMouseLeave={() => { if (!draggingRef.current) setHandleActive(false); }}
          className={`w-1.5 shrink-0 cursor-col-resize transition-colors ${
            handleActive ? 'bg-[#38BDF8]' : 'bg-[#1E2738]'
          }`}
        />
      )}

      {/* Right panel */}
      <div style={{ width: `${rightPct}%` }} className="flex flex-col overflow-hidden min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between px-3 py-1 border-b border-[#1E2738] bg-[#0B0E14] shrink-0">
          <span className="text-[9px] uppercase tracking-wider text-[#475569]">Executive Brief</span>
          {expandBtn('right')}
        </div>
        {/* Content */}
        <div className="flex-1 overflow-hidden">{right}</div>
      </div>
    </div>
  );
}
