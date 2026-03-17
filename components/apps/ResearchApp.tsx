'use client';

import { Brain, Activity, Database, Target } from 'lucide-react';

export default function ResearchApp() {
  return (
    <div className="h-full overflow-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="font-display text-lg sm:text-xl" style={{ color: '#0FFFD4' }}>
          Can AI detect Parkinson&apos;s before doctors do?
        </h2>
        <p className="font-mono text-[10px] sm:text-xs" style={{ color: 'var(--os-muted)' }}>
          My master&apos;s thesis explores exactly this question.
        </p>
      </div>

      {/* Thesis title card */}
      <div
        className="glass rounded-xl p-4 sm:p-5 text-center"
        style={{ borderColor: 'rgba(15, 255, 212, 0.2)' }}
      >
        <p className="font-heading text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--os-text)' }}>
          &ldquo;Early Detection of Parkinson&apos;s Disease Using Bi-LSTM and GRU Hybrid Model across Multi-Modal Data&rdquo;
        </p>
        <p className="font-mono text-[10px] mt-2" style={{ color: 'var(--os-muted)' }}>
          Air University, Islamabad
        </p>
      </div>

      {/* Info cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
        {[
          {
            icon: Brain,
            title: 'Model Architecture',
            desc: 'Bi-LSTM and GRU hybrid',
            color: '#B16FFF',
          },
          {
            icon: Database,
            title: 'Data Type',
            desc: 'Multi-modal signals',
            color: '#0FFFD4',
          },
          {
            icon: Target,
            title: 'Goal',
            desc: 'Early detection before clinical symptoms',
            color: '#FFB347',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="glass-subtle rounded-lg p-3 sm:p-4 text-center space-y-2"
          >
            <card.icon
              size={20}
              strokeWidth={1.5}
              className="mx-auto sm:w-6 sm:h-6"
              style={{ color: card.color }}
            />
            <div className="font-heading text-xs" style={{ color: 'var(--os-text)' }}>
              {card.title}
            </div>
            <div className="font-mono text-[10px]" style={{ color: 'var(--os-muted)' }}>
              {card.desc}
            </div>
          </div>
        ))}
      </div>

      {/* Brainwave SVG */}
      <div className="flex justify-center py-2 sm:py-4">
        <svg width="100%" height="60" viewBox="0 0 500 60" fill="none">
          <path
            d="M0 30 Q25 10 50 30 Q75 50 100 30 Q125 10 150 30 Q175 50 200 30 Q225 10 250 30 Q275 50 300 30 Q325 10 350 30 Q375 50 400 30 Q425 10 450 30 Q475 50 500 30"
            stroke="#0FFFD4"
            strokeWidth="2"
            fill="none"
            opacity="0.4"
            className="brainwave-animate"
          />
          <path
            d="M0 30 Q25 5 50 30 Q75 55 100 30 Q125 5 150 30 Q175 55 200 30 Q225 5 250 30 Q275 55 300 30 Q325 5 350 30 Q375 55 400 30 Q425 5 450 30 Q475 55 500 30"
            stroke="#B16FFF"
            strokeWidth="1.5"
            fill="none"
            opacity="0.25"
            className="brainwave-animate"
            style={{ animationDelay: '-2s' }}
          />
        </svg>
      </div>

      {/* Note */}
      <div className="flex items-center justify-center gap-2">
        <Activity size={14} strokeWidth={1.5} style={{ color: 'var(--os-muted)' }} />
        <p className="font-mono text-[10px]" style={{ color: 'var(--os-muted)' }}>
          This research is ongoing. Expected completion 2025.
        </p>
      </div>
    </div>
  );
}
