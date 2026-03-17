'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';

const WallpaperCanvas = dynamic(() => import('./WallpaperCanvas'), { ssr: false });
import MenuBar from './MenuBar';
import Dock from './Dock';
import Window from './Window';
import { useWindowManager } from '@/lib/useWindowManager';
import { AppId } from '@/lib/alishba-data';

import TerminalApp from './apps/Terminal';
import AboutApp from './apps/AboutApp';
import ProjectsApp from './apps/ProjectsApp';
import SkillsApp from './apps/SkillsApp';
import ExperienceApp from './apps/ExperienceApp';
import ResearchApp from './apps/ResearchApp';
import AwardsApp from './apps/AwardsApp';
import ContactApp from './apps/ContactApp';

const appComponents: Record<AppId, React.ComponentType> = {
  terminal: TerminalApp,
  about: AboutApp,
  projects: ProjectsApp,
  skills: SkillsApp,
  experience: ExperienceApp,
  research: ResearchApp,
  awards: AwardsApp,
  contact: ContactApp,
};

export default function Desktop() {
  const {
    windows,
    isMobile,
    activeAppId,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
    updateWindowPosition,
    updateWindowSize,
  } = useWindowManager();

  useEffect(() => {
    if (isMobile) {
      openWindow('about');
    } else {
      const defaultApps: AppId[] = ['terminal', 'about', 'projects', 'skills', 'experience'];
      defaultApps.forEach((appId, i) => {
        setTimeout(() => openWindow(appId), i * 100);
      });
    }
  }, [openWindow, isMobile]);

  return (
    <div className="w-screen h-screen relative overflow-hidden" style={{ background: '#060B14' }}>
      {/* SVG filter for liquid glass distortion - INTENSIFIED */}
      <svg style={{ display: 'none', position: 'absolute', width: 0, height: 0 }}>
        <filter id="lg-dist" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.012"
            numOctaves={3}
            seed={92}
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation={3} result="blurred" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="blurred"
            scale={100}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <WallpaperCanvas />
      <MenuBar isMobile={isMobile} />

      {/* Windows */}
      {windows.map((win) => {
        const AppComponent = appComponents[win.id];
        return (
          <Window
            key={win.id}
            windowState={win}
            isMobile={isMobile}
            isActive={activeAppId === win.id}
            onClose={closeWindow}
            onMinimize={minimizeWindow}
            onMaximize={maximizeWindow}
            onFocus={focusWindow}
            onPositionChange={updateWindowPosition}
            onSizeChange={updateWindowSize}
          >
            <AppComponent />
          </Window>
        );
      })}

      <Dock
        isMobile={isMobile}
        activeAppId={activeAppId}
        onOpenApp={openWindow}
        openApps={windows.map((w) => w.id)}
      />
    </div>
  );
}
