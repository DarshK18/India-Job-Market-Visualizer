import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

type Toast = { id: number; message: string };
export function useToastStack() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counter = useRef(0);
  const timers = useRef(new Map<number, number>());
  const dismiss = (id: number) => {
    window.clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setToasts(items => items.filter(item => item.id !== id));
  };
  const notify = (message: string) => {
    const id = ++counter.current;
    setToasts(items => [...items.slice(-3), { id, message }]);
    timers.current.set(id, window.setTimeout(() => dismiss(id), 3500));
  };
  useEffect(() => {
    const pending = timers.current;
    return () => { pending.forEach(timer => window.clearTimeout(timer)); pending.clear(); };
  }, []);
  const stack = <div className="toast-stack" aria-live="polite" aria-atomic="false">
    <AnimatePresence>{toasts.map(item => <motion.div key={item.id} className="toast-item" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 20 }}>
      <Check size={16} /><span>{item.message}</span><button aria-label="Dismiss notification" onClick={() => dismiss(item.id)}><X size={14} /></button>
    </motion.div>)}</AnimatePresence>
  </div>;
  return { notify, stack };
}
