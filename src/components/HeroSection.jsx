import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Clock, ChevronDown, CheckCircle2, Sparkles } from 'lucide-react';
import { BotanicalDivider, BotanicalCornerSprig } from './BespokeIcons';

function CountdownTile({ label, value, delay }) {
  const formatted = String(value).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center justify-center p-2.5 sm:p-3.5 rounded-2xl bg-[#EAE2D3]/80 border border-[#C3A56B]/35 shadow-sm relative overflow-hidden backdrop-blur-xs min-w-0"
    >
      {/* Top subtle gloss highlight */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-white/40 pointer-events-none" />

      {/* Number container with height clipping for vertical roll */}
      <div className="h-9 sm:h-11 flex items-center justify-center relative overflow-hidden w-full">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: '100%', opacity: 0, filter: 'blur(2px)' }}
            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: '-100%', opacity: 0, filter: 'blur(2px)' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl sm:text-3xl font-bold font-times text-[#343F35] tabular-nums select-none tracking-tight leading-none inline-flex items-center justify-center py-0.5"
            style={{ fontVariantNumeric: 'tabular-nums lining-nums', fontFeatureSettings: '"tnum" 1, "lnum" 1' }}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>

      <span className="text-[8.5px] sm:text-[9.5px] font-sans font-medium tracking-[0.16em] uppercase text-[#657968] mt-0.5 select-none">
        {label}
      </span>
    </motion.div>
  );
}

export default function HeroSection({ onOpenRsvp, onScrollToItinerary, onEnterStoryMode }) {
  // Live countdown to Monday, February 15, 2027 09:00:00 IST (The Wedding Day)
  const TARGET_DATE = new Date('2027-02-15T09:00:00+05:30').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = TARGET_DATE - now;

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

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20 px-4 sm:px-6 bg-[#F5F0E5] overflow-hidden bg-paper-texture">
      {/* Background Soft Ambient Vignette */}
      <div className="absolute top-0 inset-x-0 h-72 bg-gradient-to-b from-[#EAE2D3]/70 to-transparent pointer-events-none" />

      {/* Main Luxury Printed Invitation Card */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-3xl bg-[#FDFBF7] rounded-3xl p-7 sm:p-14 text-center border border-[#C3A56B]/35 shadow-botanical overflow-hidden"
      >
        {/* Delicate Inner Stationery Border Frame */}
        <div className="absolute inset-3 sm:inset-4 border border-[#C3A56B]/20 rounded-2xl pointer-events-none" />

        {/* Faint Botanical Corner Sprigs */}
        <div className="absolute -top-6 -right-6 sm:-top-8 sm:-right-8 pointer-events-none opacity-25 transform rotate-12 scale-90">
          <BotanicalCornerSprig className="w-28 h-28 text-[#A4B3A1]" />
        </div>
        <div className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 pointer-events-none opacity-25 transform -rotate-[165deg] scale-90">
          <BotanicalCornerSprig className="w-28 h-28 text-[#A4B3A1]" />
        </div>

        {/* Custom Monogram Heirloom Crest */}
        <div className="flex flex-col items-center justify-center mb-4">
          <motion.img
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            src="/monogram_gold_transparent.png"
            alt="Tanishq &amp; Shivangee Royal Crest"
            className="w-16 h-20 sm:w-20 sm:h-24 object-contain filter drop-shadow-sm mb-2"
          />
          <motion.h3 
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-devanagari text-[#A78343] text-xs sm:text-sm tracking-normal font-normal"
          >
            ॥ श्री गणेशाय नमः ॥
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-devanagari text-[11px] sm:text-xs text-[#657968] tracking-normal mt-0.5 max-w-md mx-auto leading-relaxed opacity-90"
          >
            विघ्न हरण मंगल करण, गौरी पुत्र गणेश • प्रथम निमंत्रण आपको ब्रह्मा, विष्णु, महेश
          </motion.p>
          <motion.span 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-devanagari text-xs text-[#A78343] font-medium mt-1"
          >
            ॥ शुभविवाह ॥
          </motion.span>
        </div>

        {/* Grandparents & Blessings Lineage */}
        <div className="max-w-xl mx-auto my-3 text-[#343F35]">
          <p className="font-cormorant italic text-xs sm:text-sm text-[#657968]">
            With the divine blessings of
          </p>
          <p className="font-cormorant uppercase tracking-[0.2em] text-xs sm:text-sm font-semibold text-[#343F35] mt-0.5">
            Smt. Saroj &amp; Shri G.P. Baluapuri
          </p>
          <p className="font-cormorant uppercase tracking-[0.2em] text-xs sm:text-sm font-semibold text-[#343F35]">
            Smt. Ranjana &amp; Late Shri Lalit Mohan Verma
          </p>
          <p className="font-cormorant italic text-xs sm:text-sm text-[#657968] mt-1">
            we invite you to celebrate the auspicious wedding of our beloved grandson
          </p>
        </div>

        <BotanicalDivider className="w-full max-w-xs mx-auto my-4 text-[#C3A56B]" />

        {/* Couple's Names Centerpiece - Single Line Typography with Cinematic Reveal */}
        <div className="my-4 sm:my-6 space-y-2">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: "'Tangerine', cursive", fontWeight: 700 }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[6.25rem] text-[#343F35] font-bold leading-tight py-1 drop-shadow-sm whitespace-nowrap tracking-wide inline-flex items-center justify-center"
          >
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              Tanishq
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-cormorant italic text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#C3A56B] mx-1 sm:mx-3 font-light"
            >
              &amp;
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Shivangee
            </motion.span>
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-6 text-xs font-cormorant uppercase tracking-[0.2em] text-[#657968] pt-0.5"
          >
            <span>Son of Dr. Nidhi &amp; Mr. Manish Baluapuri</span>
            <span className="hidden sm:inline text-[#C3A56B]">•</span>
            <span>Daughter of Mrs. Shweta &amp; Mr. Tarun Kushwah</span>
          </motion.div>
        </div>

        {/* Auspicious Date & Venue Pill Badge */}
        <div className="w-full max-w-lg mx-auto my-5 p-3 sm:px-6 sm:py-2.5 rounded-2xl sm:rounded-full bg-[#EAE2D3]/60 border border-[#C3A56B]/35 text-[#343F35] shadow-sm flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm font-cormorant uppercase tracking-[0.16em] sm:tracking-[0.18em]">
          <div className="flex items-center justify-center gap-2 font-medium whitespace-nowrap">
            <Calendar className="w-3.5 h-3.5 text-[#C3A56B] shrink-0" />
            <span>14th – 15th February 2027</span>
          </div>
          <span className="hidden sm:inline text-[#C3A56B] select-none">•</span>
          <div className="flex items-center justify-center gap-2 font-medium text-center">
            <MapPin className="w-3.5 h-3.5 text-[#41584C] shrink-0" />
            <span className="leading-tight">The Waterstone Resort, Chhindwara</span>
          </div>
        </div>

        {/* Live Wedding Countdown in Warm Paper Cards */}
        <div className="mt-3 mb-7">
          <div className="text-[10px] sm:text-[11px] font-cormorant uppercase tracking-[0.25em] text-[#657968] font-semibold mb-3 flex items-center justify-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#C3A56B]" />
            <span>Counting Down to the Shubh Vivah</span>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xs sm:max-w-sm mx-auto">
            <CountdownTile label="Days" value={timeLeft.days} delay={0.4} />
            <CountdownTile label="Hours" value={timeLeft.hours} delay={0.48} />
            <CountdownTile label="Mins" value={timeLeft.minutes} delay={0.56} />
            <CountdownTile label="Secs" value={timeLeft.seconds} delay={0.64} />
          </div>
        </div>

        {/* Action Buttons: RSVP, Celebrations & Story Mode */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3.5 pt-1">
          {onEnterStoryMode && (
            <button
              onClick={onEnterStoryMode}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FCF9F2] to-[#F5EEDC] text-[#343F35] font-cormorant uppercase tracking-[0.18em] text-xs font-semibold border border-[#C3A56B]/60 hover:bg-[#EAE2D3] transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C3A56B]" />
              <span>Story Mode</span>
            </button>
          )}

          <button
            onClick={onOpenRsvp}
            className="w-full sm:w-auto px-7 py-2.5 rounded-full bg-[#41584C] text-[#F5F0E5] font-cormorant uppercase tracking-[0.18em] text-xs font-semibold shadow-md hover:bg-[#2C3E34] hover:scale-105 transition-all border border-[#C3A56B]/40 flex items-center justify-center gap-1.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#C3A56B]" />
            <span>RSVP Joyfully</span>
          </button>

          <button
            onClick={onScrollToItinerary}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-white text-[#343F35] font-cormorant uppercase tracking-[0.18em] text-xs font-semibold border border-[#C3A56B]/35 hover:bg-[#EAE2D3]/40 transition-all flex items-center justify-center gap-1.5"
          >
            <span>Celebrations</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#657968]" />
          </button>
        </div>
      </motion.div>

      {/* Gentle Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-8 flex flex-col items-center text-[#657968] text-xs cursor-pointer"
        onClick={onScrollToItinerary}
      >
        <span className="font-cormorant uppercase tracking-[0.2em] text-[11px]">Explore Itinerary</span>
        <ChevronDown className="w-4 h-4 mt-1 text-[#C3A56B]" />
      </motion.div>
    </section>
  );
}
