import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import ArtworkCanvas from './ArtworkCanvas';
import HangingLantern from './HangingLantern';
import CoupleNamesReveal from './CoupleNamesReveal';
import FallingPetals from './FallingPetals';
import UnrollingParchment from './UnrollingParchment';
import WeddingCountdown from './WeddingCountdown';
import WeddingBook, { FinalCoverAndConcierge } from './WeddingBook';
import AudioPlayer, { royalAudioEngine } from '../AudioPlayer';

/**
 * MASTER SINGLE-STAGE CINEMATIC WEDDING INVITATION
 * Orchestrates ONE continuous, full-screen, scroll-controlled wedding invitation world:
 * - Persistent SVG background: Untitled design.svg (810 x 1440 portrait wedding illustration)
 * - Persistent falling pink petals across all 18 milestones
 * - Scene 1 (0.00 - 0.22): Couple illustration, lanterns, petals, independent sequential Tangerine names reveal
 * - Scene 2 (0.23 - 0.53): Golden parchment enters from TOP, unrolls with thick ornate rollers, zero text stretching
 * - Scene 3 (0.54 - 0.70): Parchment fades out, Wedding Countdown fades in on same stage (Days/Hours/Mins/Secs + RSVP actions)
 * - Scene 4 (0.68 - 0.98): Countdown fades out, Traditional 3D Wedding Book materializes:
 *     - Initial cover features minimalist Lord Ganesha line illustration (media_1794030072046_a66fd2fe.png)
 *     - Cover opens in 3D around spine -> Day 1 (14 Feb) -> Page flip to Day 2 (15 Feb)
 *     - Page flip to Primary Venue (The Waterstone Resort) -> Secondary Venue (Hotel The Karan)
 *     - Book closes in 3D around spine
 * - Scene 5 (0.98 - 1.00): Final Welcome Composition & One-Tap Concierge Dock
 * Fully reversible on scroll up, zero mobile gaps, rock-solid on iPhone Safari & Android Chrome.
 */
export default function CinematicInvitation({ onSwitchToClassic, onOpenRsvp, isEnvelopeOpened = true }) {
  const masterRunwayRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll to top on mount
  useEffect(() => {
    document.title = 'Tanishq & Shivangee • Cinematic Wedding Invitation';
    window.scrollTo(0, 0);
  }, []);

  // Automatic Couple Names Reveal state (triggers on envelope open or scene readiness)
  const [isNamesRevealed, setIsNamesRevealed] = useState(isEnvelopeOpened);

  useEffect(() => {
    if (isEnvelopeOpened) {
      setIsNamesRevealed(true);
    }
  }, [isEnvelopeOpened]);

  // Single Master Window Scroll Progress (0.00 to 1.00)
  const { scrollYProgress } = useScroll();

  // If visitor begins scrolling before the automatic reveal finishes, gracefully resolve to fully visible
  useEffect(() => {
    const unsub = scrollYProgress.on('change', (latest) => {
      if (latest > 0.002) {
        setIsNamesRevealed(true);
      }
    });
    return () => unsub();
  }, [scrollYProgress]);

  // Ambient Music State Hook
  const [isPlayingMusic, setIsPlayingMusic] = useState(() => royalAudioEngine.isPlaying);

  useEffect(() => {
    const unsub = royalAudioEngine.subscribe(setIsPlayingMusic);
    return () => unsub();
  }, []);

  const handleToggleMusic = () => {
    royalAudioEngine.toggle();
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --------------------------------------------------------------------------
  // BACKGROUND ARTWORK & LANTERNS CONTROLS
  // --------------------------------------------------------------------------
  const bgScrimOpacity = useTransform(
    scrollYProgress,
    [0, 0.22, 0.32, 0.52, 0.58, 0.68, 0.74, 1.0],
    [0, 0, 0.32, 0.32, 0.22, 0.22, 0.26, 0.26]
  );

  const lanternY = useTransform(scrollYProgress, [0, 0.35], [0, -35]);
  const lanternsOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.6, 0.9],
    [1, 0.85, 0.5, 0.3]
  );

  // --------------------------------------------------------------------------
  // SCENE 1: AUTOMATIC SEQUENTIAL NAMES REVEAL & SCROLL TIMELINE (0.00 - 0.28)
  // Names are revealed automatically upon envelope open (at scroll 0.00).
  // They remain completely visible and centered until unrolling parchment enters (0.20 - 0.27).
  // --------------------------------------------------------------------------
  const namesContainerOpacity = useTransform(
    scrollYProgress,
    [0.20, 0.27],
    prefersReducedMotion ? [1, 0] : [1, 0]
  );
  const namesContainerY = useTransform(
    scrollYProgress,
    [0.20, 0.27],
    prefersReducedMotion ? [0, 0] : [0, -22]
  );
  const namesContainerDisplay = useTransform(
    scrollYProgress,
    (v) => (v >= 0.28 ? 'none' : 'flex')
  );

  // "SCROLL DOWN TO CONTINUE" indicator scroll-fade (fades out as scroll starts)
  const scrollPromptScrollOpacity = useTransform(
    scrollYProgress,
    [0, 0.02, 0.07],
    [1, 0.5, 0]
  );
  const scrollPromptDisplay = useTransform(
    scrollYProgress,
    (v) => (v >= 0.08 ? 'none' : 'flex')
  );

  // --------------------------------------------------------------------------
  // SCENE 2: PARCHMENT ENTERS FROM TOP & UNROLLS (0.23 - 0.57)
  // --------------------------------------------------------------------------
  const parchmentTranslateY = useTransform(
    scrollYProgress,
    [0.23, 0.31],
    prefersReducedMotion ? ['0vh', '0vh'] : ['-120vh', '0vh']
  );

  const parchmentUnroll = useTransform(
    scrollYProgress,
    [0.32, 0.48],
    prefersReducedMotion ? [1, 1] : [0, 1]
  );

  const parchmentOpacity = useTransform(
    scrollYProgress,
    [0.52, 0.57],
    prefersReducedMotion ? [1, 1] : [1, 0]
  );
  const parchmentScale = useTransform(
    scrollYProgress,
    [0.52, 0.57],
    prefersReducedMotion ? [1, 1] : [1, 0.94]
  );
  const parchmentDisplay = useTransform(
    scrollYProgress,
    (v) => (v < 0.22 || v >= 0.58 ? 'none' : 'flex')
  );

  // --------------------------------------------------------------------------
  // SCENE 3: WEDDING COUNTDOWN MORPH (0.53 - 0.70)
  // --------------------------------------------------------------------------
  const countdownOpacity = useTransform(
    scrollYProgress,
    [0.53, 0.57, 0.65, 0.69],
    prefersReducedMotion ? [1, 1, 1, 1] : [0, 1, 1, 0]
  );
  const countdownScale = useTransform(
    scrollYProgress,
    [0.53, 0.57, 0.65, 0.69],
    prefersReducedMotion ? [1, 1, 1, 1] : [0.94, 1, 1, 0.94]
  );
  const countdownY = useTransform(
    scrollYProgress,
    [0.53, 0.57, 0.65, 0.69],
    prefersReducedMotion ? [0, 0, 0, 0] : [20, 0, 0, -20]
  );
  const countdownDisplay = useTransform(
    scrollYProgress,
    (v) => (v < 0.52 || v >= 0.70 ? 'none' : 'flex')
  );

  const handleScrollToBook = () => {
    if (masterRunwayRef.current) {
      const runwayHeight = masterRunwayRef.current.offsetHeight;
      const targetY = (runwayHeight - window.innerHeight) * 0.74;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  // --------------------------------------------------------------------------
  // SCENE 4: 3D WEDDING BOOK (0.68 - 0.98)
  // --------------------------------------------------------------------------
  const bookOpacity = useTransform(
    scrollYProgress,
    [0.66, 0.70, 0.97, 0.985],
    prefersReducedMotion ? [1, 1, 1, 1] : [0, 1, 1, 0]
  );
  const bookScale = useTransform(
    scrollYProgress,
    [0.66, 0.70, 0.97, 0.985],
    prefersReducedMotion ? [1, 1, 1, 1] : [0.94, 1, 1, 0.94]
  );
  const bookDisplay = useTransform(
    scrollYProgress,
    (v) => (v < 0.65 || v >= 0.99 ? 'none' : 'flex')
  );

  // --------------------------------------------------------------------------
  // SCENE 5: FINAL WELCOME & ONE-TAP CONCIERGE DOCK (0.975 - 1.00)
  // --------------------------------------------------------------------------
  const finalWelcomeOpacity = useTransform(
    scrollYProgress,
    (v) => {
      if (prefersReducedMotion) return v >= 0.975 ? 1 : 0;
      if (v < 0.975) return 0;
      if (v >= 0.99) return 1;
      return (v - 0.975) / 0.015;
    }
  );
  const finalWelcomeScale = useTransform(
    scrollYProgress,
    (v) => {
      if (prefersReducedMotion) return 1;
      if (v < 0.975) return 0.96;
      if (v >= 0.99) return 1;
      return 0.96 + ((v - 0.975) / 0.015) * 0.04;
    }
  );
  const finalWelcomeDisplay = useTransform(
    scrollYProgress,
    (v) => (v < 0.975 ? 'none' : 'flex')
  );

  return (
    <div className="relative w-full bg-[#FDFBF7] text-[#343F35] overflow-x-clip selection:bg-[#B48A43]/20">
      
      {/* 1. Ambient Wedding Soundtrack Engine (Background audio element only) */}
      <AudioPlayer autoStart={true} mode="hidden" />

      {/* 2. Top Header Dock: Controls for Music and Classic Return */}
      <header className="fixed top-3.5 right-3.5 sm:top-5 sm:right-6 z-50 flex items-center gap-2 pointer-events-auto">
        {/* Sleek Music Toggle Pill */}
        <button
          type="button"
          onClick={handleToggleMusic}
          className="px-3 py-1.5 rounded-full bg-[#FDFBF7]/92 border border-[#B48A43]/40 text-[#343F35] text-[10.5px] sm:text-[11px] font-cormorant uppercase tracking-[0.16em] font-semibold hover:bg-[#344A3B] hover:text-[#FDFBF7] transition-all shadow-xs flex items-center gap-1.5 cursor-pointer backdrop-blur-md"
          title={isPlayingMusic ? 'Mute Wedding Music' : 'Play Wedding Music'}
          aria-label={isPlayingMusic ? 'Mute Wedding Music' : 'Play Wedding Music'}
        >
          {isPlayingMusic ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#B48A43]" />
              <span className="hidden sm:inline">Music</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#B48A43] animate-ping" />
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-[#657968]" />
              <span className="hidden sm:inline">Muted</span>
            </>
          )}
        </button>

        {/* Return to Classic View Pill */}
        {onSwitchToClassic && (
          <button
            type="button"
            onClick={onSwitchToClassic}
            className="px-3.5 py-1.5 rounded-full bg-[#FDFBF7]/92 border border-[#B48A43]/40 text-[#343F35] text-[10.5px] sm:text-[11px] font-cormorant uppercase tracking-[0.18em] font-semibold hover:bg-[#344A3B] hover:text-[#FDFBF7] transition-all shadow-xs flex items-center gap-1.5 cursor-pointer backdrop-blur-md"
          >
            <span>← Classic View</span>
          </button>
        )}
      </header>

      {/* 3. MASTER UNIFIED SCROLL RUNWAY (850vh smooth single journey) */}
      <div
        ref={masterRunwayRef}
        className="relative w-full h-[850vh] bg-[#FDFBF7] select-none"
      >
        {/* =====================================================================
            SINGLE PINNED STAGE (Pinned continuously across the entire runway)
            ===================================================================== */}
        <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex flex-col items-center justify-center">

          {/* -------------------------------------------------------------------
              LAYER 0: Persistent Base Artwork & Continuous Falling Petals
              ------------------------------------------------------------------- */}
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <ArtworkCanvas
              artworkSrc="/artwork/untitled-design.svg"
              scrimOpacity={bgScrimOpacity}
            />
            <FallingPetals count={22} />
          </div>

          {/* -------------------------------------------------------------------
              LAYER 1: Traditional Hanging Brass Lanterns
              ------------------------------------------------------------------- */}
          {/* Left Lantern */}
          <motion.div
            style={{ y: lanternY, opacity: lanternsOpacity }}
            className="absolute top-0 left-[2%] sm:left-[5%] md:left-[8%] z-15 pointer-events-none"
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
            className="absolute top-0 right-[2.5%] sm:right-[6%] md:right-[9%] z-15 pointer-events-none"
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

          {/* -------------------------------------------------------------------
              LAYER 2: SCENE 1 — INDEPENDENT SEQUENTIAL NAMES REVEAL
              Positioned in open expanse framing the seated couple below
              ------------------------------------------------------------------- */}
          <motion.div
            style={{
              opacity: namesContainerOpacity,
              y: namesContainerY,
              display: namesContainerDisplay
            }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-between pt-4 pb-6 pointer-events-none"
          >
            {/* Top spacing clearing top bar and lanterns */}
            <div className="w-full h-[14vh] sm:h-[18vh] shrink-0 pointer-events-none" />

            {/* Centered Names Calligraphy & Bespoke Scroll Down Indicator */}
            <div className="w-full max-w-[280px] sm:max-w-4xl mx-auto flex flex-col items-center justify-center pointer-events-none z-20 transform -translate-x-3 sm:translate-x-0">
              <CoupleNamesReveal
                isRevealed={isNamesRevealed}
                prefersReducedMotion={prefersReducedMotion}
              />

              {/* Refined Bespoke "SCROLL DOWN TO CONTINUE" Indicator */}
              <motion.div
                style={{
                  opacity: scrollPromptScrollOpacity,
                  display: scrollPromptDisplay
                }}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                animate={
                  isNamesRevealed || prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 6 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.85, delay: 1.6, ease: [0.16, 1, 0.3, 1] }
                }
                className="flex flex-col items-center justify-center gap-1.5 mt-3 sm:mt-5 select-none pointer-events-none"
              >
                <span className="font-cormorant text-[10px] sm:text-[11.5px] uppercase tracking-[0.24em] font-semibold text-[#8C734B] drop-shadow-[0_1px_4px_rgba(253,251,247,0.9)]">
                  SCROLL DOWN TO CONTINUE
                </span>
                <motion.svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  className="text-[#8C734B] drop-shadow-xs"
                  animate={prefersReducedMotion ? {} : { y: [0, 3, 0] }}
                  transition={
                    prefersReducedMotion
                      ? {}
                      : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                >
                  <path
                    d="M2.5 5L7 9.5L11.5 5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </motion.div>
            </div>

            {/* Lower Spacing framing couple */}
            <div className="w-full flex-1 min-h-[35vh] sm:min-h-[40vh] pointer-events-none" />
          </motion.div>

          {/* -------------------------------------------------------------------
              LAYER 3: SCENE 2 — GOLDEN PARCHMENT ENTERS FROM TOP & UNROLLS
              ------------------------------------------------------------------- */}
          <motion.div
            style={{
              y: parchmentTranslateY,
              opacity: parchmentOpacity,
              scale: parchmentScale,
              display: parchmentDisplay
            }}
            className="absolute inset-x-0 top-0 bottom-0 z-30 flex flex-col items-center justify-start pt-12 sm:pt-16 pb-4 px-2 sm:px-4 pointer-events-none"
          >
            <div className="w-full max-w-lg mx-auto my-auto pointer-events-auto">
              <UnrollingParchment unrollProgress={parchmentUnroll} />
            </div>
          </motion.div>

          {/* -------------------------------------------------------------------
              LAYER 4: SCENE 3 — WEDDING COUNTDOWN MORPH
              ------------------------------------------------------------------- */}
          <motion.div
            style={{
              opacity: countdownOpacity,
              scale: countdownScale,
              y: countdownY,
              display: countdownDisplay
            }}
            className="absolute inset-0 z-30 flex items-center justify-center p-4 pointer-events-auto"
          >
            <WeddingCountdown
              onOpenRsvp={onOpenRsvp}
              onScrollToBook={handleScrollToBook}
            />
          </motion.div>

          {/* -------------------------------------------------------------------
              LAYER 5: SCENE 4 — 3D WEDDING BOOK (Ganesh Ji Cover -> Page Flips)
              ------------------------------------------------------------------- */}
          <motion.div
            style={{
              opacity: bookOpacity,
              scale: bookScale,
              display: bookDisplay
            }}
            className="absolute inset-0 z-30 flex items-center justify-center p-3 sm:p-6 pointer-events-auto"
          >
            <WeddingBook masterScrollProgress={scrollYProgress} />
          </motion.div>

          {/* -------------------------------------------------------------------
              LAYER 6: SCENE 5 — FINAL WELCOME & ONE-TAP CONCIERGE DOCK
              ------------------------------------------------------------------- */}
          <motion.div
            style={{
              opacity: finalWelcomeOpacity,
              scale: finalWelcomeScale,
              display: finalWelcomeDisplay
            }}
            className="absolute inset-0 z-40 flex items-center justify-center p-3 sm:p-6 pointer-events-auto overflow-y-auto"
          >
            <FinalCoverAndConcierge
              onOpenRsvp={onOpenRsvp}
              onSwitchToClassic={onSwitchToClassic}
              onScrollToTop={handleScrollToTop}
            />
          </motion.div>

        </div>
      </div>
    </div>
  );
}
