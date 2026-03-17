'use client';

import { useState, useEffect } from 'react';
import { Mail, Linkedin, Terminal } from 'lucide-react';

export default function ContactApp() {
  const [time, setTime] = useState('');

  useEffect(() => {
    function updateClock() {
      const pkt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Karachi',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(new Date());
      setTime(pkt);
    }
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center p-4 sm:p-8 text-center space-y-4 sm:space-y-6">
      <div className="space-y-2">
        <h2 className="font-display text-lg sm:text-xl" style={{ color: '#0FFFD4' }}>
          Let us build something that thinks.
        </h2>
        <p className="text-xs sm:text-sm max-w-sm" style={{ color: 'var(--os-muted)' }}>
          I am open to full-time roles, contracts, and research collaborations. I work remotely and move fast.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
        <a
          href="mailto:alishba.z.abbasi@gmail.com"
          className="glass flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-heading text-sm transition-all hover:scale-105"
          style={{ color: '#0FFFD4' }}
        >
          <Mail size={16} strokeWidth={1.5} />
          Email Me
        </a>
        <a
          href="https://linkedin.com/in/alishba-zafar-abbasi"
          target="_blank"
          rel="noopener noreferrer"
          className="glass flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-heading text-sm transition-all hover:scale-105"
          style={{ color: '#B16FFF' }}
        >
          <Linkedin size={16} strokeWidth={1.5} />
          LinkedIn
        </a>
      </div>

      {/* Status terminal box */}
      <div
        className="font-mono text-xs px-4 py-2 rounded-lg"
        style={{
          background: 'rgba(15, 255, 212, 0.06)',
          border: '0.5px solid rgba(15, 255, 212, 0.2)',
          color: '#0FFFD4',
        }}
      >
        $ status: open to work
        <span className="cursor-blink inline-block ml-1" style={{ width: 6, height: 12, background: '#0FFFD4' }}>
          &nbsp;
        </span>
      </div>

      {/* Clock */}
      <div className="font-mono text-[10px]" style={{ color: 'var(--os-muted)' }}>
        PKT {time}
      </div>

      {/* AI Twin hint */}
      <div className="flex items-center gap-2" style={{ color: 'var(--os-muted)' }}>
        <Terminal size={14} strokeWidth={1.5} />
        <span className="font-mono text-xs">Or just ask my AI twin</span>
      </div>
    </div>
  );
}
