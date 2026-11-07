import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle2, BookOpen } from 'lucide-react';
import { BotanicalDivider } from '../BespokeIcons';

/**
 * Single Countdown Digit Tile with Cross-Device Tabular Numerals
 * Uses Times New Roman and explicit bounding box to prevent layout shifts.
 */
function CountdownCard({ label, value, delay = 0 }) {
  const formatted = String(value).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center justify-center p-2.5 sm:p-4 rounded-2xl bg-[#F4EEE2] border border-[#C3A56B]/45 shadow-sm relative overflow-hidden min-w-0"
    >
      {/* Specular Top Hairline Accent */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-white/70 pointer-events-none" />

      {/* Numerical Digit Display */}
      <div className="h-9 sm:h-12 flex items-center justify-center relative overflow-hidden w-full">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl sm:text-4xl md:text-5xl font-bold font-times text-[#28382E] tabular-nums select-none tracking-tight leading-none inline-flex items-center justify-center py-0.5"
            style={{
              fontVariantNumeric: 'tabular-nums lining-nums',
              fontFeatureSettings: '"tnum" 1, "lnum" 1'
            }}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Unit Subtitle */}
      <span className="text-[8.5px] sm:text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#657968] mt-1 select-none">
        {label}
      </span>
    </motion.div>
  );
}

/**
 * Scene 3: Master Scroll-Controlled Wedding Countdown Section
 * Recreates the exact design language from the reference:
 * - Dynamic countdown to Sunday, 14 February 2027 09:00 AM IST (Asia/Kolkata)
 * - 4 Warm beige cards (DAYS, HOURS, MINS, SECS) with large Times New Roman tabular numbers
 * - Button 1: RSVP JOYFULLY (opens RSVP modal)
 * - Button 2: THE CELEBRATIONS (smoothly scrolls to the 3D Wedding Book)
 */
export default function WeddingCountdown({
  onOpenRsvp,
  onScrollToBook,
  opacity = 1,
  scale = 1,
  y = 0,
  className = ''
}) {
  const TARGET_TIMESTAMP = new Date('2027-02-14T09:00:00+05:30').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = Date.now();
      const distance = TARGET_TIMESTAMP - now;

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [TARGET_TIMESTAMP]);

  return (
    <motion.div
      style={{ opacity, scale, y }}
      className={`w-full max-w-lg mx-auto px-4 select-none ${className}`}
    >
      {/* Editorial Card Backing for 100% Contrast & Luxury Presentation */}
      <div className="relative bg-[#FCF9F2]/96 rounded-3xl p-5 sm:p-7 border border-[#C3A56B]/45 shadow-[0_20px_50px_rgba(20,30,22,0.22)] backdrop-blur-xs text-center">
        <div className="absolute inset-2 border border-[#C3A56B]/25 rounded-2xl pointer-events-none" />

        {/* Decorative Top Flourish */}
        <div className="flex items-center justify-center gap-2 mb-1.5 select-none">
          <Clock className="w-3.5 h-3.5 text-[#C3A56B]" />
          <span className="font-cormorant uppercase text-[10px] sm:text-xs tracking-[0.28em] text-[#A78343] font-semibold">
            Auspicious Muhurat
          </span>
        </div>

        {/* Main Section Heading */}
        <h3 className="font-cormorant text-2xl sm:text-3xl md:text-[2.2rem] font-bold text-[#28382E] tracking-tight leading-tight uppercase mb-1">
          Counting Down to the Shubh Vivah
        </h3>

        <p className="font-cormorant italic text-xs sm:text-sm text-[#55695A] mb-5 max-w-sm mx-auto">
          Anticipating the blessed moments of celebration in Chhindwara
        </p>

        {/* 4 Countdown Tile Cards */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-sm mx-auto mb-5">
          <CountdownCard label="DAYS" value={timeLeft.days} delay={0.05} />
          <CountdownCard label="HOURS" value={timeLeft.hours} delay={0.10} />
          <CountdownCard label="MINS" value={timeLeft.minutes} delay={0.15} />
          <CountdownCard label="SECS" value={timeLeft.seconds} delay={0.20} />
        </div>

        {/* Action Buttons: RSVP Joyfully & The Celebrations */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 max-w-sm mx-auto">
          <button
            type="button"
            onClick={onOpenRsvp}
            className="w-full sm:w-auto flex-1 py-2.5 px-4 rounded-full bg-[#28382E] text-[#FDFBF7] text-xs sm:text-[12.5px] font-cormorant uppercase tracking-[0.18em] font-semibold shadow-md hover:bg-[#18231B] transition-all cursor-pointer flex items-center justify-center gap-1.5 border border-[#C3A56B]/40"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#C3A56B]" />
            <span>RSVP Joyfully</span>
          </button>

          <button
            type="button"
            onClick={onScrollToBook}
            className="w-full sm:w-auto flex-1 py-2.5 px-4 rounded-full bg-[#FCF9F2] text-[#28382E] text-xs sm:text-[12.5px] font-cormorant uppercase tracking-[0.18em] font-semibold shadow-xs hover:bg-[#EAE2D3] transition-all cursor-pointer flex items-center justify-center gap-1.5 border border-[#C3A56B]/55"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#28382E]" />
            <span>The Celebrations</span>
          </button>
        </div>

        {/* Bottom Botanical Divider */}
        <div className="w-32 sm:w-40 mx-auto mt-4 opacity-60">
          <BotanicalDivider className="w-full text-[#C3A56B]" />
        </div>
      </div>
    </motion.div>
  );
}
