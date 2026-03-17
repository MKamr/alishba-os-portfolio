'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { bootLines } from '@/lib/alishba-data';

interface BootSequenceProps {
  onComplete: () => void;
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (visibleLines < bootLines.length) {
      const timer = setTimeout(() => {
        setVisibleLines((prev) => prev + 1);
      }, 350);
      return () => clearTimeout(timer);
    } else {
      const fadeTimer = setTimeout(() => {
        setIsDone(true);
      }, 600);
      return () => clearTimeout(fadeTimer);
    }
  }, [visibleLines]);

  useEffect(() => {
    if (isDone) {
      const completeTimer = setTimeout(onComplete, 500);
      return () => clearTimeout(completeTimer);
    }
  }, [isDone, onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ background: '#000' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-full max-w-lg px-8">
            {bootLines.slice(0, visibleLines).map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="font-mono text-sm mb-2"
                style={{
                  color:
                    i === bootLines.length - 1
                      ? '#0FFFD4'
                      : '#0FFFD4aa',
                }}
              >
                <span style={{ color: '#0FFFD470' }}>{'> '}</span>
                {line}
              </motion.div>
            ))}
            {visibleLines < bootLines.length && (
              <span
                className="font-mono text-sm cursor-blink inline-block"
                style={{ color: '#0FFFD4', width: 8, height: 16, background: '#0FFFD4' }}
              >
                &nbsp;
              </span>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
