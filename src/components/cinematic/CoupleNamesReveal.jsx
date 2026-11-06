import React from 'react';
import { motion } from 'framer-motion';

/**
 * Signature Centered Couple Names in Tangerine Calligraphy
 * Exactly matching Master Prompt instructions:
 * - Prominently positioned in the visual center of the opening scene
 * - Large, luxurious Tangerine calligraphy with clearly recognizable capital T and S
 * - Deep forest-green names (#343F35) and warm gold ampersand (#C3A56B)
 * - Beautiful balanced arrangement:
 *     Tanishq Baluapuri
 *            &
 *     Shivangee Kushwah
 * - Delicate 4-point star/diamond ornament above names matching the physical wedding card
 * - Scroll-driven fade-in (starts subtle/hidden, fades gracefully into 100% opacity as user scrolls)
 * - True font dimensions preserved (zero scaleY, zero stretching, zero morphing)
 */
export default function CoupleNamesReveal({
  opacity = 1,
  y = 0,
  className = ''
}) {
  return (
    <motion.div
      style={{ opacity, y }}
      className={`flex flex-col items-center justify-center text-center px-4 select-none ${className}`}
    >
      {/* Soft Ethereal Aura for maximum legibility */}
      <div
        className="absolute inset-0 -inset-x-12 -inset-y-6 rounded-full pointer-events-none -z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(240, 227, 212, 0.96) 0%, rgba(240, 227, 212, 0.75) 55%, transparent 80%)',
          filter: 'blur(10px)'
        }}
      />

      {/* 1. Delicate Antique Gold Star/Diamond Ornament */}
      <div className="flex items-center justify-center gap-2.5 mb-2 select-none">
        <div className="w-8 sm:w-14 h-[0.75px] bg-gradient-to-r from-transparent via-[#C3A56B]/60 to-[#C3A56B]" />
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-[#C3A56B] shrink-0">
          <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" fill="currentColor" />
        </svg>
        <div className="w-8 sm:w-14 h-[0.75px] bg-gradient-to-l from-transparent via-[#C3A56B]/60 to-[#C3A56B]" />
      </div>

      {/* 2. Master Centerpiece: Centered Calligraphic Full Names */}
      <h1
        style={{
          fontFamily: "'Tangerine', cursive",
          fontWeight: 700,
          textRendering: 'optimizeLegibility'
        }}
        className="text-[clamp(2.15rem,6.4vw,4.8rem)] leading-[1.06] py-1 text-[#343F35] font-bold drop-shadow-[0_2px_14px_rgba(44,62,52,0.14)] flex flex-col items-center justify-center tracking-normal text-center select-none"
      >
        <span className="text-[#343F35] whitespace-nowrap">Tanishq Baluapuri</span>
        <span
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          className="italic font-light text-[0.44em] text-[#C3A56B] my-[-0.08em] inline-block select-none"
        >
          &amp;
        </span>
        <span className="text-[#343F35] whitespace-nowrap">Shivangee Kushwah</span>
      </h1>
    </motion.div>
  );
}
