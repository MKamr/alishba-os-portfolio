'use client';

import { useState, useCallback, useEffect } from 'react';
import { AppId, apps } from './alishba-data';

export interface WindowState {
  id: AppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

let nextZIndex = 10;

function getStaggeredPosition(index: number): { x: number; y: number } {
  const baseX = 80;
  const baseY = 60;
  const staggerX = 40;
  const staggerY = 35;
  return {
    x: baseX + (index % 6) * staggerX,
    y: baseY + (index % 6) * staggerY,
  };
}

export function useWindowManager() {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [activeAppId, setActiveAppId] = useState<AppId | null>(null);

  useEffect(() => {
    function checkMobile() {
      setIsMobile(window.innerWidth < 768);
    }
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const openWindow = useCallback((appId: AppId) => {
    setActiveAppId(appId);
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === appId);
      if (existing) {
        nextZIndex += 1;
        return prev.map((w) =>
          w.id === appId
            ? { ...w, isMinimized: false, zIndex: nextZIndex }
            : w
        );
      }

      const appDef = apps.find((a) => a.id === appId);
      if (!appDef) return prev;

      const pos = getStaggeredPosition(prev.length);
      nextZIndex += 1;

      return [
        ...prev,
        {
          id: appId,
          title: appDef.title,
          x: pos.x,
          y: pos.y,
          width: appDef.defaultWidth,
          height: appDef.defaultHeight,
          isMinimized: false,
          isMaximized: false,
          zIndex: nextZIndex,
        },
      ];
    });
  }, []);

  const closeWindow = useCallback((appId: AppId) => {
    setWindows((prev) => {
      const remaining = prev.filter((w) => w.id !== appId);
      return remaining;
    });
    setActiveAppId((current) => {
      if (current === appId) return null;
      return current;
    });
  }, []);

  const minimizeWindow = useCallback((appId: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === appId ? { ...w, isMinimized: true } : w))
    );
  }, []);

  const maximizeWindow = useCallback((appId: AppId) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === appId ? { ...w, isMaximized: !w.isMaximized } : w
      )
    );
  }, []);

  const focusWindow = useCallback((appId: AppId) => {
    nextZIndex += 1;
    setActiveAppId(appId);
    setWindows((prev) =>
      prev.map((w) =>
        w.id === appId ? { ...w, zIndex: nextZIndex } : w
      )
    );
  }, []);

  const updateWindowPosition = useCallback(
    (appId: AppId, x: number, y: number) => {
      setWindows((prev) =>
        prev.map((w) => (w.id === appId ? { ...w, x, y } : w))
      );
    },
    []
  );

  const updateWindowSize = useCallback(
    (appId: AppId, width: number, height: number) => {
      setWindows((prev) =>
        prev.map((w) =>
          w.id === appId
            ? {
                ...w,
                width: Math.max(300, width),
                height: Math.max(200, height),
              }
            : w
        )
      );
    },
    []
  );

  const isWindowOpen = useCallback(
    (appId: AppId) => windows.some((w) => w.id === appId && !w.isMinimized),
    [windows]
  );

  return {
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
    isWindowOpen,
  };
}
