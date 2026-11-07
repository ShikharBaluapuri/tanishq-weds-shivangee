import React from 'react';
import { motion, useTransform, useReducedMotion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { BotanicalCornerSprig } from '../BespokeIcons';

/**
 * Bespoke Thick Ornate Gold Scroll Roller Rod with Handcrafted Brass Finials
 * Faithfully recreated from user reference image (media_1794030061320_e972bb2c.png):
 * - Substantial cylindrical antique-gold roller shaft with specular lighting
 * - Ornate turned-brass stepped conical finials with rounded tips and ring details
 * - Delicate gold leaf floral engravings at the collar ends
 * - High-precision vector SVG for razor-sharp rendering on iPhone retina and Android screens
 */
export function ScrollRod({ position = 'top', className = '' }) {
  const isTop = position === 'top';

  return (
    <div
      className={`relative w-full flex items-center justify-center select-none z-30 ${className}`}
      style={{
        filter: isTop
          ? 'drop-shadow(0 6px 12px rgba(44, 62, 52, 0.35))'
          : 'drop-shadow(0 8px 16px rgba(44, 62, 52, 0.42))'
      }}
    >
      {/* 1. Left Ornate Stepped-Brass Finial */}
      <div className="shrink-0 flex items-center -mr-[2px] z-10">
        <svg
          viewBox="0 0 42 32"
          className="w-8 h-6 sm:w-11 sm:h-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="finialGoldLeft" x1="0" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4A3110" />
              <stop offset="25%" stopColor="#9C7228" />
              <stop offset="45%" stopColor="#F5DF9E" />
              <stop offset="55%" stopColor="#FFF9E0" />
              <stop offset="70%" stopColor="#D4A755" />
              <stop offset="90%" stopColor="#734B16" />
              <stop offset="100%" stopColor="#3B250B" />
            </linearGradient>
            <radialGradient id="tipShineLeft" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFDF0" />
              <stop offset="40%" stopColor="#E2BD73" />
              <stop offset="80%" stopColor="#8F6220" />
              <stop offset="100%" stopColor="#452C0C" />
            </radialGradient>
          </defs>

          {/* Outermost Rounded Cone Tip */}
          <path
            d="M2 16 C2 13, 6 11, 10 10 L10 22 C6 21, 2 19, 2 16 Z"
            fill="url(#tipShineLeft)"
            stroke="#3B250B"
            strokeWidth="0.5"
          />

          {/* Stepped Ring 1 (Smallest cone step) */}
          <rect x="10" y="8" width="4" height="16" rx="1.5" fill="url(#finialGoldLeft)" stroke="#3B250B" strokeWidth="0.5" />

          {/* Stepped Ring 2 (Middle collar) */}
          <rect x="14" y="6" width="5" height="20" rx="1.5" fill="url(#finialGoldLeft)" stroke="#2E1B07" strokeWidth="0.5" />

          {/* Flared Cove Ring (Transition) */}
          <path
            d="M19 6 C22 8, 24 9, 26 9 L26 23 C24 23, 22 24, 19 26 Z"
            fill="url(#finialGoldLeft)"
            stroke="#2E1B07"
            strokeWidth="0.5"
          />

          {/* Stepped Base Ring 3 (Main socket ring that sleeves the rod) */}
          <rect x="26" y="4" width="7" height="24" rx="2" fill="url(#finialGoldLeft)" stroke="#2E1B07" strokeWidth="0.6" />

          {/* Inner Decorative Collar Flange */}
          <rect x="33" y="5.5" width="9" height="21" rx="1" fill="url(#finialGoldLeft)" />
          {/* Subtle ornamental notch */}
          <line x1="37" y1="6" x2="37" y2="26" stroke="#2E1B07" strokeWidth="0.8" opacity="0.6" />
        </svg>
      </div>

      {/* 2. Main Horizontal Cylindrical Gold Roller Body */}
      <div
        className="flex-1 h-5 sm:h-7 relative overflow-hidden rounded-xs"
        style={{
          background:
            'linear-gradient(180deg, #4A3110 0%, #8C6422 15%, #D4A855 32%, #FFF9E0 48%, #E5C37E 62%, #A1762F 82%, #422B0D 100%)',
          boxShadow: isTop
            ? 'inset 0 -2px 4px rgba(0,0,0,0.45), inset 0 1px 2px rgba(255,255,255,0.6)'
            : 'inset 0 2px 4px rgba(0,0,0,0.45), inset 0 -1px 2px rgba(255,255,255,0.6)'
        }}
      >
        {/* Specular longitudinal gloss highlight streak */}
        <div className="absolute top-[32%] inset-x-0 h-[1.5px] bg-white/80 pointer-events-none" />
        <div className="absolute top-[42%] inset-x-0 h-[0.75px] bg-[#FFF8D4]/60 pointer-events-none" />

        {/* Left End Gold Filigree Floral Decal Accent */}
        <div className="absolute left-1 inset-y-0 flex items-center opacity-70 pointer-events-none">
          <svg width="22" height="18" viewBox="0 0 24 20" fill="none">
            <path
              d="M2 10 C6 7, 10 7, 14 10 C10 13, 6 13, 2 10 Z M6 5 C10 6, 14 8, 16 10 C14 12, 10 14, 6 15"
              stroke="#FFF2B2"
              strokeWidth="0.8"
              fill="none"
            />
          </svg>
        </div>

        {/* Right End Gold Filigree Floral Decal Accent */}
        <div className="absolute right-1 inset-y-0 flex items-center opacity-70 pointer-events-none transform scale-x-[-1]">
          <svg width="22" height="18" viewBox="0 0 24 20" fill="none">
            <path
              d="M2 10 C6 7, 10 7, 14 10 C10 13, 6 13, 2 10 Z M6 5 C10 6, 14 8, 16 10 C14 12, 10 14, 6 15"
              stroke="#FFF2B2"
              strokeWidth="0.8"
              fill="none"
            />
          </svg>
        </div>
      </div>

      {/* 3. Right Ornate Stepped-Brass Finial */}
      <div className="shrink-0 flex items-center -ml-[2px] z-10 transform scale-x-[-1]">
        <svg
          viewBox="0 0 42 32"
          className="w-8 h-6 sm:w-11 sm:h-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="finialGoldRight" x1="0" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4A3110" />
              <stop offset="25%" stopColor="#9C7228" />
              <stop offset="45%" stopColor="#F5DF9E" />
              <stop offset="55%" stopColor="#FFF9E0" />
              <stop offset="70%" stopColor="#D4A755" />
              <stop offset="90%" stopColor="#734B16" />
              <stop offset="100%" stopColor="#3B250B" />
            </linearGradient>
            <radialGradient id="tipShineRight" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFDF0" />
              <stop offset="40%" stopColor="#E2BD73" />
              <stop offset="80%" stopColor="#8F6220" />
              <stop offset="100%" stopColor="#452C0C" />
            </radialGradient>
          </defs>

          {/* Outermost Rounded Cone Tip */}
          <path
            d="M2 16 C2 13, 6 11, 10 10 L10 22 C6 21, 2 19, 2 16 Z"
            fill="url(#tipShineRight)"
            stroke="#3B250B"
            strokeWidth="0.5"
          />

          {/* Stepped Ring 1 */}
          <rect x="10" y="8" width="4" height="16" rx="1.5" fill="url(#finialGoldRight)" stroke="#3B250B" strokeWidth="0.5" />

          {/* Stepped Ring 2 */}
          <rect x="14" y="6" width="5" height="20" rx="1.5" fill="url(#finialGoldRight)" stroke="#2E1B07" strokeWidth="0.5" />

          {/* Flared Cove Ring */}
          <path
            d="M19 6 C22 8, 24 9, 26 9 L26 23 C24 23, 22 24, 19 26 Z"
            fill="url(#finialGoldRight)"
            stroke="#2E1B07"
            strokeWidth="0.5"
          />

          {/* Stepped Base Ring 3 */}
          <rect x="26" y="4" width="7" height="24" rx="2" fill="url(#finialGoldRight)" stroke="#2E1B07" strokeWidth="0.6" />

          {/* Inner Decorative Collar Flange */}
          <rect x="33" y="5.5" width="9" height="21" rx="1" fill="url(#finialGoldRight)" />
          <line x1="37" y1="6" x2="37" y2="26" stroke="#2E1B07" strokeWidth="0.8" opacity="0.6" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Physical Luxury Unrolling Wedding Parchment Invitation
 * Controlled by master scroll unrollProgress:
 * - Upper roller anchored at top
 * - Lower roller travels downward matching paper edge
 * - Paper unrolls via clipPath from top to bottom
 * - Text printed stationary, fading in sequentially as uncovered (zero text stretching)
 */
export default function UnrollingParchment({
  unrollProgress,
  className = ''
}) {
  const prefersReducedMotion = useReducedMotion();

  // Top-to-bottom paper reveal mask
  const clipBottom = useTransform(
    unrollProgress,
    (v) => `inset(0% 0% ${Math.max(0, (1 - v) * 100).toFixed(2)}% 0%)`
  );

  // Lower roller translation along paper height
  const rollerBottomY = useTransform(
    unrollProgress,
    (v) => `${(v * 100).toFixed(2)}%`
  );

  // Staggered text opacity transitions as sections are uncovered
  const opacityMonogram = useTransform(unrollProgress, [0.06, 0.22], [0, 1]);
  const opacityBlessings = useTransform(unrollProgress, [0.18, 0.34], [0, 1]);
  const opacityFamily = useTransform(unrollProgress, [0.30, 0.46], [0, 1]);
  const opacityDivider = useTransform(unrollProgress, [0.42, 0.58], [0, 1]);
  const opacityNames = useTransform(unrollProgress, [0.52, 0.70], [0, 1]);
  const opacityLineage = useTransform(unrollProgress, [0.66, 0.84], [0, 1]);
  const opacityPill = useTransform(unrollProgress, [0.80, 0.96], [0, 1]);

  return (
    <div className={`relative w-full max-w-lg mx-auto px-2 sm:px-4 select-none ${className}`}>
      {/* 1. Fixed Upper Roller Rod (Anchored at Top) */}
      <ScrollRod position="top" className="relative z-30 -mb-2" />

      {/* 2. Paper Container & Descending Lower Roller Assembly */}
      <div className="relative w-full">
        {/* Paper Reveal Mask */}
        <motion.div
          style={{
            clipPath: prefersReducedMotion ? 'none' : clipBottom,
            willChange: 'clip-path'
          }}
          className="relative w-full bg-[#FDFBF7] text-center border-x-2 border-[#C3A56B]/40 shadow-[0_24px_50px_rgba(44,62,52,0.22)] rounded-xs overflow-hidden"
        >
          {/* Paper Texture and Ambient Warm Vignette */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40 -z-10"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 50%, rgba(195, 165, 107, 0.08) 0%, transparent 80%), radial-gradient(rgba(52, 74, 59, 0.03) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 24px 24px'
            }}
          />

          {/* Outer Fine Golden Border Inset Matching Reference Card */}
          <div className="absolute inset-2 sm:inset-3 border border-[#C3A56B]/35 rounded-2xl pointer-events-none" />

          {/* Botanical Corner Sprig (Top-Right only, matching Reference Card) */}
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 pointer-events-none opacity-40 transform rotate-12 scale-85">
            <BotanicalCornerSprig className="w-14 h-14 sm:w-18 sm:h-18 text-[#A4B3A1]" />
          </div>

          {/* -------------------------------------------------------------
              AUTHENTIC INVITATION CONTENT (Stationary, Crisp, Undistorted)
              ------------------------------------------------------------- */}
          <div className="relative z-20 px-3 py-6 sm:px-7 sm:py-8 flex flex-col items-center">

            {/* SECTION A: Original T&S Floral Monogram Crest */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityMonogram }}
              className="mb-2 sm:mb-2.5 flex items-center justify-center"
            >
              <img
                src="/monogram_gold_transparent.png"
                alt="Tanishq and Shivangee Royal Crest"
                className="w-13 h-16 sm:w-16 sm:h-20 object-contain filter drop-shadow-xs"
                loading="eager"
              />
            </motion.div>

            {/* SECTION B: Ganesh Invocation & Auspicious Shlokas */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityBlessings }}
              className="space-y-1 mb-2 text-[#343F35]"
            >
              <p className="font-devanagari text-xs sm:text-[13px] text-[#A78343] font-semibold tracking-wide">
                ॥ श्री गणेशाय नमः ॥
              </p>
              <p className="font-devanagari text-[9.5px] sm:text-[11px] text-[#657968] tracking-normal max-w-md mx-auto leading-relaxed opacity-95">
                विघ्न हरण मंगल करण, गौरी पुत्र गणेश • प्रथम निमंत्रण आपको ब्रह्मा, विष्णु, महेश
              </p>
              <div className="font-devanagari text-[10.5px] sm:text-xs text-[#A78343] font-medium pt-0.5">
                ॥ शुभविवाह ॥
              </div>
            </motion.div>

            {/* SECTION C: Family & Grandparents Blessings */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityFamily }}
              className="max-w-xl mx-auto my-1 text-[#343F35] space-y-0.5 sm:space-y-1"
            >
              <p className="font-cormorant italic text-[11px] sm:text-[12.5px] text-[#657968]">
                With the divine blessings of
              </p>
              <p className="font-cormorant uppercase tracking-[0.2em] text-[10.5px] sm:text-[12px] font-semibold text-[#343F35]">
                SMT. SAROJ &amp; SHRI G.P. BALUAPURI
              </p>
              <p className="font-cormorant uppercase tracking-[0.2em] text-[10.5px] sm:text-[12px] font-semibold text-[#343F35]">
                SMT. RANJANA &amp; LATE SHRI LALIT MOHAN VERMA
              </p>
              <p className="font-cormorant italic text-[10.5px] sm:text-[12px] text-[#657968] pt-0.5">
                we invite you to celebrate the auspicious wedding of our beloved grandson
              </p>
            </motion.div>

            {/* SECTION D: Delicate Gold Diamond Star Ornament Matching Reference Card */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityDivider }}
              className="flex items-center justify-center gap-2.5 my-2 sm:my-2.5 select-none"
            >
              <div className="w-8 sm:w-14 h-[0.75px] bg-[#C3A56B]/50" />
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" className="text-[#C3A56B] shrink-0">
                <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" fill="currentColor" />
              </svg>
              <div className="w-8 sm:w-14 h-[0.75px] bg-[#C3A56B]/50" />
            </motion.div>

            {/* SECTION E: Couple Names Centerpiece in Pinyon Script Calligraphy Matching Reference Crop */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityNames }}
              className="my-0.5 sm:my-1 w-full flex items-center justify-center overflow-visible"
            >
              <h2
                style={{
                  fontFamily: "'Pinyon Script', cursive",
                  textRendering: 'optimizeLegibility'
                }}
                className="text-[clamp(2.1rem,6vw,2.9rem)] sm:text-[clamp(2.4rem,3.2vw,3.3rem)] leading-tight text-[#2D4A3E] font-normal whitespace-nowrap drop-shadow-xs inline-flex items-center justify-center tracking-normal select-none"
              >
                <span className="text-[#2D4A3E]">Tanishq</span>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontStyle: 'italic',
                    fontWeight: 300
                  }}
                  className="text-[0.62em] text-[#C3A56B] mx-1.5 sm:mx-3 inline-block select-none"
                >
                  &amp;
                </span>
                <span className="text-[#2D4A3E]">Shivangee</span>
              </h2>
            </motion.div>

            {/* SECTION F: Family Introduction / Lineage (Balanced Symmetrical Layout Matching Reference Card) */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityLineage }}
              className="w-full flex flex-row items-center justify-center gap-1 sm:gap-2.5 text-[7.5px] xs:text-[8.5px] sm:text-[10.5px] font-cormorant uppercase tracking-[0.08em] sm:tracking-[0.16em] text-[#657968] font-medium my-1.5 px-0.5"
            >
              <span className="text-right sm:text-center flex-1 leading-tight">
                SON OF DR. NIDHI &amp; MR. MANISH BALUAPURI
              </span>
              <span className="text-[#C3A56B] select-none shrink-0 px-0.5">•</span>
              <span className="text-left sm:text-center flex-1 leading-tight">
                DAUGHTER OF MRS. SHWETA &amp; MR. TARUN KUSHWAH
              </span>
            </motion.div>

            {/* SECTION G & H: Auspicious Date & Venue Capsule Badge (Single Symmetrical Row Matching Reference Card) */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityPill }}
              className="w-full max-w-md mt-2 px-2.5 py-1.5 sm:px-5 sm:py-2 rounded-full bg-[#EAE2D3]/90 border border-[#C3A56B]/40 text-[#343F35] shadow-2xs flex flex-row items-center justify-center gap-1.5 sm:gap-2.5 text-[8px] xs:text-[9px] sm:text-[11px] font-cormorant uppercase tracking-[0.08em] sm:tracking-[0.14em]"
            >
              <div className="flex items-center justify-center gap-1 font-medium shrink-0">
                <Calendar className="w-3 h-3 text-[#B48A43] shrink-0" />
                <span className="whitespace-nowrap">14TH – 15TH FEBRUARY 2027</span>
              </div>
              <span className="text-[#C3A56B] select-none shrink-0">•</span>
              <div className="flex items-center justify-center gap-1 font-medium shrink-0 text-center">
                <MapPin className="w-3 h-3 text-[#41584C] shrink-0" />
                <span className="whitespace-nowrap font-medium">
                  THE WATERSTONE RESORT, CHHINDWARA
                </span>
              </div>
            </motion.div>

          </div>
        </motion.div>

        {/* 3. Descending Lower Roller Rod:
            Rides precisely on the bottom edge of the revealed paper */}
        <motion.div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: prefersReducedMotion ? '100%' : rollerBottomY,
            transform: 'translateY(-50%)',
            willChange: 'top'
          }}
          className="z-30 pointer-events-auto -mt-1"
        >
          <ScrollRod position="bottom" />
        </motion.div>
      </div>
    </div>
  );
}
