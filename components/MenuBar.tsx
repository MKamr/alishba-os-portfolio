'use client';

import { useState, useEffect } from 'react';
import { Wifi, BatteryFull, CircuitBoard } from 'lucide-react';

interface MenuBarProps {
  isMobile: boolean;
}

export default function MenuBar({ isMobile }: MenuBarProps) {
  const [time, setTime] = useState('');

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      const pkt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Karachi',
        hour: '2-digit',
        minute: '2-digit',
        ...(isMobile ? {} : { weekday: 'short', day: 'numeric', month: 'short' }),
        hour12: true,
      }).format(now);
      setTime(pkt);
    }
    updateClock();
    const interval = setInterval(updateClock, 10000);
    return () => clearInterval(interval);
  }, [isMobile]);

  const height = isMobile ? 24 : 28;

  return (
    <div
      className="lg-container fixed top-0 left-0 right-0"
      style={{ height, zIndex: 9000, borderRadius: 0 }}
    >
      <div className="lg-filter" />
      <div className="lg-overlay" />
      <div className="lg-specular" style={{ borderRadius: 0 }} />
      <div className={`lg-content flex items-center justify-between h-full ${isMobile ? 'px-2' : 'px-4'}`}>
        <div className="flex items-center gap-2 font-mono text-xs">
          <CircuitBoard size={isMobile ? 12 : 14} strokeWidth={1.5} style={{ color: '#0FFFD4' }} />
          {!isMobile && (
            <span className="font-heading text-xs" style={{ color: 'var(--os-text)' }}>
              Alishba OS
            </span>
          )}
        </div>
        <div className={`flex items-center gap-2 font-mono ${isMobile ? 'text-[10px]' : 'text-xs'}`} style={{ color: 'var(--os-muted)' }}>
          {!isMobile && <Wifi size={13} strokeWidth={1.5} />}
          {!isMobile && <BatteryFull size={13} strokeWidth={1.5} />}
          <span>{time}</span>
        </div>
      </div>
    </div>
  );
}
