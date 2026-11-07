import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BotanicalCornerSprig, HandDrawnArrow } from './BespokeIcons';
import { royalAudioEngine } from './AudioPlayer';
import { triggerFloralShower } from './FloralPetalsEngine';

export default function WaxSealPreloader({ onOpenInvitation, initialOpen = false }) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [isOpening, setIsOpening] = useState(false);
  const [sealReleased, setSealReleased] = useState(false);
  const [flapOpen, setFlapOpen] = useState(false);
  const [flapBehind, setFlapBehind] = useState(false);
  const [cardRising, setCardRising] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mediaQuery.matches);
      const listener = (e) => setPrefersReducedMotion(e.matches);
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, []);

  const handleSealClick = () => {
    if (isOpening || isOpen) return;
    setIsOpening(true);

    // 1. Soothing ambient flute & shehnai audio
    try {
      royalAudioEngine.start();
    } catch (e) {
      console.warn('Audio auto-start:', e);
    }

    // 2. Trigger romantic floral petal shower
    try {
      triggerFloralShower();
    } catch (e) {
      console.warn('Floral shower animation:', e);
    }

    // If reduced motion is requested, perform a refined simplified fade
    if (prefersReducedMotion) {
      setTimeout(() => {
        setIsOpen(true);
        if (onOpenInvitation) onOpenInvitation();
      }, 700);
      return;
    }

    // STAGE 3 — WAX SEAL RELEASE (0ms to 350ms):
    // Wax seal gently lifts upward and fades away
    setSealReleased(true);

    // STAGE 4 — ACTUAL ENVELOPE FLAP UNHOLDS (200ms to 950ms):
    // Triangular flap physically hinges and folds backward 180° in 3D
    setTimeout(() => {
      setFlapOpen(true);
    }, 200);

    // Coordinate stacking order: as flap swings past vertical (90° at ~550ms),
    // drop its z-index behind the envelope backplate
    setTimeout(() => {
      setFlapBehind(true);
    }, 550);

    // STAGE 5 — INVITATION CARD EMERGES (800ms to 1800ms):
    // Real invitation card visibly slides upward out of the front pocket
    setTimeout(() => {
      setCardRising(true);
    }, 800);

    // STAGE 6 — REVEAL INVITATION (2200ms to 2600ms):
    // Seamless dissolve transition into the royal wedding website
    setTimeout(() => {
      setIsOpen(true);
      if (onOpenInvitation) {
        onOpenInvitation();
      }
    }, 2200);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="botanical-envelope-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[70] h-[100dvh] max-h-[100dvh] w-screen overflow-hidden flex flex-col items-center justify-between py-2 sm:py-4 px-3 sm:px-6 bg-heritage-atmosphere select-none box-border"
        >
          {/* Background Ambient Glow & Paper Texture */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute inset-0 bg-paper-texture opacity-20" />
            <div className="absolute -top-32 -left-32 w-[34rem] h-[34rem] rounded-full bg-[#527060]/20 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 w-[34rem] h-[34rem] rounded-full bg-[#1B2821]/50 blur-3xl" />

            {/* Faint Botanical Corner Silhouettes */}
            <div className="absolute top-3 left-3 opacity-20 transform rotate-12 scale-75 sm:scale-90">
              <BotanicalCornerSprig className="w-32 h-32 sm:w-36 sm:h-36 text-[#A4B3A1]" />
            </div>
            <div className="absolute bottom-3 right-3 opacity-20 transform -rotate-[165deg] scale-75 sm:scale-90">
              <BotanicalCornerSprig className="w-32 h-32 sm:w-36 sm:h-36 text-[#A4B3A1]" />
            </div>
          </div>

          {/* 1. TOP TYPOGRAPHY GROUP (Culturally authentic & editorial) */}
          <motion.div 
            animate={cardRising ? { opacity: 0.35, y: -6 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 pt-1.5 sm:pt-3 text-center max-w-4xl mx-auto flex flex-col items-center flex-shrink-0"
          >
            {/* Sacred Hindi Invocation in Pure Devanagari */}
            <div className="flex items-center justify-center gap-2.5 mb-1 sm:mb-1.5">
              <span className="w-6 sm:w-10 h-[1px] bg-gradient-to-r from-transparent to-[#C3A56B]/70" />
              <h2 className="font-devanagari text-xs sm:text-base md:text-lg font-normal text-[#C3A56B] tracking-normal leading-relaxed drop-shadow-sm">
                ॥ श्री गणेशाय नमः ॥
              </h2>
              <span className="w-6 sm:w-10 h-[1px] bg-gradient-to-l from-transparent to-[#C3A56B]/70" />
            </div>

            {/* Editorial Eyebrow Subtitle */}
            <p className="font-cormorant uppercase text-[10px] sm:text-xs md:text-sm tracking-[0.35em] text-[#F5F0E5]/85 font-medium mb-0.5 sm:mb-1">
              Blessed Beginnings
            </p>

            {/* Romantic Calligraphic Couple Names */}
            <h1
              style={{ fontFamily: "'Tangerine', cursive", fontWeight: 700 }}
              className="text-[clamp(2.75rem,9.5vw,4.5rem)] sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.25rem] text-[#F5F0E5] font-bold leading-none drop-shadow-lg py-1 whitespace-nowrap tracking-wide inline-flex items-center justify-center"
            >
              Tanishq <span className="font-cormorant italic text-[clamp(1.75rem,6vw,2.75rem)] sm:text-3xl md:text-4xl lg:text-[3.5rem] text-[#C3A56B] mx-1.5 sm:mx-3 font-light">&amp;</span> Shivangee
            </h1>
          </motion.div>

          {/* 2. CENTER HERO ENVELOPE WITH 3D FLAP & EMERGING CARD */}
          <div className="relative z-10 my-auto w-[90vw] max-w-[440px] sm:max-w-[480px] aspect-[1.54/1] flex items-center justify-center flex-shrink-0">
            
            {/* Delicate Botanical Sprigs Draping over the envelope corners */}
            <div className="absolute -top-6 -right-6 sm:-top-8 sm:-right-8 z-30 pointer-events-none transform rotate-12 scale-90 sm:scale-105 drop-shadow-md">
              <BotanicalCornerSprig className="w-28 h-28 sm:w-36 sm:h-36" />
            </div>
            <div className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 z-30 pointer-events-none transform -rotate-[165deg] scale-90 sm:scale-105 drop-shadow-md">
              <BotanicalCornerSprig className="w-28 h-28 sm:w-36 sm:h-36" />
            </div>

            {/* 3D Envelope Stage Container (Perspective defined here, NO overflow-hidden so card and flap emerge freely) */}
            <div 
              style={{ perspective: '1200px' }}
              className="relative w-full h-full"
            >

              {/* LAYER 1: ENVELOPE BACKPLATE & INTERIOR LINING */}
              <div 
                className="absolute inset-0 rounded-2xl bg-[#E8DFD0] border border-[#C3A56B]/30 shadow-2xl overflow-hidden"
                style={{ zIndex: 5 }}
              >
                <div className="absolute inset-0 bg-[#EFE8DC]" />
                <div className="absolute inset-0 bg-paper-texture opacity-35 pointer-events-none" />
                <div className="absolute inset-0 shadow-inner pointer-events-none" />
              </div>

              {/* LAYER 2: TOP FLAP (3D Physical Hinge unfolding backward from 0° to -180°) */}
              <motion.div
                initial={false}
                animate={flapOpen ? { rotateX: -180 } : { rotateX: 0 }}
                transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  zIndex: flapBehind ? 2 : 25
                }}
                className="absolute top-0 inset-x-0 h-[56%] pointer-events-none"
              >
                {/* Front face of flap (pointing down when closed) */}
                <div 
                  className="absolute inset-0 w-full h-full"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <svg viewBox="0 0 100 56" preserveAspectRatio="none" className="w-full h-full drop-shadow-md">
                    <polygon
                      points="0,0 100,0 50,56"
                      fill="#EFE8DB"
                      stroke="rgba(195, 165, 107, 0.35)"
                      strokeWidth="0.8"
                    />
                    {/* Flap fold crease line */}
                    <line x1="0" y1="0" x2="100" y2="0" stroke="rgba(195,165,107,0.4)" strokeWidth="1" />
                  </svg>
                </div>

                {/* Back face of flap (revealed when unfolded backward) */}
                <div 
                  className="absolute inset-0 w-full h-full"
                  style={{ 
                    backfaceVisibility: 'hidden',
                    transform: 'rotateX(180deg)'
                  }}
                >
                  <svg viewBox="0 0 100 56" preserveAspectRatio="none" className="w-full h-full drop-shadow-sm">
                    <polygon
                      points="0,56 100,56 50,0"
                      fill="#EAE2D3"
                      stroke="rgba(195, 165, 107, 0.25)"
                      strokeWidth="0.8"
                    />
                  </svg>
                </div>
              </motion.div>

              {/* LAYER 3: RISING INVITATION CARD (Starts inside, emerges upward above envelope) */}
              <motion.div
                initial={{ y: '0%', scale: 0.98, opacity: 1 }}
                animate={cardRising 
                  ? { y: '-62%', scale: 1.03, opacity: 1 } 
                  : { y: '0%', scale: 0.98, opacity: 1 }
                }
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                style={{ zIndex: 12 }}
                className="absolute inset-x-3 sm:inset-x-4 top-2 bottom-2 rounded-xl bg-[#FDFBF7] border border-[#C3A56B]/45 shadow-xl text-center flex flex-col items-center justify-center p-2.5 sm:p-4 pointer-events-none drop-shadow-[0_15px_30px_rgba(30,45,37,0.28)]"
              >
                <div className="w-full h-full border border-[#C3A56B]/35 rounded-lg p-2 sm:p-3 flex flex-col items-center justify-center bg-paper-texture relative overflow-hidden">
                  {/* Fine gold corner accents on invitation card */}
                  <div className="absolute top-1 left-1 w-3 h-3 border-t border-l border-[#C3A56B]/60" />
                  <div className="absolute top-1 right-1 w-3 h-3 border-t border-r border-[#C3A56B]/60" />
                  <div className="absolute bottom-1 left-1 w-3 h-3 border-b border-l border-[#C3A56B]/60" />
                  <div className="absolute bottom-1 right-1 w-3 h-3 border-b border-r border-[#C3A56B]/60" />

                  <span className="font-devanagari text-[9px] sm:text-[10px] text-[#A78343] tracking-normal mb-0.5">
                    ॥ श्री गणेशाय नमः ॥
                  </span>
                  
                  {/* Monogram crest on card */}
                  <img
                    src="/monogram_gold_transparent.png"
                    alt="Tanishq &amp; Shivangee Crest"
                    className="w-9 h-12 sm:w-11 sm:h-15 object-contain my-0.5 drop-shadow-xs"
                  />
                  
                  <span
                    style={{ fontFamily: "'Tangerine', cursive", fontWeight: 700 }}
                    className="text-3xl sm:text-4xl md:text-5xl text-[#343F35] block leading-tight font-bold"
                  >
                    Tanishq &amp; Shivangee
                  </span>

                  <span className="font-cormorant italic text-[9px] sm:text-[11px] text-[#657968] mt-0.5">
                    cordially invite you to celebrate their wedding
                  </span>

                  <span className="font-cormorant uppercase text-[8px] sm:text-[10px] tracking-[0.25em] text-[#41584C] mt-1 font-semibold">
                    14th – 15th February 2027
                  </span>
                  <span className="font-cormorant text-[8px] sm:text-[10px] text-[#A78343] tracking-wider uppercase">
                    The Waterstone Resort • Chhindwara
                  </span>
                </div>
              </motion.div>

              {/* LAYER 4: ENVELOPE FRONT POCKET (Covers bottom of card; card emerges upward out of this pocket) */}
              <svg 
                viewBox="0 0 100 100" 
                preserveAspectRatio="none" 
                className="absolute inset-0 w-full h-full pointer-events-none rounded-2xl overflow-hidden"
                style={{ zIndex: 20 }}
              >
                {/* Left side pocket flap */}
                <polygon points="0,0 0,100 50,56" fill="#E4DBCB" opacity="0.98" />
                {/* Right side pocket flap */}
                <polygon points="100,0 100,100 50,56" fill="#DFD6C5" opacity="0.98" />
                {/* Bottom flap joining both sides */}
                <polygon points="0,100 100,100 50,56" fill="#E8DFD0" />
                
                {/* Subtle natural paper crease shadows & gold rim */}
                <line x1="0" y1="0" x2="50" y2="56" stroke="rgba(52,63,53,0.12)" strokeWidth="0.8" />
                <line x1="100" y1="0" x2="50" y2="56" stroke="rgba(52,63,53,0.12)" strokeWidth="0.8" />
                <line x1="0" y1="100" x2="50" y2="56" stroke="rgba(52,63,53,0.1)" strokeWidth="0.9" />
                <line x1="100" y1="100" x2="50" y2="56" stroke="rgba(52,63,53,0.1)" strokeWidth="0.9" />
              </svg>

              {/* LAYER 5: BESPOKE ANTIQUE GOLD WAX SEAL (Centered precisely at flap tip; releases and dissolves on click) */}
              <div
                style={{ zIndex: 35 }}
                className="absolute top-[56%] left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto flex items-center justify-center"
              >
                <AnimatePresence>
                  {!sealReleased && (
                    <motion.div 
                      initial={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ 
                        scale: 1.15, 
                        y: -12, 
                        opacity: 0, 
                        transition: { duration: 0.35, ease: 'easeOut' } 
                      }}
                      className="flex items-center justify-center"
                    >
                      <motion.button
                        onClick={handleSealClick}
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.94 }}
                        className="relative group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C3A56B]/60 rounded-full"
                        aria-label="Click to Open Wedding Invitation Envelope"
                      >
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 md:w-[4.6rem] md:h-[4.6rem] rounded-full flex items-center justify-center drop-shadow-[0_4px_14px_rgba(30,45,37,0.36)]">
                          <img
                            src="/wax_seal_custom.png"
                            alt="Tanishq &amp; Shivangee Custom Antique Gold Wax Seal"
                            className="w-full h-full object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:scale-105"
                          />

                          {/* Subtle delicate pulsing aura ring */}
                          <motion.div
                            animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.08, 0.45] }}
                            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute inset-0 -m-1 rounded-full border border-[#C3A56B]/50 pointer-events-none"
                          />
                        </div>
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>

          {/* 3. BOTTOM CALL-TO-ACTION & HAND-DRAWN ARROW */}
          <motion.div 
            animate={cardRising ? { opacity: 0.2, y: 6 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 pb-1.5 sm:pb-3 text-center flex flex-col items-center flex-shrink-0"
          >
            <div className="relative inline-flex items-center justify-center">
              <motion.button
                onClick={handleSealClick}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="font-cormorant uppercase text-xs sm:text-sm tracking-[0.25em] text-[#F5F0E5] hover:text-[#C3A56B] transition-colors py-1.5 px-5 sm:px-6 rounded-full border border-[#C3A56B]/40 bg-white/5 backdrop-blur-sm shadow-sm cursor-pointer"
              >
                Click to Open Invitation
              </motion.button>

              {/* Hand-drawn curved arrow pointing up at the seal */}
              <div className="absolute -right-8 sm:-right-11 bottom-0.5 pointer-events-none opacity-85">
                <HandDrawnArrow className="w-6 h-6 sm:w-8 sm:h-8 text-[#C3A56B]" />
              </div>
            </div>

            <p className="text-[9px] sm:text-[10px] font-sans tracking-widest uppercase text-[#F5F0E5]/65 mt-1">
              14th – 15th February 2027 • The Waterstone Resort, Chhindwara
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
