import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import ArtworkCanvas from './ArtworkCanvas';
import HangingLantern from './HangingLantern';
import CoupleNamesReveal from './CoupleNamesReveal';
import FallingPetals from './FallingPetals';
import UnrollingParchment from './UnrollingParchment';

/**
 * Segment 1: Master Pinned Cinematic Wedding Invitation Experience
 * Unified Scroll Architecture:
 * - Stage 1 (0.00 - 0.26): Floral opening with authentic vector couple, lanterns, petals, and centered full names reveal.
 * - Stage 2 (0.26 - 0.42): Names fade upward; compact closed parchment glides in from bottom into view.
 * - Stage 3 (0.42 - 0.84): Upper roller anchored; lower roller descends unrolling parchment from TOP TO BOTTOM.
 *   Stationary typography fades in sequentially as the lower roller passes each section. Zero text stretching.
 * - Stage 4 (0.84 - 1.00): Fully unrolled royal invitation in glorious reading state.
 * Fully reversible on scroll up, zero mobile gaps, zero unexpected jumps, rock-solid on iPhone and Android.
 */
export default function Segment1Hero() {
  const runwayRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Master scroll progress across the 320vh cinematic runway
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end']
  });

  // --------------------------------------------------------------------------
  // STAGE 1 & 2: Couple Full Names Reveal (Tanishq Baluapuri & Shivangee Kushwah)
  // --------------------------------------------------------------------------
  const namesOpacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.18, 0.26],
    prefersReducedMotion ? [1, 1, 1, 1] : [0.08, 1, 1, 0]
  );
  const namesY = useTransform(
    scrollYProgress,
    [0, 0.08, 0.26],
    prefersReducedMotion ? [0, 0, 0] : [10, 0, -28]
  );
  const namesDisplay = useTransform(
    scrollYProgress,
    (v) => (v >= 0.27 ? 'none' : 'flex')
  );

  // Lanterns subtle romantic parallax
  const lanternY = useTransform(scrollYProgress, [0, 0.4], [0, -35]);
  const lanternsOpacity = useTransform(scrollYProgress, [0, 0.5, 0.8], [1, 0.85, 0.4]);

  // --------------------------------------------------------------------------
  // STAGE 3: Compact Closed Parchment Entrance
  // --------------------------------------------------------------------------
  // Glides into position from below the viewport once names start fading [0.25 -> 0.40]
  const parchmentTranslateY = useTransform(
    scrollYProgress,
    [0.25, 0.40],
    prefersReducedMotion ? ['0vh', '0vh'] : ['115vh', '0vh']
  );

  // --------------------------------------------------------------------------
  // STAGE 4: Physical Top-Down Unrolling
  // --------------------------------------------------------------------------
  // Unrolls progressively from top to bottom once closed scroll is centered [0.42 -> 0.84]
  const unrollProgress = useTransform(
    scrollYProgress,
    [0.42, 0.84],
    prefersReducedMotion ? [1, 1] : [0, 1]
  );

  return (
    <div
      ref={runwayRef}
      className="relative w-full h-[320vh] bg-[#F0E3D4] select-none"
    >
      {/* =========================================================================
          STICKY MASTER STAGE (Pinned seamlessly across the 320vh runway)
          ========================================================================= */}
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex flex-col items-center justify-between">

        {/* -----------------------------------------------------------------------
            LAYER 0: Persistent Vector Artwork & Continuously Falling Petals
            ----------------------------------------------------------------------- */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <ArtworkCanvas artworkSrc="/artwork/wedding-couple-artwork.svg" />
          <FallingPetals count={22} />
        </div>

        {/* -----------------------------------------------------------------------
            LAYER 1: Traditional Hanging Brass Lanterns
            ----------------------------------------------------------------------- */}
        {/* Left Lantern */}
        <motion.div
          style={{ y: lanternY, opacity: lanternsOpacity }}
          className="absolute top-0 left-[2%] sm:left-[5%] md:left-[8%] z-20 pointer-events-none"
        >
          <HangingLantern
            chainLength={60}
            scale={0.82}
            swayDuration={5.8}
            swayAngle={1.3}
            swayDelay={0}
            glowIntensity={1}
          />
        </motion.div>

        {/* Right Lantern */}
        <motion.div
          style={{ y: lanternY, opacity: lanternsOpacity }}
          className="absolute top-0 right-[2.5%] sm:right-[6%] md:right-[9%] z-20 pointer-events-none"
        >
          <HangingLantern
            chainLength={75}
            scale={0.82}
            swayDuration={6.8}
            swayAngle={1.2}
            swayDelay={1.4}
            glowIntensity={0.92}
          />
        </motion.div>

        {/* -----------------------------------------------------------------------
            LAYER 2 (STAGE 1 & 2): Opening Hero Centerpiece (Couple Full Names)
            Positioned in the open upper-center expanse above the seated couple
            ----------------------------------------------------------------------- */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-between pt-4 pb-6 pointer-events-none">
          {/* Top spacing clearing top bar and lanterns */}
          <div className="w-full h-[15vh] sm:h-[18vh] shrink-0 pointer-events-none" />

          {/* Compositional Clearing: Large Couple Names positioned in the open expanse */}
          <motion.div
            style={{ display: namesDisplay }}
            className="w-full max-w-[280px] sm:max-w-4xl mx-auto flex flex-col items-center justify-center pointer-events-none z-20 transform -translate-x-3.5 sm:translate-x-0"
          >
            <CoupleNamesReveal
              y={namesY}
              opacity={namesOpacity}
            />
          </motion.div>

          {/* Lower Spacing: Generous clearing framing the bougainvillea and couple below */}
          <div className="w-full flex-1 min-h-[35vh] sm:min-h-[40vh] pointer-events-none" />
        </div>

        {/* -----------------------------------------------------------------------
            LAYER 3 (STAGE 3, 4, 5): Luxury Top-Down Unrolling Wedding Parchment
            Glides in closed from below viewport, then unrolls downward physically
            ----------------------------------------------------------------------- */}
        <motion.div
          style={{
            y: parchmentTranslateY
          }}
          className="absolute inset-x-0 top-0 bottom-0 z-30 flex flex-col items-center justify-start pt-14 sm:pt-16 pb-4 px-2 sm:px-4 pointer-events-none"
        >
          <div className="w-full max-w-xl mx-auto my-auto pointer-events-auto">
            <UnrollingParchment unrollProgress={unrollProgress} />
          </div>
        </motion.div>

      </div>
    </div>
  );
}
