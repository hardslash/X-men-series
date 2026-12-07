import React from 'react';
import { TransitionStyle } from '../../data/videoScenes';

interface ComicTransitionLayerProps {
  style: TransitionStyle;
  /** Progress of the transition from 0 (start of cut) to 1 (finished) */
  progress: number;
  reducedMotion?: boolean;
}

export const ComicTransitionLayer: React.FC<ComicTransitionLayerProps> = ({
  style,
  progress,
  reducedMotion = false,
}) => {
  if (progress <= 0 || progress >= 1) return null;

  if (reducedMotion) {
    const opacity = progress < 0.5 ? progress * 2 : (1 - progress) * 2;
    return (
      <div
        className="pointer-events-none absolute inset-0 z-30 bg-[#14171F]"
        style={{ opacity: opacity * 0.65 }}
      />
    );
  }

  if (style === 'beam-wipe') {
    // Sweeps a blazing crimson optic beam from left (-30%) to right (130%)
    const xPct = -30 + progress * 160;
    const trailOpacity = 1 - Math.abs(progress - 0.5) * 1.4;
    return (
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        {/* Ink curtain behind beam */}
        <div
          className="absolute inset-y-0 left-0 bg-[#14171F]"
          style={{
            width: `${Math.max(0, Math.min(100, (1 - progress) * 105))}%`,
            transform: `translate3d(${progress * 100}%, 0, 0)`,
            opacity: progress < 0.7 ? 0.92 : 0,
          }}
        />
        {/* Sweeping Crimson Optic Beam Bar */}
        <div
          className="absolute inset-y-0 w-[26%]"
          style={{
            transform: `translate3d(${xPct * 3.8}%, 0, 0) skewX(-12deg)`,
            opacity: Math.max(0, trailOpacity),
          }}
        >
          <div className="w-full h-full bg-[#D92323] border-x-[4px] border-[#14171F] flex items-center justify-center">
            <div className="w-1/3 h-full bg-white/85" />
          </div>
        </div>
      </div>
    );
  }

  if (style === 'ink-slash') {
    // Sharp diagonal comic ink wipe splitting across the viewport
    const sweep = progress * 140 - 20;
    return (
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        <div
          className="absolute inset-0 bg-[#14171F]"
          style={{
            clipPath: `polygon(${sweep}% 0%, ${sweep + 32}% 0%, ${sweep + 8}% 100%, ${sweep - 24}% 100%)`,
          }}
        />
        <div
          className="absolute inset-0 bg-[#F4B41A]"
          style={{
            clipPath: `polygon(${sweep + 32}% 0%, ${sweep + 36}% 0%, ${sweep + 12}% 100%, ${sweep + 8}% 100%)`,
          }}
        />
      </div>
    );
  }

  if (style === 'starburst-iris') {
    // Expanding / contracting comic starburst flash
    const scale = progress < 0.45 ? 0.2 + (progress / 0.45) * 1.9 : 2.1 - ((progress - 0.45) / 0.55) * 1.9;
    const opacity = progress < 0.45 ? 0.95 : Math.max(0, 1 - (progress - 0.45) / 0.55);
    return (
      <div
        className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden"
        style={{ opacity }}
      >
        <svg
          viewBox="0 0 200 200"
          className="w-[140%] h-[140%]"
          style={{ transform: `scale(${scale}) rotate(${progress * 28}deg)` }}
        >
          <polygon
            points="100,4 118,58 172,28 140,78 196,100 140,122 172,172 118,142 100,196 82,142 28,172 60,122 4,100 60,78 28,28 82,58"
            fill="#F4B41A"
            stroke="#14171F"
            strokeWidth="4"
          />
        </svg>
      </div>
    );
  }

  // gutter-slide: Heavy comic page edge sliding across
  const xSlide = -105 + progress * 210;
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      <div
        className="absolute inset-y-0 w-full bg-[#F7F3E9] border-x-[6px] border-[#14171F] flex items-center justify-center"
        style={{
          transform: `translate3d(${xSlide}%, 0, 0)`,
        }}
      >
        <div className="w-8 h-full bg-[#D92323] border-x-[3px] border-[#14171F]" />
      </div>
    </div>
  );
};
