'use client';

import { Trophy, BadgeCheck } from 'lucide-react';
import { awards } from '@/lib/alishba-data';

export default function AwardsApp() {
  const mainAwards = awards.filter((a) => a.type === 'award');
  const score = awards.find((a) => a.type === 'score');
  const certifications = awards.filter((a) => a.type === 'certification');

  return (
    <div className="h-full overflow-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Main Awards */}
      <div>
        <h3 className="font-mono text-[10px] uppercase tracking-wider mb-3" style={{ color: 'var(--os-muted)' }}>
          Awards
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
          {mainAwards.map((award) => (
            <div key={award.id} className="glass rounded-xl p-3 sm:p-4 space-y-2 sm:space-y-3">
              <Trophy size={20} strokeWidth={1.5} style={{ color: '#FFB347' }} />
              <div className="font-heading text-xs sm:text-sm" style={{ color: 'var(--os-text)' }}>
                {award.title}
              </div>
              <div className="text-[11px] sm:text-xs" style={{ color: 'var(--os-muted)' }}>
                {award.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* IELTS Score */}
      {score && (
        <div
          className="glass rounded-xl p-3 sm:p-4 flex items-center gap-3 sm:gap-4"
          style={{ borderColor: 'rgba(254, 188, 46, 0.3)' }}
        >
          <div
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center font-display text-lg sm:text-xl shrink-0"
            style={{
              background: 'rgba(254, 188, 46, 0.1)',
              color: '#FEBC2E',
              border: '0.5px solid rgba(254, 188, 46, 0.3)',
            }}
          >
            8.0
          </div>
          <div>
            <div className="font-heading text-xs sm:text-sm" style={{ color: 'var(--os-text)' }}>
              {score.title}
            </div>
            <div className="font-mono text-[10px] sm:text-xs" style={{ color: 'var(--os-muted)' }}>
              {score.description}
            </div>
          </div>
        </div>
      )}

      {/* Certifications */}
      <div>
        <h3 className="font-mono text-[10px] uppercase tracking-wider mb-3" style={{ color: 'var(--os-muted)' }}>
          Certifications
        </h3>
        <div className="flex flex-wrap gap-2">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="glass-subtle flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg"
            >
              <BadgeCheck size={14} strokeWidth={1.5} style={{ color: '#0FFFD4' }} className="shrink-0" />
              <div>
                <div className="text-[11px] sm:text-xs font-heading" style={{ color: 'var(--os-text)' }}>
                  {cert.title}
                </div>
                <div className="font-mono text-[9px] sm:text-[10px]" style={{ color: 'var(--os-muted)' }}>
                  {cert.issuer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
