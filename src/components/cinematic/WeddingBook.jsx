import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Sparkles
} from 'lucide-react';
import {
  BotanicalCornerSprig,
  SacredLotus
} from '../BespokeIcons';

/**
 * Traditional Book Hardcover Front Face
 * Features the minimalist Lord Ganesha line illustration stamped directly in gold foil
 * on royal forest-green leather (#142118) — with NO cream/white background box.
 * Simplistic & Sacred, with embossed gold title "THE CELEBRATIONS".
 */
function BookCoverFront() {
  return (
    <div className="relative w-full h-full bg-[#142118] text-[#FDFBF7] p-4 sm:p-7 flex flex-col items-center justify-between border-2 border-[#C3A56B]/70 rounded-r-2xl shadow-[0_24px_50px_rgba(20,30,22,0.6)] overflow-hidden select-none">
      {/* Leather Grain Texture */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(195,165,107,0.18) 0%, transparent 80%), radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 16px 16px'
        }}
      />

      {/* Embossed Double Gold Foil Frame */}
      <div className="absolute inset-2 sm:inset-2.5 border border-[#C3A56B]/50 rounded-xl pointer-events-none" />
      <div className="absolute inset-3.5 sm:inset-4 border border-[#C3A56B]/25 rounded-lg pointer-events-none" />

      {/* Corner Filigree Sprigs */}
      <div className="absolute top-2.5 right-2.5 pointer-events-none opacity-40 transform rotate-12 scale-70">
        <BotanicalCornerSprig className="w-12 h-12 text-[#C3A56B]" />
      </div>
      <div className="absolute bottom-2.5 left-2.5 pointer-events-none opacity-40 transform -rotate-[165deg] scale-70">
        <BotanicalCornerSprig className="w-12 h-12 text-[#C3A56B]" />
      </div>

      {/* Top Header Flourish */}
      <div className="relative z-10 pt-2 flex flex-col items-center">
        <div className="flex items-center gap-2 text-[#C3A56B]">
          <span className="w-6 h-[0.75px] bg-[#C3A56B]/60" />
          <span className="text-[10px]">✧</span>
          <span className="w-6 h-[0.75px] bg-[#C3A56B]/60" />
        </div>
      </div>

      {/* Sacred Centerpiece: Lord Ganesha Gold Foil Line Art (Direct on Dark Leather) */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto py-2">
        {/* Lord Ganesha Radiant Gold Line Illustration — Completely transparent background */}
        <div className="relative mb-3 flex items-center justify-center">
          <img
            src="/artwork/ganesh-gold-transparent.png"
            alt="Lord Ganesha Sacred Gold Line Art"
            className="w-24 h-24 sm:w-32 sm:h-32 object-contain filter drop-shadow-[0_2px_12px_rgba(195,165,107,0.35)]"
            loading="eager"
          />
        </div>

        {/* Embossed Gold Title: THE CELEBRATIONS */}
        <h2 className="font-cormorant text-2xl sm:text-3.5xl font-bold tracking-[0.16em] text-[#FDFBF7] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
          The Celebrations
        </h2>

        {/* Auspicious Shloka */}
        <p className="font-devanagari text-[10px] sm:text-[11px] text-[#C3A56B] mt-2 tracking-wide font-medium">
          ॥ श्री गणेशाय नमः ॥
        </p>
      </div>

      {/* Footer Minimalist Gold Star */}
      <div className="relative z-10 pb-2 flex items-center justify-center">
        <div className="flex items-center gap-2 text-[#C3A56B]/70">
          <span className="w-8 h-[0.75px] bg-[#C3A56B]/40" />
          <span className="text-[9px]">✧</span>
          <span className="w-8 h-[0.75px] bg-[#C3A56B]/40" />
        </div>
      </div>
    </div>
  );
}

/**
 * Traditional Book Cover Back Face (Inside Cover Paper)
 */
function BookCoverInside() {
  return (
    <div className="relative w-full h-full bg-[#FAF6F0] rounded-l-2xl border-2 border-[#C3A56B]/40 p-5 sm:p-7 flex flex-col items-center justify-between shadow-inner select-none">
      <div className="relative z-10 pt-4 flex flex-col items-center text-center">
        <p className="font-devanagari text-xs sm:text-sm text-[#A78343] font-semibold">
          ॥ ॐ श्री गणेशाय नमः ॥
        </p>
        <p className="font-cormorant text-[11px] sm:text-xs text-[#657968] tracking-widest uppercase mt-1">
          Auspicious Beginning
        </p>
      </div>

      <div className="relative z-10 my-auto text-center px-2">
        <SacredLotus className="w-10 h-10 text-[#C3A56B] mx-auto mb-3" />
        <p className="font-cormorant italic text-xs sm:text-sm text-[#343F35] leading-relaxed max-w-[260px]">
          "May the divine grace of Lord Ganesha bless this union with boundless joy, prosperity, and eternal harmony."
        </p>
      </div>

      <div className="relative z-10 pb-3 flex items-center gap-2 text-[#C3A56B]/60">
        <span className="w-6 h-[0.75px] bg-[#C3A56B]/40" />
        <span className="text-[9px]">❦</span>
        <span className="w-6 h-[0.75px] bg-[#C3A56B]/40" />
      </div>
    </div>
  );
}

/**
 * Day 1 — Jashn Page (Sunday, 14 February 2027)
 * High-fidelity integration of user-supplied 1.svg artwork
 * Fitted perfectly to book page geometry with left spine shadow and interactive Haldi Splash.
 */
function Day1Page() {
  const triggerHaldiSplash = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / window.innerWidth;
    const originY = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 50,
      spread: 60,
      startVelocity: 25,
      origin: { x: originX, y: originY },
      colors: ['#F5C518', '#E6A100', '#FFF3B0', '#C3A56B'],
      shapes: ['circle'],
      scalar: 1.2,
      disableForReducedMotion: true
    });
  };

  return (
    <div
      className="relative w-full h-full bg-[#FAF6F0] rounded-r-2xl overflow-hidden shadow-[0_16px_36px_rgba(20,30,22,0.35)] border-r-2 border-b border-t border-[#C3A56B]/40 flex items-center justify-center select-none"
      role="region"
      aria-label="Day 1 Itinerary — Jashn, Sunday 14 February 2027"
    >
      {/* Left Binding Spine Depth Shadow */}
      <div className="absolute top-0 bottom-0 left-0 w-6 bg-gradient-to-r from-black/25 via-black/10 to-transparent pointer-events-none z-10" />

      {/* High-Resolution SVG Itinerary Artwork */}
      <img
        src="/artwork/1.svg"
        alt="Day 1 — Jashn Wedding Itinerary: Ganesh Poojan, Rangrez Haldi Carnival, Sham-e-Sangeet"
        className="w-full h-full object-contain pointer-events-none select-none"
        loading="eager"
      />

      {/* Interactive Haldi Splash Overlay Button matching the HALDI SPLASH badge in 1.svg */}
      <button
        type="button"
        onClick={triggerHaldiSplash}
        className="absolute left-[28%] right-[28%] top-[54.5%] h-[4.5%] rounded-md cursor-pointer z-20 focus:outline-hidden hover:opacity-85 transition-opacity bg-transparent"
        title="Trigger Festive Haldi Splash"
        aria-label="Trigger Festive Haldi Splash Confetti"
      />

      {/* Screen-reader accessible transcript of 1.svg content */}
      <div className="sr-only">
        <h2>Day 1 — Jashn • Sunday, 14 February 2027</h2>
        <article>
          <h3>Ganesh Poojan, Mandap &amp; Mamera</h3>
          <p>9:00 AM Onwards • The Hut – Garden Estate</p>
          <p>Auspicious Vedic chants and family blessings.</p>
        </article>
        <article>
          <h3>Rangrez Haldi Carnival</h3>
          <p>12:00 PM Onwards • The Pool Side – Courtyard</p>
          <p>Haldi, Phool &amp; Pool party with a poolside feast.</p>
        </article>
        <article>
          <h3>Sham-e-Sangeet</h3>
          <p>6:00 PM Onwards • The Garden Estate</p>
          <p>Ring Ceremony at 6:00 PM with cocktails &amp; music.</p>
        </article>
        <p>Vibe: Festive Grace &amp; Evening Shimmer</p>
      </div>
    </div>
  );
}

/**
 * Day 2 — The Wedding Page (Monday, 15 February 2027)
 * High-fidelity integration of user-supplied 2.svg artwork
 * Fitted perfectly to book page geometry with left spine shadow.
 */
function Day2Page() {
  return (
    <div
      className="relative w-full h-full bg-[#FAF6F0] rounded-r-2xl overflow-hidden shadow-[0_16px_36px_rgba(20,30,22,0.35)] border-r-2 border-b border-t border-[#C3A56B]/40 flex items-center justify-center select-none"
      role="region"
      aria-label="Day 2 Itinerary — The Wedding, Monday 15 February 2027"
    >
      {/* Left Binding Spine Depth Shadow */}
      <div className="absolute top-0 bottom-0 left-0 w-6 bg-gradient-to-r from-black/25 via-black/10 to-transparent pointer-events-none z-10" />

      {/* High-Resolution SVG Itinerary Artwork */}
      <img
        src="/artwork/2.svg"
        alt="Day 2 — The Royal Wedding: Barat Prasthan, Varmala & Vedic Phere, Sajan Goth Rajbhog Lunch"
        className="w-full h-full object-contain pointer-events-none select-none"
        loading="eager"
      />

      {/* Screen-reader accessible transcript of 2.svg content */}
      <div className="sr-only">
        <h2>Day 2 — Wedding • Monday, 15 February 2027</h2>
        <article>
          <h3>The Royal Wedding (Shubh Vivah)</h3>
          <p>9:00 AM Onwards • The Deck – Lake side</p>
          <p>Barat Prasthan at 9:00 AM • Varmala aur Vedic Phere at 10:00 AM amidst the serene lakeside view.</p>
        </article>
        <article>
          <h3>Sajan Goth – The Rajbhog Lunch</h3>
          <p>6:00 PM Onwards • The Hut – Garden Estate</p>
          <p>A celebratory sit-down traditional banquet post Varmala &amp; Phere to cherish family togetherness.</p>
        </article>
        <p>Vibe: Festive Grace &amp; Evening Shimmer</p>
      </div>
    </div>
  );
}

/**
 * Book Spine Component
 */
function BookSpine() {
  return (
    <div
      className="absolute top-0 bottom-0 -left-3 w-5 sm:w-6 bg-gradient-to-r from-[#0C1510] via-[#1E2D25] to-[#2C3E34] rounded-l-md shadow-[inset_-2px_0_4px_rgba(0,0,0,0.6)] z-50 pointer-events-none border-y border-l border-[#C3A56B]/40"
      style={{
        transformStyle: 'preserve-3d',
        transform: 'translateZ(1px)'
      }}
    >
      {/* Embossed Gold Spine Ribs */}
      <div className="absolute top-[18%] inset-x-0.5 h-[2px] bg-gradient-to-r from-[#A78343] via-[#F5DF9E] to-[#A78343] opacity-80" />
      <div className="absolute top-[50%] inset-x-0.5 h-[2px] bg-gradient-to-r from-[#A78343] via-[#F5DF9E] to-[#A78343] opacity-80" />
      <div className="absolute top-[82%] inset-x-0.5 h-[2px] bg-gradient-to-r from-[#A78343] via-[#F5DF9E] to-[#A78343] opacity-80" />
    </div>
  );
}

/**
 * Final Welcome Keepsake Card Component
 * Exactly matching Image 5 / Reference Kept:
 * - "WITH LOVE & RESPECT"
 * - "Awaiting to Welcome You All"
 * - "Baluapuri Family & Verma Family"
 */
export function FinalWelcomeKeepsake({
  onOpenRsvp,
  onSwitchToClassic,
  onScrollToTop,
  className = ''
}) {
  return (
    <div
      className={`relative w-full max-w-[340px] sm:max-w-[420px] md:max-w-[460px] mx-auto select-none ${className}`}
    >
      <div className="relative w-full bg-[#FCF9F2] text-[#28382E] p-6 sm:p-8 rounded-2xl border-2 border-[#C3A56B]/60 shadow-[0_24px_60px_rgba(20,30,22,0.28)] flex flex-col items-center text-center overflow-hidden">
        {/* Subtle Paper Vignette & Gold Frame */}
        <div className="absolute inset-2 sm:inset-2.5 border border-[#C3A56B]/30 rounded-xl pointer-events-none" />
        <div className="absolute top-2 right-2 pointer-events-none opacity-40 transform rotate-12 scale-75">
          <BotanicalCornerSprig className="w-12 h-12 text-[#A4B3A1]" />
        </div>

        {/* Heirloom Gold TS Monogram Crest */}
        <div className="relative z-10 mb-3 flex items-center justify-center">
          <img
            src="/monogram_gold_transparent.png"
            alt="Tanishq and Shivangee Royal Monogram"
            className="w-16 h-18 sm:w-20 sm:h-22 object-contain filter drop-shadow-xs"
            loading="eager"
          />
        </div>

        {/* Traditional Sanskrit Shloka */}
        <p className="relative z-10 font-devanagari text-xs sm:text-sm text-[#A78343] font-semibold mb-1">
          ॥ मङ्गलम् भगवान विष्णुः मङ्गलम् गरुडध्वजः ॥
        </p>

        {/* WITH LOVE & RESPECT */}
        <p className="relative z-10 font-cormorant text-[11px] sm:text-xs text-[#657968] tracking-[0.22em] uppercase font-semibold mt-1">
          With Love &amp; Respect
        </p>

        {/* Elegant Gold Divider */}
        <div className="relative z-10 flex items-center justify-center gap-2 my-2.5">
          <span className="w-8 h-[0.75px] bg-[#C3A56B]/50" />
          <span className="text-[#C3A56B] text-[10px]">✧</span>
          <span className="w-8 h-[0.75px] bg-[#C3A56B]/50" />
        </div>

        {/* Awaiting to Welcome You All */}
        <h3 className="relative z-10 font-cormorant text-2xl sm:text-3xl text-[#203025] font-bold tracking-wide italic mb-2">
          Awaiting to Welcome You All
        </h3>

        {/* Baluapuri Family & Verma Family */}
        <div className="relative z-10 font-cormorant text-sm sm:text-base text-[#41584C] font-semibold tracking-wider mb-5">
          <p>Baluapuri Family</p>
          <span className="text-[#C3A56B] text-xs font-normal my-0.5 block">&amp;</span>
          <p>Verma Family</p>
        </div>

        {/* Luxury CTA Actions */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-2.5 w-full pt-1">
          {onOpenRsvp && (
            <button
              type="button"
              onClick={onOpenRsvp}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#344A3B] text-[#FDFBF7] text-xs font-cormorant uppercase tracking-[0.18em] font-semibold hover:bg-[#203025] hover:scale-102 transition-all shadow-sm border border-[#C3A56B]/40 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>RSVP Joyfully</span>
            </button>
          )}

          {onSwitchToClassic && (
            <button
              type="button"
              onClick={onSwitchToClassic}
              className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-white text-[#28382E] text-xs font-cormorant uppercase tracking-[0.16em] font-semibold border border-[#C3A56B]/40 hover:bg-[#F4EEE2] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Explore Website</span>
            </button>
          )}

          {onScrollToTop && (
            <button
              type="button"
              onClick={onScrollToTop}
              className="w-full sm:w-auto px-4 py-2.5 rounded-full bg-transparent text-[#657968] text-[11px] font-cormorant uppercase tracking-[0.16em] font-medium hover:text-[#28382E] transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>↑ Top</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Backwards-compatible alias for existing imports
export const FinalCoverAndConcierge = FinalWelcomeKeepsake;

/**
 * Master 3D Animated Wedding Book Component
 * Two-Page Structure:
 * - Closed Ganesh Ji Cover (0.72 - 0.76 opening, 0.945 - 0.975 closing)
 * - Day 1: 1.svg (rests 0.76 - 0.83; flips 0.83 - 0.87)
 * - Day 2: 2.svg (rests 0.87 - 0.945)
 * - Book Closes physically, transitioning smoothly into Final Welcome Cover!
 */
export default function WeddingBook({
  masterScrollProgress,
  className = ''
}) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress: internalScroll } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const scrollProgress = masterScrollProgress || internalScroll;
  const isMaster = Boolean(masterScrollProgress);

  // Dynamic 3D page turn calibrations with generous reading dwell windows:
  // 1. Cover opening [0.72 -> 0.76], closing [0.945 -> 0.975]
  const coverRotateY = useTransform(
    scrollProgress,
    isMaster
      ? [0.72, 0.76, 0.945, 0.975]
      : [0.08, 0.22, 0.90, 0.98],
    prefersReducedMotion ? [0, -180, -180, 0] : [0, -180, -180, 0]
  );
  const coverZIndex = useTransform(coverRotateY, (deg) => (deg < -90 ? 1 : 40));

  // 2. Page 1 flip [0.83 -> 0.87] (Day 1 visible 0.76 -> 0.83; Day 2 visible 0.87 -> 0.945)
  const page1RotateY = useTransform(
    scrollProgress,
    isMaster
      ? [0.83, 0.87]
      : [0.45, 0.58],
    prefersReducedMotion ? [0, -180] : [0, -180]
  );
  const page1ZIndex = useTransform(page1RotateY, (deg) => (deg < -90 ? 1 : 30));

  return (
    <div
      className={`relative w-full max-w-[340px] sm:max-w-[420px] md:max-w-[480px] h-[74vh] max-h-[580px] flex items-center justify-center select-none ${className}`}
    >
      {/* Perspective Book Container */}
      <div
        style={{
          perspective: '1800px',
          perspectiveOrigin: 'center center'
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        <div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Central Spine */}
          <BookSpine />

          {/* LAYER 2 (BOTTOM BASE SHEET): Day 2 Page (2.svg) */}
          <div className="absolute inset-0 z-[10]">
            <Day2Page />
          </div>

          {/* LAYER 1: Day 1 Page (1.svg) — Flips around spine to reveal Day 2 */}
          <motion.div
            style={{
              transformOrigin: 'left center',
              rotateY: page1RotateY,
              transformStyle: 'preserve-3d',
              zIndex: page1ZIndex
            }}
            className="absolute inset-0"
          >
            {/* Front Face: Day 1 (1.svg) */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              <Day1Page />
            </div>

            {/* Back Face: Auspicious Endpaper */}
            <div
              className="absolute inset-0 bg-[#FAF6F0] rounded-l-2xl border-l-2 border-b border-t border-[#C3A56B]/40 p-6 text-center flex flex-col items-center justify-center shadow-inner"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)'
              }}
            >
              <SacredLotus className="w-9 h-9 text-[#C3A56B] mb-2.5" />
              <p className="font-devanagari text-sm text-[#A78343] font-semibold tracking-wider">
                ॥ शुभविवाह एवं पाणिग्रहण संस्कार ॥
              </p>
              <p className="font-cormorant italic text-xs text-[#657968] mt-2">
                "Two souls united with Vedic hymns, vows, and sacred fire."
              </p>
            </div>
          </motion.div>

          {/* LAYER 0 (FRONT COVER): Lord Ganesha Gold Foil Leather */}
          <motion.div
            style={{
              transformOrigin: 'left center',
              rotateY: coverRotateY,
              transformStyle: 'preserve-3d',
              zIndex: coverZIndex
            }}
            className="absolute inset-0"
          >
            {/* Front Face: Lord Ganesha on green leather */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              <BookCoverFront />
            </div>

            {/* Back Face: Inside front cover endpaper */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)'
              }}
            >
              <BookCoverInside />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
