'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, GraduationCap } from 'lucide-react';
import { experiences, education } from '@/lib/alishba-data';

export default function ExperienceApp() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="h-full overflow-auto p-3 sm:p-5 space-y-5 sm:space-y-6">
      {/* Work */}
      <div>
        <h3 className="font-mono text-[10px] uppercase tracking-wider mb-3 sm:mb-4" style={{ color: 'var(--os-muted)' }}>
          Work Experience
        </h3>
        <div className="relative pl-5 sm:pl-6">
          <div
            className="absolute left-[7px] top-2 bottom-2 w-px"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              className="relative mb-4 sm:mb-5"
            >
              <div
                className="absolute -left-5 sm:-left-6 top-1.5 w-3 sm:w-3.5 h-3 sm:h-3.5 rounded-full border-2"
                style={{
                  background: exp.isCurrent ? '#0FFFD4' : 'var(--os-surface)',
                  borderColor: exp.isCurrent ? '#0FFFD4' : 'rgba(255,255,255,0.2)',
                }}
              >
                {exp.isCurrent && (
                  <div className="absolute inset-0 rounded-full pulse-teal" />
                )}
              </div>

              <button
                onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
                className="w-full text-left p-2 sm:p-3 rounded-lg transition-colors"
                style={{
                  background: expandedId === exp.id ? 'rgba(255,255,255,0.04)' : 'transparent',
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-heading text-xs sm:text-sm flex items-center gap-2 flex-wrap" style={{ color: 'var(--os-text)' }}>
                      {exp.role}
                      {exp.isCurrent && (
                        <span
                          className="px-1.5 py-0.5 rounded text-[9px] font-mono"
                          style={{ background: 'rgba(15,255,212,0.15)', color: '#0FFFD4' }}
                        >
                          CURRENT
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-[10px] sm:text-xs mt-0.5" style={{ color: 'var(--os-muted)' }}>
                      {exp.company}, {exp.location}
                    </div>
                    <div className="font-mono text-[9px] sm:text-[10px] mt-0.5" style={{ color: 'var(--os-muted)' }}>
                      {exp.period}
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedId === exp.id ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={14} strokeWidth={1.5} style={{ color: 'var(--os-muted)' }} />
                  </motion.div>
                </div>
              </button>

              <AnimatePresence>
                {expandedId === exp.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <ul className="pl-3 sm:pl-4 pr-2 sm:pr-3 pb-2 space-y-1.5">
                      {exp.responsibilities.map((r, ri) => (
                        <li key={ri} className="text-[11px] sm:text-xs flex items-start gap-2" style={{ color: 'var(--os-text)' }}>
                          <span style={{ color: '#0FFFD4' }} className="mt-0.5 shrink-0">-</span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div>
        <h3 className="font-mono text-[10px] uppercase tracking-wider mb-3" style={{ color: 'var(--os-muted)' }}>
          Education
        </h3>
        <div className="space-y-2 sm:space-y-3">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              <GraduationCap size={16} strokeWidth={1.5} style={{ color: '#B16FFF' }} className="mt-0.5 shrink-0" />
              <div>
                <div className="font-heading text-xs sm:text-sm" style={{ color: 'var(--os-text)' }}>
                  {edu.degree}
                </div>
                <div className="font-mono text-[10px] sm:text-xs" style={{ color: 'var(--os-muted)' }}>
                  {edu.institution}, {edu.period}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
