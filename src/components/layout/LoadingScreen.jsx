import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BOOT_LINES = [
  '> Initializing research core...',
  '> Loading AI systems... ████████ 100%',
  '> Mounting knowledge base...',
  '> Calibrating holographic interface...',
  '> Connecting to The Lab...',
  '> Welcome, Explorer.',
];

export default function LoadingScreen({ onComplete }) {
  const [lines, setLines] = useState([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    let timeoutId;
    let isCancelled = false;

    const addLine = () => {
      if (isCancelled) return;
      if (i < BOOT_LINES.length) {
        setLines(l => {
          // Prevent duplicates if StrictMode causes double invocation
          if (l.length > 0 && l[l.length - 1] === BOOT_LINES[i]) return l;
          return [...l, BOOT_LINES[i]];
        });
        setProgress(Math.round(((i + 1) / BOOT_LINES.length) * 100));
        i++;
        timeoutId = setTimeout(addLine, 380);
      } else {
        timeoutId = setTimeout(() => { 
          if (!isCancelled) {
            setDone(true); 
            setTimeout(() => { if (!isCancelled) onComplete(); }, 600); 
          }
        }, 400);
      }
    };
    timeoutId = setTimeout(addLine, 200);

    return () => {
      isCancelled = true;
      clearTimeout(timeoutId);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[1000] bg-deep-black grid-bg flex items-center justify-center"
        >
          {/* Glow orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(110,68,255,0.15) 0%, transparent 70%)' }} />

          <div className="relative z-10 w-full max-w-lg px-8">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-10"
            >
              <div className="font-mono text-xs text-electric-cyan/60 tracking-[0.4em] uppercase mb-2">
                System Boot — v2.0.26
              </div>
              <div className="font-display text-3xl font-bold gradient-text">The Lab</div>
              <div className="font-mono text-xs text-white/30 mt-1">Tamanna Shah Research Portfolio</div>
            </motion.div>

            {/* Terminal */}
            <div className="glass rounded-2xl p-6 font-mono text-sm space-y-2 min-h-[200px]">
              {lines.map((line, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className={idx === lines.length - 1 ? 'text-electric-cyan' : 'text-white/60'}
                >
                  {line}
                </motion.div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="mt-6">
              <div className="flex justify-between font-mono text-xs text-white/40 mb-2">
                <span>Loading...</span><span>{progress}%</span>
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #6E44FF, #00E5FF)' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
