'use client';

import { useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WindowState } from '@/lib/useWindowManager';
import { AppId } from '@/lib/alishba-data';

interface WindowProps {
  windowState: WindowState;
  isMobile: boolean;
  isActive: boolean;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onMaximize: (id: AppId) => void;
  onFocus: (id: AppId) => void;
  onPositionChange: (id: AppId, x: number, y: number) => void;
  onSizeChange: (id: AppId, w: number, h: number) => void;
  children: React.ReactNode;
}

export default function Window({
  windowState,
  isMobile,
  isActive,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onPositionChange,
  onSizeChange,
  children,
}: WindowProps) {
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);
  const resizeRef = useRef<{ startX: number; startY: number; startW: number; startH: number } | null>(null);
  const posRef = useRef({ x: windowState.x, y: windowState.y });
  const sizeRefVal = useRef({ w: windowState.width, h: windowState.height });

  useEffect(() => {
    posRef.current = { x: windowState.x, y: windowState.y };
  }, [windowState.x, windowState.y]);

  useEffect(() => {
    sizeRefVal.current = { w: windowState.width, h: windowState.height };
  }, [windowState.width, windowState.height]);

  const handleDragStart = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (windowState.isMaximized || isMobile) return;

      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      dragRef.current = {
        startX: clientX,
        startY: clientY,
        origX: posRef.current.x,
        origY: posRef.current.y,
      };

      const handleMove = (ev: MouseEvent | TouchEvent) => {
        if (!dragRef.current) return;
        const cx = 'touches' in ev ? ev.touches[0].clientX : (ev as MouseEvent).clientX;
        const cy = 'touches' in ev ? ev.touches[0].clientY : (ev as MouseEvent).clientY;
        const newX = dragRef.current.origX + (cx - dragRef.current.startX);
        const newY = dragRef.current.origY + (cy - dragRef.current.startY);
        onPositionChange(windowState.id, newX, newY);
      };

      const handleUp = () => {
        dragRef.current = null;
        window.removeEventListener('mousemove', handleMove);
        window.removeEventListener('mouseup', handleUp);
        window.removeEventListener('touchmove', handleMove);
        window.removeEventListener('touchend', handleUp);
      };

      window.addEventListener('mousemove', handleMove);
      window.addEventListener('mouseup', handleUp);
      window.addEventListener('touchmove', handleMove, { passive: false });
      window.addEventListener('touchend', handleUp);
    },
    [windowState.id, windowState.isMaximized, isMobile, onPositionChange]
  );

  const handleResizeStart = useCallback(
    (e: React.MouseEvent) => {
      if (isMobile) return;
      e.preventDefault();
      e.stopPropagation();
      resizeRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        startW: sizeRefVal.current.w,
        startH: sizeRefVal.current.h,
      };

      const handleMove = (ev: MouseEvent) => {
        if (!resizeRef.current) return;
        const newW = resizeRef.current.startW + (ev.clientX - resizeRef.current.startX);
        const newH = resizeRef.current.startH + (ev.clientY - resizeRef.current.startY);
        onSizeChange(windowState.id, newW, newH);
      };

      const handleUp = () => {
        resizeRef.current = null;
        window.removeEventListener('mousemove', handleMove);
        window.removeEventListener('mouseup', handleUp);
      };

      window.addEventListener('mousemove', handleMove);
      window.addEventListener('mouseup', handleUp);
    },
    [windowState.id, isMobile, onSizeChange]
  );

  if (windowState.isMinimized) return null;
  if (isMobile && !isActive) return null;

  const isMax = windowState.isMaximized || isMobile;
  const mobileDockHeight = 64;
  const menuBarHeight = isMobile ? 24 : 28;

  const style: React.CSSProperties = isMax
    ? {
        top: menuBarHeight,
        left: 0,
        width: '100vw',
        height: `calc(100vh - ${menuBarHeight}px - ${isMobile ? mobileDockHeight : 76}px)`,
        zIndex: windowState.zIndex,
        position: 'absolute',
      }
    : {
        left: windowState.x,
        top: windowState.y,
        width: windowState.width,
        height: windowState.height,
        zIndex: windowState.zIndex,
        position: 'absolute',
      };

  return (
    <AnimatePresence>
      <motion.div
        className={`lg-container flex flex-col ${isMobile ? '' : 'rounded-xl'}`}
        style={style}
        initial={isMobile ? { opacity: 0 } : { scale: 0.95, opacity: 0 }}
        animate={isMobile ? { opacity: 1 } : { scale: 1, opacity: 1 }}
        exit={isMobile ? { opacity: 0 } : { scale: 0.9, opacity: 0 }}
        transition={isMobile ? { duration: 0.15 } : { type: 'spring', stiffness: 400, damping: 30 }}
        onPointerDown={() => onFocus(windowState.id)}
      >
        {/* Liquid glass layers */}
        <div className="lg-filter" />
        <div className="lg-overlay" />
        <div className={`lg-specular ${isMobile ? '' : 'rounded-xl'}`} />

        {/* Content wrapper */}
        <div className="lg-content h-full flex flex-col">
          {/* Title bar - this is the drag handle */}
          <div
            className={`flex items-center px-3 shrink-0 select-none ${isMobile ? 'h-8' : 'h-9 cursor-grab active:cursor-grabbing'}`}
            style={{
              background: 'rgba(255,255,255,0.03)',
              borderBottom: '0.5px solid rgba(255,255,255,0.08)',
            }}
            onMouseDown={(e) => {
              // Only start drag if not clicking a button
              const target = e.target as HTMLElement;
              if (target.closest('[data-window-button]')) return;
              handleDragStart(e);
            }}
            onTouchStart={(e) => {
              const target = e.target as HTMLElement;
              if (target.closest('[data-window-button]')) return;
              handleDragStart(e);
            }}
          >
            {!isMobile && (
              <div className="flex items-center gap-2 relative z-10">
                <button
                  data-window-button="true"
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    onClose(windowState.id);
                  }}
                  className="w-3 h-3 rounded-full hover:brightness-125 transition-all cursor-pointer"
                  style={{ background: '#FF5F57' }}
                />
                <button
                  data-window-button="true"
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    onMinimize(windowState.id);
                  }}
                  className="w-3 h-3 rounded-full hover:brightness-125 transition-all cursor-pointer"
                  style={{ background: '#FEBC2E' }}
                />
                <button
                  data-window-button="true"
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    onMaximize(windowState.id);
                  }}
                  className="w-3 h-3 rounded-full hover:brightness-125 transition-all cursor-pointer"
                  style={{ background: '#28C840' }}
                />
              </div>
            )}
            <span
              className={`flex-1 text-center font-mono text-xs pointer-events-none ${isMobile ? 'font-heading' : ''}`}
              style={{ color: 'var(--os-text)', opacity: 0.7 }}
            >
              {windowState.title}
            </span>
            {!isMobile && <div className="w-[56px]" />}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto">
            {children}
          </div>

          {/* Resize handle - desktop only */}
          {!isMax && !isMobile && (
            <div
              className="resize-handle"
              onMouseDown={handleResizeStart}
            />
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
