'use client';

import { motion } from 'framer-motion';
import {
  Terminal,
  User,
  FolderOpen,
  Cpu,
  Briefcase,
  Brain,
  Trophy,
  Mail,
} from 'lucide-react';
import { AppId, apps } from '@/lib/alishba-data';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  Terminal,
  User,
  FolderOpen,
  Cpu,
  Briefcase,
  Brain,
  Trophy,
  Mail,
};

interface DockProps {
  isMobile: boolean;
  activeAppId: AppId | null;
  onOpenApp: (appId: AppId) => void;
  openApps: AppId[];
}

export default function Dock({ isMobile, activeAppId, onOpenApp, openApps }: DockProps) {
  if (isMobile) {
    return (
      <div className="fixed bottom-0 left-0 right-0" style={{ zIndex: 8000, height: 64 }}>
        <div className="lg-container h-full" style={{ borderRadius: 0 }}>
          <div className="lg-filter" />
          <div className="lg-overlay" />
          <div className="lg-specular" style={{ borderRadius: 0 }} />
          <div className="lg-content h-full flex items-center justify-around px-1 overflow-x-auto">
            {apps.map((app) => {
              const Icon = iconMap[app.icon];
              const isActive = activeAppId === app.id;

              return (
                <button
                  key={app.id}
                  onClick={() => onOpenApp(app.id)}
                  className="flex flex-col items-center gap-0.5 py-1 px-1.5 rounded-lg transition-colors min-w-0"
                  style={{
                    background: isActive ? 'rgba(15, 255, 212, 0.12)' : 'transparent',
                  }}
                >
                  <div
                    className="flex items-center justify-center rounded-lg"
                    style={{
                      width: 36,
                      height: 36,
                      background: isActive ? 'rgba(15, 255, 212, 0.15)' : 'rgba(255,255,255,0.06)',
                      border: isActive ? '0.5px solid rgba(15, 255, 212, 0.3)' : '0.5px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    {Icon && (
                      <Icon
                        size={18}
                        strokeWidth={1.5}
                        style={{ color: isActive ? '#0FFFD4' : 'var(--os-text)' }}
                      />
                    )}
                  </div>
                  <span
                    className="font-mono leading-none truncate"
                    style={{
                      fontSize: 8,
                      color: isActive ? '#0FFFD4' : 'var(--os-muted)',
                    }}
                  >
                    {app.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2" style={{ zIndex: 8000 }}>
      <div
        className="lg-container rounded-2xl"
        style={{ overflow: 'visible' }}
      >
        <div className="lg-filter" style={{ borderRadius: '1rem' }} />
        <div className="lg-overlay" style={{ borderRadius: '1rem' }} />
        <div className="lg-specular" />
        <div className="lg-content flex items-end gap-3 px-4 py-2" style={{ overflow: 'visible' }}>
          {apps.map((app) => {
            const Icon = iconMap[app.icon];
            const isOpen = openApps.includes(app.id);

            return (
              <motion.button
                key={app.id}
                onClick={() => onOpenApp(app.id)}
                className="relative flex flex-col items-center"
                style={{ overflow: 'visible' }}
                whileHover={{ scale: 1.4, y: -14 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <div
                  className="flex items-center justify-center rounded-xl"
                  style={{
                    width: 48,
                    height: 48,
                    background: 'rgba(255,255,255,0.08)',
                    border: '0.5px solid rgba(255,255,255,0.14)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18)',
                  }}
                >
                  {Icon && <Icon size={24} strokeWidth={1.5} />}
                </div>
                {isOpen && (
                  <div
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full"
                    style={{ width: 16, height: 3, background: '#0FFFD4' }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
