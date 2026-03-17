'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { aboutParagraphs, stats } from '@/lib/alishba-data';

function AnimatedStat({ value, label, delay }: { value: string; label: string; delay: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className="text-center transition-all duration-500"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
      }}
    >
      <div className="font-display text-xl sm:text-2xl" style={{ color: '#0FFFD4' }}>
        {value}
      </div>
      <div className="font-mono text-[10px] mt-1" style={{ color: 'var(--os-muted)' }}>
        {label}
      </div>
    </div>
  );
}

export default function AboutApp() {
  return (
    <div className="h-full overflow-auto p-4 sm:p-6">
      <div className="flex gap-4 sm:gap-6 flex-col sm:flex-row">
        {/* Avatar */}
        <div className="shrink-0 flex justify-center">
          <div
            className="w-28 h-28 sm:w-40 sm:h-40 rounded-full overflow-hidden glow-ring"
            style={{ border: '2px solid rgba(15, 255, 212, 0.4)' }}
          >
            <Image
              src="/assets/alishba-avatar.png"
              alt="Alishba Zafar Abbasi"
              width={160}
              height={160}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Story */}
        <div className="flex-1 space-y-3 sm:space-y-4">
          <h2 className="font-display text-lg sm:text-xl" style={{ color: '#0FFFD4' }}>
            About Me
          </h2>
          {aboutParagraphs.map((para, i) => (
            <p
              key={i}
              className="text-xs sm:text-sm leading-relaxed"
              style={{ color: 'var(--os-text)' }}
            >
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/5">
        {stats.map((stat, i) => (
          <AnimatedStat
            key={stat.label}
            value={stat.value}
            label={stat.label}
            delay={i * 200}
          />
        ))}
      </div>
    </div>
  );
}
