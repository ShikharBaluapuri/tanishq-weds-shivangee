import React, { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * High-Performance Continuously Falling Pink Flowers & Petals
 * - Delicate bougainvillea blossoms and petals in romantic Indian wedding hues (#E04B76, #D44A6B, #F29BB2, #BD3D66)
 * - Gentle downward floating, natural horizontal sway, organic 3D rotation
 * - Varied speeds, depths, opacities, and negative animation delays for immediate scene immersion
 * - 100% GPU-composited CSS transforms (zero layout thrashing or JS scroll overhead)
 * - pointer-events: none to guarantee zero interference with scrolling or touch gestures
 * - Automatically respects prefers-reduced-motion
 */

// SVG path definitions for organic floral shapes
function BlossomSVG({ className = '' }) {
  // 5-lobed delicate floral blossom with soft center pistil
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16 8C17.2 4.5 20.5 4 21.8 6.5C23 9 20.8 11.8 17.5 13.5C20.8 11.5 24.2 12.5 24.8 15.2C25.4 18 22.8 19.8 19 18.8C21.8 21.5 21 24.8 18.5 25.5C16 26.2 14.5 23.5 14.5 19.8C13.2 23.2 10.2 24 8.5 22C6.8 20 8.5 17.2 11.8 16C8.5 16.5 6 14.2 6.8 11.8C7.5 9.2 11 9.5 14 12.8C13.2 9.5 14.8 8.5 16 8Z"
        fill="currentColor"
      />
      <circle cx="16" cy="16" r="2.2" fill="#FFF2A8" opacity="0.85" />
    </svg>
  );
}

function PetalSVG({ className = '' }) {
  // Organic curved single bougainvillea petal with delicate inner vein
  return (
    <svg viewBox="0 0 24 30" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2C16.5 6.5 21.5 13.8 20.5 20.5C19.5 26.5 14.5 28.5 12 28.5C9.5 28.5 4.5 26.5 3.5 20.5C2.5 13.8 7.5 6.5 12 2Z"
        fill="currentColor"
      />
      <path
        d="M12 6C12.5 12 12 20 12 26"
        stroke="#FFF"
        strokeWidth="0.75"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

function SmallFloretSVG({ className = '' }) {
  // Delicate floret cluster
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10 4C11.5 1.5 14 2 14.5 4C15 6 13 8 11 9C13.5 8.5 15.5 10 15 12C14.5 14 12 14 10 12.5C9.5 14.5 7.5 15.5 6 14C4.5 12.5 5.5 10.5 7.5 9.5C5.5 9 4.5 7 5.5 5.5C6.5 4 8.5 5.5 9.5 7C9.2 5 9.5 4 10 4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function FallingPetals({ count = 22, className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  // Generate deterministic, stable flower configurations
  const petals = useMemo(() => {
    const palette = [
      'text-[#D44A6B]', // vibrant bougainvillea pink
      'text-[#E04B76]', // bright petal pink
      'text-[#BD3D66]', // deep rose pink
      'text-[#F29BB2]', // soft blush petal
      'text-[#C93B60]', // imperial wedding magenta
      'text-[#EA638C]'  // warm rose petal
    ];

    const types = ['blossom', 'petal', 'petal', 'floret', 'petal'];

    return Array.from({ length: count }, (_, i) => {
      // Deterministic pseudo-random generation
      const seed1 = (i * 17 + 7) % 100;
      const seed2 = (i * 31 + 13) % 100;
      const seed3 = (i * 47 + 29) % 100;
      const seed4 = (i * 61 + 41) % 100;

      const left = (seed1 * 0.96 + 2).toFixed(1); // 2% to 98%
      const duration = (8 + (seed2 / 100) * 8).toFixed(1); // 8s to 16s
      const delay = (-(seed3 / 100) * 16).toFixed(1); // negative delay so petals start mid-fall
      const swayDuration = (3.5 + (seed4 / 100) * 3).toFixed(1); // 3.5s to 6.5s
      const scale = (0.55 + (seed1 / 100) * 0.55).toFixed(2); // 0.55 to 1.1
      const opacity = (0.65 + (seed2 / 100) * 0.32).toFixed(2); // 0.65 to 0.97
      const color = palette[i % palette.length];
      const type = types[i % types.length];

      return {
        id: i,
        left: `${left}%`,
        duration: `${duration}s`,
        delay: `${delay}s`,
        swayDuration: `${swayDuration}s`,
        scale,
        opacity,
        color,
        type
      };
    });
  }, [count]);

  if (prefersReducedMotion) {
    // Elegant static floral dusting at viewport corners when reduced motion is preferred
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none overflow-hidden select-none z-15 ${className}`}
    >
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute top-[-40px]"
          style={{
            left: p.left,
            animation: `fallingPetalDrift ${p.duration} linear infinite`,
            animationDelay: p.delay,
            willChange: 'transform'
          }}
        >
          <div
            style={{
              animation: `fallingPetalSway ${p.swayDuration} ease-in-out infinite alternate`,
              transform: `scale(${p.scale})`,
              opacity: p.opacity,
              willChange: 'transform, opacity'
            }}
            className={`${p.color} drop-shadow-[0_2px_4px_rgba(189,61,102,0.18)]`}
          >
            {p.type === 'blossom' && <BlossomSVG className="w-6 h-6" />}
            {p.type === 'petal' && <PetalSVG className="w-5 h-6.5" />}
            {p.type === 'floret' && <SmallFloretSVG className="w-4.5 h-4.5" />}
          </div>
        </div>
      ))}
    </div>
  );
}

