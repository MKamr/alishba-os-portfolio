'use client';

interface LiquidGlassProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  rounded?: string;
  onPointerDown?: (e: React.PointerEvent) => void;
}

export default function LiquidGlass({
  children,
  className = '',
  style,
  rounded = 'rounded-xl',
  onPointerDown,
}: LiquidGlassProps) {
  return (
    <div
      className={`lg-container ${rounded} ${className}`}
      style={style}
      onPointerDown={onPointerDown}
    >
      {/* Layer 1: SVG distortion */}
      <div className="lg-filter" />
      {/* Layer 2: frosted blur overlay */}
      <div className="lg-overlay" />
      {/* Layer 3: specular edge highlights */}
      <div className="lg-specular" />
      {/* Layer 4: actual content */}
      <div className="lg-content h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}

export function LiquidGlassSVGFilter() {
  return (
    <svg style={{ display: 'none', position: 'absolute', width: 0, height: 0 }}>
      <filter id="lg-dist" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.008 0.008"
          numOctaves={2}
          seed={92}
          result="noise"
        />
        <feGaussianBlur in="noise" stdDeviation={2} result="blurred" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="blurred"
          scale={70}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}
