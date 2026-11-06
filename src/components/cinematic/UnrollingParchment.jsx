import React from 'react';
import { motion, useTransform, useReducedMotion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { BotanicalCornerSprig, BotanicalDivider } from '../BespokeIcons';

/**
 * Bespoke Antique-Gold Scroll Roller Rod with Handcrafted Brass Finials
 * Physical 3D turned brass end caps, cylindrical metallic shaft, and specular gloss.
 */
export function ScrollRod({ position = 'top', className = '' }) {
  const isTop = position === 'top';

  return (
    <div className={`relative w-full flex items-center justify-center select-none z-30 ${className}`}>
      {/* 1. Left Ornate Turned-Brass Finial */}
      <div className="shrink-0 flex items-center -mr-1">
        {/* Outer spherical jewel tip */}
        <div
          className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded-full shadow-md"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #FFF6C7 0%, #D8B168 40%, #8C6226 80%, #4D3310 100%)',
            boxShadow: '0 2px 6px rgba(44, 62, 52, 0.35)'
          }}
        />
        {/* Disc collar */}
        <div
          className="w-1.5 h-5 sm:w-2 sm:h-6.5 rounded-xs"
          style={{
            background: 'linear-gradient(180deg, #4A3212 0%, #DFB76C 35%, #FFF6C7 50%, #C49C52 70%, #4A3212 100%)'
          }}
        />
        {/* Inner engraved ring */}
        <div
          className="w-1 h-4 sm:w-1.5 sm:h-5 rounded-xs"
          style={{
            background: 'linear-gradient(180deg, #6B491B 0%, #DFB76C 50%, #3D280E 100%)'
          }}
        />
      </div>

      {/* 2. Main Horizontal Cylindrical Gold Rod */}
      <div
        className="flex-1 h-3.5 sm:h-4.5 relative rounded-xs shadow-md overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #543914 0%, #A67C33 18%, #E5C37E 36%, #FFF8D4 50%, #C9A055 72%, #6E491A 90%, #3D260B 100%)',
          boxShadow: isTop
            ? '0 6px 16px rgba(44, 62, 52, 0.28), inset 0 -1px 2px rgba(0,0,0,0.4)'
            : '0 -6px 16px rgba(44, 62, 52, 0.28), inset 0 1px 2px rgba(0,0,0,0.4)'
        }}
      >
        {/* Specular longitudinal gloss highlight */}
        <div className="absolute top-[35%] inset-x-0 h-[1.5px] bg-white/75 pointer-events-none" />
      </div>

      {/* 3. Right Ornate Turned-Brass Finial */}
      <div className="shrink-0 flex items-center -ml-1">
        {/* Inner engraved ring */}
        <div
          className="w-1 h-4 sm:w-1.5 sm:h-5 rounded-xs"
          style={{
            background: 'linear-gradient(180deg, #6B491B 0%, #DFB76C 50%, #3D280E 100%)'
          }}
        />
        {/* Disc collar */}
        <div
          className="w-1.5 h-5 sm:w-2 sm:h-6.5 rounded-xs"
          style={{
            background: 'linear-gradient(180deg, #4A3212 0%, #DFB76C 35%, #FFF6C7 50%, #C49C52 70%, #4A3212 100%)'
          }}
        />
        {/* Outer spherical jewel tip */}
        <div
          className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded-full shadow-md"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #FFF6C7 0%, #D8B168 40%, #8C6226 80%, #4D3310 100%)',
            boxShadow: '0 2px 6px rgba(44, 62, 52, 0.35)'
          }}
        />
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
 * - Text printed stationary, fading in sequentially as uncovered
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
    <div className={`relative w-full max-w-xl mx-auto px-2 sm:px-4 select-none ${className}`}>
      {/* 1. Fixed Upper Roller Rod (Anchored at Top) */}
      <ScrollRod position="top" className="relative z-30 -mb-1.5" />

      {/* 2. Paper Container & Descending Lower Roller Assembly */}
      <div className="relative w-full">
        {/* Paper Reveal Mask */}
        <motion.div
          style={{
            clipPath: prefersReducedMotion ? 'none' : clipBottom,
            willChange: 'clip-path'
          }}
          className="relative w-full bg-[#FDFBF7] text-center border-x-2 border-[#C3A56B]/40 shadow-[0_24px_50px_rgba(44,62,52,0.18)] rounded-xs overflow-hidden"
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

          {/* Outer Fine Golden Border Inset */}
          <div className="absolute inset-2 sm:inset-3 border border-[#C3A56B]/30 rounded-xl pointer-events-none" />

          {/* Inner Delicate Thin Border with Notched Corners */}
          <div className="absolute inset-3.5 sm:inset-5 border border-[#C3A56B]/20 rounded-lg pointer-events-none" />

          {/* Botanical Corner Sprigs */}
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 pointer-events-none opacity-30 transform rotate-12 scale-80">
            <BotanicalCornerSprig className="w-16 h-16 sm:w-20 sm:h-20 text-[#A4B3A1]" />
          </div>
          <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 pointer-events-none opacity-30 transform -rotate-[165deg] scale-80">
            <BotanicalCornerSprig className="w-16 h-16 sm:w-20 sm:h-20 text-[#A4B3A1]" />
          </div>

          {/* -------------------------------------------------------------
              AUTHENTIC INVITATION CONTENT (Stationary, Crisp, Undistorted)
              ------------------------------------------------------------- */}
          <div className="relative z-20 px-3 py-6 sm:px-8 sm:py-9 flex flex-col items-center">

            {/* SECTION A: Original T&S Floral Monogram Crest */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityMonogram }}
              className="mb-2 sm:mb-3 flex items-center justify-center"
            >
              <img
                src="/monogram_gold_transparent.png"
                alt="Tanishq and Shivangee Royal Crest"
                className="w-14 h-18 sm:w-18 sm:h-22 object-contain filter drop-shadow-xs"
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
              <p className="font-devanagari text-[9.5px] sm:text-[11.5px] text-[#657968] tracking-normal max-w-md mx-auto leading-relaxed opacity-95">
                विघ्न हरण मंगल करण, गौरी पुत्र गणेश • प्रथम निमंत्रण आपको ब्रह्मा, विष्णु, महेश
              </p>
              <div className="font-devanagari text-[11px] sm:text-xs text-[#A78343] font-medium pt-0.5">
                ॥ शुभविवाह ॥
              </div>
            </motion.div>

            {/* SECTION C: Family & Grandparents Blessings */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityFamily }}
              className="max-w-xl mx-auto my-1.5 text-[#343F35] space-y-0.5 sm:space-y-1"
            >
              <p className="font-cormorant italic text-[11px] sm:text-[13px] text-[#657968]">
                With the divine blessings of
              </p>
              <p className="font-cormorant uppercase tracking-[0.2em] text-[11px] sm:text-[13px] font-semibold text-[#343F35]">
                SMT. SAROJ &amp; SHRI G.P. BALUAPURI
              </p>
              <p className="font-cormorant uppercase tracking-[0.2em] text-[11px] sm:text-[13px] font-semibold text-[#343F35]">
                SMT. RANJANA &amp; LATE SHRI LALIT MOHAN VERMA
              </p>
              <p className="font-cormorant italic text-[11px] sm:text-[13px] text-[#657968] pt-0.5">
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

            {/* SECTION E: Couple Names Centerpiece in Tangerine Calligraphy */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityNames }}
              className="my-1.5 sm:my-2"
            >
              <h2
                style={{
                  fontFamily: "'Tangerine', cursive",
                  fontWeight: 700,
                  textRendering: 'optimizeLegibility'
                }}
                className="text-[clamp(2.5rem,7.5vw,4.5rem)] leading-tight text-[#343F35] font-bold whitespace-nowrap drop-shadow-sm inline-flex items-center justify-center tracking-wide select-none"
              >
                <span className="text-[#343F35]">Tanishq</span>
                <span
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  className="italic font-light text-[0.45em] text-[#C3A56B] mx-1.5 sm:mx-3 inline-block select-none transform -translate-y-1"
                >
                  &amp;
                </span>
                <span className="text-[#343F35]">Shivangee</span>
              </h2>
            </motion.div>

            {/* SECTION F: Family Introduction / Lineage */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityLineage }}
              className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-4 text-[9.5px] sm:text-[11px] font-cormorant uppercase tracking-[0.2em] text-[#657968] font-medium my-1.5"
            >
              <span>SON OF DR. NIDHI &amp; MR. MANISH BALUAPURI</span>
              <span className="hidden sm:inline text-[#C3A56B] select-none">•</span>
              <span>DAUGHTER OF MRS. SHWETA &amp; MR. TARUN KUSHWAH</span>
            </motion.div>

            {/* SECTION G & H: Auspicious Date & Venue Capsule Badge */}
            <motion.div
              style={{ opacity: prefersReducedMotion ? 1 : opacityPill }}
              className="w-full max-w-lg mt-3 p-2 sm:px-5 sm:py-2 rounded-2xl sm:rounded-full bg-[#EAE2D3]/75 border border-[#C3A56B]/40 text-[#343F35] shadow-xs flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-4 text-[10.5px] sm:text-[11.5px] font-cormorant uppercase tracking-[0.16em]"
            >
              <div className="flex items-center justify-center gap-2 font-medium whitespace-nowrap">
                <Calendar className="w-3 h-3 text-[#B48A43] shrink-0" />
                <span>14TH – 15TH FEBRUARY 2027</span>
              </div>
              <span className="hidden sm:inline text-[#C3A56B] select-none">•</span>
              <div className="flex items-center justify-center gap-2 font-medium text-center">
                <MapPin className="w-3 h-3 text-[#41584C] shrink-0" />
                <span className="leading-tight font-medium">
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
          className="z-30 pointer-events-auto -mt-0.5"
        >
          <ScrollRod position="bottom" />
        </motion.div>
      </div>
    </div>
  );
}
