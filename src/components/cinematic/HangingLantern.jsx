import React from 'react';

/**
 * Traditional Indian Hanging Lantern (Kandil / Royal Palace Lamp)
 * Features:
 * - Handcrafted vector chain links in antique brass (#B48A43 / #C3A56B)
 * - Intricate filigree dome and finial
 * - Faceted glass lantern body with glowing amber core
 * - Scalloped bottom bracket with royal tassel pendant
 * - Natural physical pendulum sway keyed from top anchor
 */
export default function HangingLantern({
  chainLength = 120, // height of chain in pixels
  scale = 1,
  swayDuration = 6, // seconds for one sway cycle
  swayAngle = 1.6, // degrees of gentle tilt
  swayDelay = 0,
  glowIntensity = 1,
  className = '',
  style = {}
}) {
  const swayAnimationKey = `sway-${Math.round(swayDuration * 10)}-${Math.round(swayAngle * 10)}`;

  return (
    <div
      className={`absolute pointer-events-none select-none ${className}`}
      style={{
        transformOrigin: 'top center',
        animation: `lanternSway ${swayDuration}s ease-in-out infinite alternate ${swayDelay}s`,
        willChange: 'transform',
        ...style
      }}
    >
      <style>{`
        @keyframes lanternSway {
          0% { transform: rotate(-${swayAngle}deg); }
          100% { transform: rotate(${swayAngle}deg); }
        }
        @keyframes amberPulse {
          0%, 100% { opacity: 0.85; filter: drop-shadow(0 0 12px rgba(245, 158, 11, 0.45)); }
          50% { opacity: 1; filter: drop-shadow(0 0 20px rgba(245, 158, 11, 0.7)); }
        }
      `}</style>

      <div
        className="flex flex-col items-center"
        style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}
      >
        {/* 1. SUSPENSION CHAIN */}
        <svg
          width="14"
          height={chainLength}
          viewBox={`0 0 14 ${chainLength}`}
          className="overflow-visible"
        >
          {/* Top mounting ring */}
          <circle cx="7" cy="4" r="3.5" fill="none" stroke="#B48A43" strokeWidth="1.5" />
          <circle cx="7" cy="4" r="1.5" fill="#EAD8A6" />

          {/* Interlocking chain links down to lantern cap */}
          {Array.from({ length: Math.max(1, Math.floor(chainLength / 10)) }).map((_, i) => {
            const y = 8 + i * 10;
            return (
              <g key={i}>
                <ellipse
                  cx="7"
                  cy={y + 5}
                  rx="3.2"
                  ry="5.5"
                  fill="none"
                  stroke={i % 2 === 0 ? '#C3A56B' : '#8A6827'}
                  strokeWidth="1.3"
                />
                <line
                  x1="7"
                  y1={y + 1}
                  x2="7"
                  y2={y + 9}
                  stroke="#EAD8A6"
                  strokeWidth="0.8"
                  opacity="0.6"
                />
              </g>
            );
          })}
        </svg>

        {/* 2. ORNATE LANTERN BODY */}
        <svg
          width="74"
          height="124"
          viewBox="0 0 74 124"
          className="overflow-visible -mt-1"
          style={{
            animation: 'amberPulse 4.5s ease-in-out infinite',
            willChange: 'filter, opacity'
          }}
        >
          <defs>
            {/* Radial glow for internal candle/diya */}
            <radialGradient id="amberGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.95" />
              <stop offset="25%" stopColor="#FDE68A" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
            </radialGradient>

            {/* Antique brass metallic gradient */}
            <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EAD8A6" />
              <stop offset="45%" stopColor="#C3A56B" />
              <stop offset="85%" stopColor="#967232" />
              <stop offset="100%" stopColor="#5E4317" />
            </linearGradient>

            {/* Dark brass shadow */}
            <linearGradient id="brassDark" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8A6827" />
              <stop offset="100%" stopColor="#4A3410" />
            </linearGradient>
          </defs>

          {/* Top Decorative Finial & Ring */}
          <circle cx="37" cy="4" r="3" fill="none" stroke="url(#brassGrad)" strokeWidth="1.5" />
          <path d="M34 6 L40 6 L38 12 L36 12 Z" fill="url(#brassGrad)" />

          {/* Tier 1: Upper Cupola Dome */}
          <path
            d="M20 18 Q37 8 54 18 L52 23 Q37 17 22 23 Z"
            fill="url(#brassGrad)"
            stroke="#5E4317"
            strokeWidth="0.5"
          />

          {/* Tier 2: Filigree Arch Crest */}
          <path
            d="M17 23 L57 23 L59 28 L15 28 Z"
            fill="url(#brassDark)"
          />
          {/* Filigree cutouts in crest */}
          <circle cx="23" cy="25.5" r="1.3" fill="#EAD8A6" />
          <circle cx="30" cy="25.5" r="1.3" fill="#EAD8A6" />
          <circle cx="37" cy="25.5" r="1.5" fill="#EAD8A6" />
          <circle cx="44" cy="25.5" r="1.3" fill="#EAD8A6" />
          <circle cx="51" cy="25.5" r="1.3" fill="#EAD8A6" />

          {/* 3. LANTERN GLASS BODY WITH AMBER ILLUMINATION */}
          {/* Background warm light cast */}
          <polygon
            points="18,28 56,28 50,78 24,78"
            fill="url(#amberGlow)"
            opacity={0.88 * glowIntensity}
          />

          {/* Faceted Glass Panels */}
          {/* Center Pane */}
          <polygon
            points="29,28 45,28 42,78 32,78"
            fill="#FEF3C7"
            fillOpacity="0.28"
            stroke="url(#brassGrad)"
            strokeWidth="0.8"
          />
          {/* Left Pane */}
          <polygon
            points="18,28 29,28 32,78 24,78"
            fill="#FDE68A"
            fillOpacity="0.18"
            stroke="url(#brassGrad)"
            strokeWidth="0.8"
          />
          {/* Right Pane */}
          <polygon
            points="45,28 56,28 50,78 42,78"
            fill="#FDE68A"
            fillOpacity="0.18"
            stroke="url(#brassGrad)"
            strokeWidth="0.8"
          />

          {/* Inner Candle Flame / Diya Core */}
          <ellipse cx="37" cy="52" rx="3.5" ry="7" fill="#FFFBEB" />
          <ellipse cx="37" cy="53" rx="2" ry="4" fill="#F59E0B" opacity="0.8" />
          <path d="M37 43 Q38.5 48 37 50 Q35.5 48 37 43 Z" fill="#FDE047" />

          {/* Decorative Lattice Filigree inside glass */}
          <path
            d="M20 40 Q37 48 54 40 M22 56 Q37 64 52 56"
            fill="none"
            stroke="url(#brassGrad)"
            strokeWidth="0.6"
            opacity="0.65"
          />

          {/* Outer Brass Struts */}
          <line x1="18" y1="28" x2="24" y2="78" stroke="url(#brassGrad)" strokeWidth="1.6" />
          <line x1="56" y1="28" x2="50" y2="78" stroke="url(#brassGrad)" strokeWidth="1.6" />
          <line x1="29" y1="28" x2="32" y2="78" stroke="url(#brassGrad)" strokeWidth="1.1" />
          <line x1="45" y1="28" x2="42" y2="78" stroke="url(#brassGrad)" strokeWidth="1.1" />

          {/* 4. BASE GALLERY & BRACKET */}
          <polygon
            points="22,78 52,78 49,85 25,85"
            fill="url(#brassGrad)"
            stroke="#5E4317"
            strokeWidth="0.6"
          />

          {/* Scalloped Under-Dome */}
          <path
            d="M25 85 Q37 98 49 85 Z"
            fill="url(#brassDark)"
          />

          {/* 5. ROYAL TASSEL PENDANT / BEAD DROPLET */}
          <circle cx="37" cy="99" r="2.5" fill="url(#brassGrad)" />
          {/* Tassel threads */}
          <path
            d="M36 101 L34 118 M37 101 L37 122 M38 101 L40 118 M35.5 101 L33 115 M38.5 101 L41 115"
            stroke="#C3A56B"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          {/* Tassel cap ring */}
          <ellipse cx="37" cy="103" rx="3" ry="1.2" fill="#EAD8A6" />
        </svg>

        {/* Ambient Warm Golden Pool */}
        <div
          className="w-28 h-28 -mt-20 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.18) 0%, rgba(195, 165, 107, 0.08) 40%, transparent 70%)',
            filter: 'blur(8px)',
            opacity: glowIntensity
          }}
        />
      </div>
    </div>
  );
}

