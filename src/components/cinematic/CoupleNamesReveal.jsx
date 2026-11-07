import React from 'react';
import { motion } from 'framer-motion';

/**
 * Signature Centered Couple Names in Tangerine Calligraphy
 * Exactly matching Master Prompt specifications:
 * - Prominently positioned in the visual center of the opening scene
 * - Large, luxurious Tangerine calligraphy (bold 700) with clearly recognizable capital T and S
 * - Deep forest-green names (#343F35) and antique gold ampersand (#C3A56B)
 * - Beautiful balanced arrangement:
 *     Tanishq Baluapuri
 *            &
 *     Shivangee Kushwah
 * - Delicate 4-point antique gold diamond star ornament above names
 * - MANDATORY INDEPENDENT SEQUENTIAL REVEALS:
 *   1. Tanishq Baluapuri gently fades in first
 *   2. Gold ampersand fades in with subtle accent
 *   3. Shivangee Kushwah then fades in
 *   4. Both names held centered and readable
 * - True font dimensions preserved (zero scale, zero text distortion)
 */
export default function CoupleNamesReveal({
  starOpacity = 1,
  tanishqOpacity = 1,
  tanishqY = 0,
  ampersandOpacity = 1,
  ampersandY = 0,
  shivangeeOpacity = 1,
  shivangeeY = 0,
  containerOpacity = 1,
  containerY = 0,
  className = ''
}) {
  return (
    <motion.div
      style={{ opacity: containerOpacity, y: containerY }}
      className={`relative flex flex-col items-center justify-center text-center px-4 select-none ${className}`}
    >
      {/* Soft Ethereal Aura for maximum legibility over the floral backdrop */}
      <div
        className="absolute inset-0 -inset-x-14 -inset-y-8 rounded-full pointer-events-none -z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(253, 251, 247, 0.94) 0%, rgba(253, 251, 247, 0.75) 55%, transparent 80%)',
          filter: 'blur(12px)'
        }}
      />

      {/* 1. Delicate Antique Gold Star/Diamond Ornament */}
      <motion.div
        style={{ opacity: starOpacity }}
        className="flex items-center justify-center gap-3 sm:gap-4 mb-2 sm:mb-3 select-none"
      >
        <div className="w-10 sm:w-20 h-[0.75px] bg-gradient-to-r from-transparent via-[#C3A56B]/70 to-[#C3A56B]" />
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#C3A56B] shrink-0 drop-shadow-xs">
          <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" fill="currentColor" />
        </svg>
        <div className="w-10 sm:w-20 h-[0.75px] bg-gradient-to-l from-transparent via-[#C3A56B]/70 to-[#C3A56B]" />
      </motion.div>

      {/* 2. Master Centerpiece: Grand, Romantic Three-Line Calligraphy */}
      <div
        style={{
          fontFamily: "'Tangerine', cursive",
          fontWeight: 700,
          textRendering: 'optimizeLegibility'
        }}
        className="text-[clamp(2.85rem,9.2vw,5.8rem)] leading-[1.08] text-[#343F35] font-bold drop-shadow-[0_2px_16px_rgba(44,62,52,0.16)] flex flex-col items-center justify-center tracking-normal text-center select-none"
      >
        {/* Line 1: Tanishq Baluapuri (Reveals First) */}
        <motion.span
          style={{ opacity: tanishqOpacity, y: tanishqY }}
          className="text-[#343F35] whitespace-nowrap inline-block"
        >
          Tanishq Baluapuri
        </motion.span>

        {/* Line 2: Ampersand in Antique Gold (Reveals Second) */}
        <motion.span
          style={{
            opacity: ampersandOpacity,
            y: ampersandY,
            fontFamily: "'Tangerine', cursive"
          }}
          className="text-[#C3A56B] font-bold text-[0.88em] my-[-0.14em] inline-block select-none"
        >
          &amp;
        </motion.span>

        {/* Line 3: Shivangee Kushwah (Reveals Third) */}
        <motion.span
          style={{ opacity: shivangeeOpacity, y: shivangeeY }}
          className="text-[#343F35] whitespace-nowrap inline-block"
        >
          Shivangee Kushwah
        </motion.span>
      </div>
    </motion.div>
  );
}
