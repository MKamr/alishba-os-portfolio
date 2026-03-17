'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { skillNodes, skillCategories, SkillNode } from '@/lib/alishba-data';

export default function SkillsApp() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<SkillNode | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const animRef = useRef<number>(0);

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
      ctx.clearRect(0, 0, width, height);

      const scaleX = width / 660;
      const scaleY = height / 420;

      const nodes = skillNodes.map((n) => ({
        ...n,
        sx: n.x * scaleX,
        sy: n.y * scaleY,
      }));

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          if (nodes[i].category !== nodes[j].category) continue;
          const dx = nodes[i].sx - nodes[j].sx;
          const dy = nodes[i].sy - nodes[j].sy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200 * scaleX) {
            const cat = skillCategories[nodes[i].category];
            const alpha = 0.08 + Math.sin(time * 0.002 + i) * 0.04;
            const dimmed = activeCategory && activeCategory !== nodes[i].category;
            ctx.strokeStyle = dimmed
              ? 'rgba(255,255,255,0.02)'
              : cat.color + Math.round(alpha * 255).toString(16).padStart(2, '0');
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(nodes[i].sx, nodes[i].sy);
            ctx.lineTo(nodes[j].sx, nodes[j].sy);
            ctx.stroke();
          }
        }
      }

      for (const node of nodes) {
        const cat = skillCategories[node.category];
        const dimmed = activeCategory && activeCategory !== node.category;
        const isHovered = hoveredNode?.id === node.id;
        const radius = isHovered ? 8 : 5;

        ctx.beginPath();
        ctx.arc(node.sx, node.sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = dimmed ? 'rgba(255,255,255,0.08)' : cat.color;
        ctx.globalAlpha = dimmed ? 0.3 : isHovered ? 1 : 0.7;
        ctx.fill();
        ctx.globalAlpha = 1;

        if (isHovered) {
          ctx.beginPath();
          ctx.arc(node.sx, node.sy, 14, 0, Math.PI * 2);
          ctx.strokeStyle = cat.color + '40';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        if (!dimmed || activeCategory === node.category) {
          ctx.font = `${Math.max(8, 10 * Math.min(scaleX, scaleY))}px "JetBrains Mono", monospace`;
          ctx.fillStyle = dimmed ? 'rgba(255,255,255,0.2)' : 'rgba(232,240,255,0.7)';
          ctx.textAlign = 'center';
          ctx.fillText(node.name, node.sx, node.sy + 18);
        }
      }
    },
    [activeCategory, hoveredNode]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    };
    resize();

    const animate = (time: number) => {
      draw(ctx, canvas.width, canvas.height, time);
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [draw]);

  const findNode = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;
    const scaleX = canvas.width / 660;
    const scaleY = canvas.height / 420;

    for (const node of skillNodes) {
      const dx = node.x * scaleX - mx;
      const dy = node.y * scaleY - my;
      if (dx * dx + dy * dy < 400) return node;
    }
    return null;
  }, []);

  const handlePointerMove = (e: React.PointerEvent) => {
    const found = findNode(e.clientX, e.clientY);
    setHoveredNode(found);
    setTooltipPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    const found = findNode(e.clientX, e.clientY);
    if (found) {
      setHoveredNode(found);
      setTooltipPos({ x: e.clientX, y: e.clientY });
    } else {
      setHoveredNode(null);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Category filters */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-3 border-b border-white/5">
        <button
          onClick={() => setActiveCategory(null)}
          className="px-2 sm:px-3 py-1 rounded-full font-mono text-[10px] transition-colors"
          style={{
            background: !activeCategory ? 'rgba(255,255,255,0.1)' : 'transparent',
            color: !activeCategory ? 'var(--os-text)' : 'var(--os-muted)',
            border: '0.5px solid rgba(255,255,255,0.1)',
          }}
        >
          All
        </button>
        {Object.entries(skillCategories).map(([key, cat]) => (
          <button
            key={key}
            onClick={() => setActiveCategory(activeCategory === key ? null : key)}
            className="px-2 sm:px-3 py-1 rounded-full font-mono text-[10px] transition-colors"
            style={{
              background: activeCategory === key ? cat.color + '20' : 'transparent',
              color: activeCategory === key ? cat.color : 'var(--os-muted)',
              border: `0.5px solid ${activeCategory === key ? cat.color + '40' : 'rgba(255,255,255,0.1)'}`,
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Canvas */}
      <div
        ref={containerRef}
        className="flex-1 relative touch-none"
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
      >
        <canvas ref={canvasRef} className="w-full h-full" />
        {hoveredNode && (
          <div
            className="glass fixed px-3 py-2 rounded-lg pointer-events-none"
            style={{
              left: tooltipPos.x + 12,
              top: tooltipPos.y - 10,
              zIndex: 100,
            }}
          >
            <div className="font-mono text-xs" style={{ color: 'var(--os-text)' }}>
              {hoveredNode.name}
            </div>
            <div className="font-mono text-[10px]" style={{ color: skillCategories[hoveredNode.category].color }}>
              {skillCategories[hoveredNode.category].label}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
