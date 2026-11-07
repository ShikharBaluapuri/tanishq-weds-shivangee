import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle2, ChevronDown } from 'lucide-react';
import { BotanicalDivider } from '../BespokeIcons';

/**
 * Single Countdown Digit Tile with Cross-Device Tabular Numerals
 * Uses Times New Roman and explicit bounding box to prevent layout shifts.
 */
function CountdownCard({ label, value, delay = 0 }) {
  const formatted = String(value).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center justify-center p-3 sm:p-5 rounded-2xl bg-[#EAE2D3]/85 border border-[#C3A56B]/40 shadow-sm relative overflow-hidden backdrop-blur-xs min-w-0"
    >
      {/* Specular Top Hairline Accent */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-white/50 pointer-events-none" />

      {/* Numerical Digit Display */}
      <div className="h-10 sm:h-14 flex items-center justify-center relative overflow-hidden w-full">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl sm:text-4xl md:text-5xl font-bold font-times text-[#343F35] tabular-nums select-none tracking-tight leading-none inline-flex items-center justify-center py-0.5"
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
      <span className="text-[9px] sm:text-[10.5px] font-sans font-medium tracking-[0.18em] uppercase text-[#657968] mt-1 select-none">
        {label}
      </span>
    </motion.div>
  );
}

/**
 * Scene 2: Cinematic Wedding Countdown Section
 * Recreates the exact design language from the reference screenshot:
 * - Dynamic countdown to Sunday, 14 February 2027 09:00 AM IST (Asia/Kolkata)
 * - 4 Warm beige cards (DAYS, HOURS, MINS, SECS) with large Times New Roman tabular numbers
 * - Button 1: RSVP JOYFULLY (opens RSVP modal)
 * - Button 2: THE CELEBRATIONS (smooth scrolls to the 3D Wedding Book)
 */
export default function WeddingCountdown({ onOpenRsvp, onScrollToBook }) {
  // Target: Sunday, February 14, 2027 09:00:00 IST (Ganesh Poojan & Festivities kickoff)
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

  const handleScrollToBook = () => {
    if (onScrollToBook) {
      onScrollToBook();
      return;
    }
    const target = document.getElementById('wedding-book');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="wedding-countdown"
      className="relative w-full py-16 sm:py-24 px-4 sm:px-6 bg-[#F0E3D4] overflow-hidden select-none"
    >
      {/* Delicate Ambient Vignette */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(195, 165, 107, 0.12) 0%, transparent 75%)'
        }}
      />

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center text-center">

        {/* Section Heading with Small Gold Clock */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-2 mb-2 text-[#657968]"
        >
          <Clock className="w-3.5 h-3.5 text-[#C3A56B] shrink-0" />
          <span className="font-cormorant uppercase text-[11px] sm:text-xs tracking-[0.25em] font-semibold">
            Counting Down to the Shubh Vivah
          </span>
        </motion.div>

        {/* Auspicious Tagline */}
        <motion.h3
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-cormorant text-2xl sm:text-3xl text-[#343F35] font-normal tracking-tight mb-6"
        >
          Until We Celebrate Together
        </motion.h3>

        {/* The 4 Countdown Cards Grid */}
        <div className="w-full grid grid-cols-4 gap-2 sm:gap-4 max-w-md sm:max-w-lg mb-8">
          <CountdownCard label="Days" value={timeLeft.days} delay={0.15} />
          <CountdownCard label="Hours" value={timeLeft.hours} delay={0.25} />
          <CountdownCard label="Mins" value={timeLeft.minutes} delay={0.35} />
          <CountdownCard label="Secs" value={timeLeft.seconds} delay={0.45} />
        </div>

        {/* Delicate Gold Divider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full max-w-xs mb-8"
        >
          <BotanicalDivider className="w-full text-[#C3A56B]" />
        </motion.div>

        {/* Action Buttons: RSVP JOYFULLY & THE CELEBRATIONS */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full max-w-md"
        >
          {/* Button 1: RSVP Joyfully */}
          <button
            type="button"
            onClick={onOpenRsvp}
            className="w-full sm:w-auto px-7 py-3 sm:px-8 sm:py-3.5 rounded-full bg-[#344A3B] hover:bg-[#25352A] text-[#FDFBF7] text-xs font-cormorant uppercase tracking-[0.18em] font-semibold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer border border-[#C3A56B]/30 active:scale-[0.98]"
          >
            <CheckCircle2 className="w-4 h-4 text-[#C3A56B] shrink-0" />
            <span>RSVP Joyfully</span>
          </button>

          {/* Button 2: The Celebrations */}
          <button
            type="button"
            onClick={handleScrollToBook}
            className="w-full sm:w-auto px-7 py-3 sm:px-8 sm:py-3.5 rounded-full bg-[#FDFBF7] hover:bg-[#F5F0E5] text-[#343F35] text-xs font-cormorant uppercase tracking-[0.18em] font-semibold transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer border border-[#C3A56B]/50 active:scale-[0.98]"
          >
            <span>The Celebrations</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#C3A56B] shrink-0" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}

