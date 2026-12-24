import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ActiveLayer } from '../types';

export function Odometer({ value }: { value: string }) {
  const reduced = useReducedMotion();
  return <span className="odometer" aria-label={value}>
    {Array.from(value).map((char, i) => /\d/.test(char) ? (
      <span className="digit-window" key={i} aria-hidden="true">
        <motion.span className="digit-reel" initial={false} animate={{ y: `${-Number(char) * 10}%` }} transition={{ duration: reduced ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}>
          {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
        </motion.span>
      </span>
    ) : <span key={i} aria-hidden="true">{char}</span>)}
  </span>;
}

export function TextDecoder({ text }: { text: string }) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(text);
  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const timer = window.setInterval(() => {
      frame++;
      setDisplay(Array.from(text).map((c, i) => c === ' ' || i < frame * 2 ? c : alphabet[(i * 7 + frame * 11) % alphabet.length]).join(''));
      if (frame * 2 >= text.length) window.clearInterval(timer);
    }, 35);
    return () => window.clearInterval(timer);
  }, [text, reduced]);
  return <span aria-label={text}><span aria-hidden="true">{reduced ? text : display}</span></span>;
}

const STORIES: { title: string; description: string; layer: ActiveLayer; color: string; number: string }[] = [
  { title: 'AI exposure', description: 'Explore how digital tools may reshape tasks across occupations.', layer: 'exposure', color: '#4c91ff', number: '01' },
  { title: 'Hiring outlook', description: 'Compare projected hiring changes across the workforce.', layer: 'outlook', color: '#32c99a', number: '02' },
  { title: 'Median pay', description: 'Inspect annual pay estimates across tracked roles.', layer: 'pay', color: '#f2c653', number: '03' },
];

export function InsightCarousel({ activeLayer, onLayer }: { activeLayer: ActiveLayer; onLayer: (layer: ActiveLayer) => void }) {
  const [index, setIndex] = useState(0);
  const story = STORIES[index];
  const move = (direction: number) => setIndex(i => (i + direction + STORIES.length) % STORIES.length);
  return <section className="insight-carousel" aria-label="Explore market insights">
    <div className="card-depth" aria-hidden="true"><i /><i /></div>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={story.title} className="insight-content" style={{ '--story-color': story.color } as React.CSSProperties}
        initial={{ opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
        <div className="insight-eyebrow">MARKET INSIGHT / {story.number}</div>
        <strong>{story.title}</strong><p>{story.description}</p>
        <button className="insight-link" onClick={() => onLayer(story.layer)}>{activeLayer === story.layer ? 'Viewing layer' : 'Explore layer'} â†—</button>
      </motion.div>
    </AnimatePresence>
    <div className="carousel-controls">
      <button aria-label="Previous insight" onClick={() => move(-1)}><ChevronLeft size={15} /></button>
      <span>{index + 1} / {STORIES.length}</span>
      <button aria-label="Next insight" onClick={() => move(1)}><ChevronRight size={15} /></button>
    </div>
  </section>;
}
