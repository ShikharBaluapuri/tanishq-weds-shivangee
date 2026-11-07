import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Clock,
  MapPin,
  Sparkles,
  CalendarPlus,
  Compass,
  Copy,
  Check,
  Phone,
  MessageCircle
} from 'lucide-react';
import {
  BotanicalDivider,
  BotanicalCornerSprig,
  GaneshaIcon,
  SacredLotus
} from '../BespokeIcons';

/**
 * Helper to generate Google Calendar URL
 */
function createGoogleCalendarUrl(event) {
  const base = 'https://calendar.google.com/calendar/render?action=TEMPLATE';
  const text = encodeURIComponent(event.title + ' • Tanishq & Shivangee Wedding');
  const details = encodeURIComponent(
    `${event.subtitle || ''}\nVenue: ${event.venue}\nTanishq weds Shivangee Celebrations.`
  );
  const location = encodeURIComponent(`${event.venue}, The Waterstone Resort, Chhindwara, MP`);
  const dates = `${event.calStart}/${event.calEnd}`;
  return `${base}&text=${text}&dates=${dates}&details=${details}&location=${location}`;
}

/**
 * Helper to download .ics calendar event
 */
function downloadIcs(event) {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Tanishq and Shivangee Wedding//EN',
    'BEGIN:VEVENT',
    `SUMMARY:${event.title} - Tanishq & Shivangee Wedding`,
    `DESCRIPTION:${event.subtitle || ''} | Venue: ${event.venue}`,
    `LOCATION:${event.venue}, The Waterstone Resort, Chhindwara, MP`,
    `DTSTART:${event.calStart}`,
    `DTEND:${event.calEnd}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', `${event.id}_invitation.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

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
    <div className="relative w-full h-full bg-[#FCF9F2] text-[#343F35] p-4 sm:p-7 flex flex-col items-center justify-center border-2 border-[#C3A56B]/40 rounded-l-2xl shadow-inner select-none overflow-hidden">
      <div className="absolute inset-2.5 border border-[#C3A56B]/25 rounded-xl pointer-events-none" />
      <div className="text-center max-w-xs space-y-2">
        <GaneshaIcon className="w-8 h-8 text-[#C3A56B] mx-auto" />
        <p className="font-devanagari text-xs text-[#A78343] font-semibold">
          ॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ॥
        </p>
        <p className="font-cormorant italic text-xs sm:text-sm text-[#657968] leading-relaxed">
          "Together with our families, we invite you to turn the pages and share in the joy of our wedding celebrations."
        </p>
        <div className="w-14 h-[0.75px] bg-[#C3A56B]/40 mx-auto" />
      </div>
    </div>
  );
}

/**
 * Day 1 Page: Jashn & Festivities (14 February 2027)
 * Authentic luxury stationery editorial layout inspired by genuine wedding invitation print.
 * Symmetrical, airy, gold hairline dividers, Devanagari invocation, zero blocky cards.
 */
function Day1Page() {
  const triggerHaldiSplash = (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    confetti({
      particleCount: 50,
      spread: 65,
      origin: { y: 0.65 },
      colors: ['#F9D949', '#F4A261', '#E76F51', '#C3A56B', '#FDFBF7'],
      shapes: ['circle'],
      scalar: 1.15
    });
  };

  const day1Events = [
    {
      id: 'ganesh-poojan',
      time: '10:00 AM',
      venue: 'The Waterstone Resort',
      title: 'Ganesh Poojan',
      shloka: '॥ श्री गणेशाय नमः ॥',
      desc: 'Invoking divine auspicious blessings for a prosperous union and joyful celebrations.',
      calStart: '20270214T043000Z',
      calEnd: '20270214T063000Z'
    },
    {
      id: 'haldi-carnival',
      time: '12:00 PM',
      venue: 'Poolside Courtyard',
      title: 'Rangrez Haldi Carnival',
      tagline: 'मेरे रंग में रंगने वाली...',
      desc: 'Haldi, Phool & Poolside festivities with vibrant music and traditional lunch.',
      isHaldi: true,
      calStart: '20270214T063000Z',
      calEnd: '20270214T103000Z'
    },
    {
      id: 'sham-e-sangeet',
      time: '6:00 PM',
      venue: 'The Garden Estate',
      title: 'Sham-e-Sangeet & Ring Ceremony',
      tagline: 'Will you be my Valentine...',
      desc: 'Ring Ceremony at 6:00 PM, followed by Aashish Vachan, dance performances, cocktails & dinner.',
      calStart: '20270214T123000Z',
      calEnd: '20270214T183000Z'
    }
  ];

  return (
    <div className="relative w-full h-full bg-[#FCF9F2] text-[#28382E] p-3 sm:p-5 flex flex-col justify-between border-2 border-[#C3A56B]/40 rounded-r-2xl shadow-[0_16px_40px_rgba(44,62,52,0.22)] overflow-y-auto select-none">
      {/* Paper texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(195,165,107,0.08) 0%, transparent 80%)',
          backgroundSize: '100% 100%'
        }}
      />
      {/* Fine Double Gold Border Inset */}
      <div className="absolute inset-1.5 sm:inset-2 border border-[#C3A56B]/30 rounded-xl pointer-events-none" />
      <div className="absolute inset-2.5 sm:inset-3 border border-[#C3A56B]/15 rounded-lg pointer-events-none" />

      {/* Corner Botanical Sprigs */}
      <div className="absolute top-2 right-2 pointer-events-none opacity-25 transform rotate-12 scale-65">
        <BotanicalCornerSprig className="w-10 h-10 text-[#C3A56B]" />
      </div>
      <div className="absolute bottom-2 left-2 pointer-events-none opacity-25 transform -rotate-[165deg] scale-65">
        <BotanicalCornerSprig className="w-10 h-10 text-[#C3A56B]" />
      </div>

      {/* Page Header — Luxury Editorial Styling */}
      <div className="relative z-10 text-center pt-0.5 pb-1">
        <span className="font-cormorant uppercase text-[8.5px] sm:text-[9.5px] tracking-[0.28em] text-[#8C6226] font-semibold block">
          CHAPTER I • 14TH FEBRUARY 2027
        </span>
        <h3 className="font-cormorant text-[1.35rem] sm:text-2xl font-bold text-[#28382E] tracking-tight mt-0.5 leading-tight">
          DAY 1 — JASHN
        </h3>
        <p className="font-devanagari text-[10px] sm:text-[11px] text-[#A78343] font-semibold mt-0.5">
          ॥ श्री गणेशाय नमः ॥
        </p>

        {/* Delicate Diamond Divider */}
        <div className="flex items-center justify-center gap-2 my-1 select-none">
          <div className="w-8 sm:w-12 h-[0.75px] bg-[#C3A56B]/40" />
          <span className="text-[#C3A56B] text-[9px]">✧</span>
          <div className="w-8 sm:w-12 h-[0.75px] bg-[#C3A56B]/40" />
        </div>
      </div>

      {/* Events Editorial Stack — Clean, Centered & Balanced */}
      <div className="relative z-10 space-y-2.5 my-auto py-0.5 px-1 sm:px-2">
        {day1Events.map((evt, idx) => (
          <div key={evt.id} className="text-center group">
            {/* Time & Venue Capsule Badge */}
            <div className="inline-flex items-center justify-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAE2D3]/60 border border-[#C3A56B]/30 text-[8.5px] sm:text-[9.5px] font-cormorant uppercase tracking-[0.16em] text-[#657968] font-semibold mb-0.5">
              <Clock className="w-2.5 h-2.5 text-[#8C6226] shrink-0" />
              <span>{evt.time}</span>
              <span className="text-[#C3A56B]">•</span>
              <MapPin className="w-2.5 h-2.5 text-[#41584C] shrink-0" />
              <span>{evt.venue}</span>
            </div>

            {/* Event Title */}
            <h4 className="font-cormorant text-[13.5px] sm:text-[15.5px] font-bold text-[#28382E] tracking-tight leading-snug">
              {evt.title}
            </h4>

            {/* Tagline / Poetry if available */}
            {evt.tagline && (
              <p className="font-devanagari text-[9.5px] sm:text-[10.5px] text-[#A78343] italic font-medium mt-0.5 leading-tight">
                {evt.tagline}
              </p>
            )}

            {/* Description */}
            <p className="font-cormorant text-[10px] sm:text-[11px] text-[#55695A] leading-tight max-w-sm mx-auto mt-0.5">
              {evt.desc}
            </p>

            {/* Action Links */}
            <div className="flex items-center justify-center gap-2 mt-1">
              {evt.isHaldi && (
                <button
                  type="button"
                  onClick={triggerHaldiSplash}
                  className="px-2 py-0.5 rounded-full bg-[#C3A56B]/15 border border-[#C3A56B]/40 text-[#8C6226] hover:bg-[#C3A56B]/25 text-[8.5px] sm:text-[9px] font-cormorant font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-all"
                >
                  <Sparkles className="w-2.5 h-2.5 text-[#A78343]" />
                  <span>Haldi Splash ✧</span>
                </button>
              )}
              <a
                href={createGoogleCalendarUrl(evt)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-0.5 rounded-full bg-[#28382E]/5 border border-[#28382E]/15 text-[#28382E] hover:bg-[#28382E]/10 text-[8.5px] sm:text-[9px] font-cormorant font-semibold uppercase tracking-wider flex items-center gap-1 transition-all"
              >
                <CalendarPlus className="w-2.5 h-2.5 text-[#8C6226]" />
                <span>Add to Calendar</span>
              </a>
            </div>

            {/* Hairline Divider between events */}
            {idx < day1Events.length - 1 && (
              <div className="w-16 sm:w-24 h-[0.5px] bg-[#C3A56B]/30 mx-auto mt-2" />
            )}
          </div>
        ))}
      </div>

      {/* Page Footer */}
      <div className="relative z-10 text-center pt-1 border-t border-[#C3A56B]/20">
        <span className="font-cormorant italic text-[9px] sm:text-[10px] text-[#657968]">
          Dress Code: Festive Grace for Haldi • Evening Glamour for Sangeet
        </span>
      </div>
    </div>
  );
}

/**
 * Day 2 Page: The Royal Wedding (15 February 2027)
 * Authentic luxury stationery editorial layout.
 */
function Day2Page() {
  const day2Events = [
    {
      id: 'barat-prasthan',
      time: '9:00 AM',
      venue: 'Hotel The Karan → The Waterstone',
      title: 'Barat Prasthan',
      tagline: '॥ बारात प्रस्थान ॥',
      desc: 'Royal groom procession with traditional dhol beats and joyous celebrations.',
      calStart: '20270215T033000Z',
      calEnd: '20270215T043000Z'
    },
    {
      id: 'varmala-phere',
      time: '10:00 AM',
      venue: 'The Deck – Lake Side',
      title: 'Varmala & Vedic Phere',
      tagline: '॥ वरमाला एवं पवित्र फेरे ॥',
      desc: 'Sacred wedding ceremonies by the water’s edge, followed by the eternal seven vows.',
      calStart: '20270215T043000Z',
      calEnd: '20270215T073000Z'
    },
    {
      id: 'sajan-goth',
      time: '1:00 PM Onwards',
      venue: 'The Hut – Garden Estate',
      title: 'Sajan Goth — Rajbhog Lunch',
      tagline: '॥ साजन गोठ — स्नेह भोज ॥',
      desc: 'Celebratory royal banquet welcoming family and honoring our cherished guests.',
      calStart: '20270215T073000Z',
      calEnd: '20270215T103000Z'
    }
  ];

  return (
    <div className="relative w-full h-full bg-[#FCF9F2] text-[#28382E] p-3 sm:p-5 flex flex-col justify-between border-2 border-[#C3A56B]/40 rounded-r-2xl shadow-[0_16px_40px_rgba(44,62,52,0.22)] overflow-y-auto select-none">
      {/* Paper texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(195,165,107,0.08) 0%, transparent 80%)',
          backgroundSize: '100% 100%'
        }}
      />
      {/* Fine Double Gold Border Inset */}
      <div className="absolute inset-1.5 sm:inset-2 border border-[#C3A56B]/30 rounded-xl pointer-events-none" />
      <div className="absolute inset-2.5 sm:inset-3 border border-[#C3A56B]/15 rounded-lg pointer-events-none" />

      {/* Corner Botanical Sprigs */}
      <div className="absolute top-2 right-2 pointer-events-none opacity-25 transform rotate-12 scale-65">
        <BotanicalCornerSprig className="w-10 h-10 text-[#C3A56B]" />
      </div>
      <div className="absolute bottom-2 left-2 pointer-events-none opacity-25 transform -rotate-[165deg] scale-65">
        <BotanicalCornerSprig className="w-10 h-10 text-[#C3A56B]" />
      </div>

      {/* Page Header */}
      <div className="relative z-10 text-center pt-0.5 pb-1">
        <span className="font-cormorant uppercase text-[8.5px] sm:text-[9.5px] tracking-[0.28em] text-[#8C6226] font-semibold block">
          CHAPTER II • 15TH FEBRUARY 2027
        </span>
        <h3 className="font-cormorant text-[1.35rem] sm:text-2xl font-bold text-[#28382E] tracking-tight mt-0.5 leading-tight">
          DAY 2 — THE WEDDING
        </h3>
        <p className="font-devanagari text-[10px] sm:text-[11px] text-[#A78343] font-semibold mt-0.5">
          ॥ शुभविवाह एवं पाणिग्रहण संस्कार ॥
        </p>

        {/* Delicate Diamond Divider */}
        <div className="flex items-center justify-center gap-2 my-1 select-none">
          <div className="w-8 sm:w-12 h-[0.75px] bg-[#C3A56B]/40" />
          <span className="text-[#C3A56B] text-[9px]">✧</span>
          <div className="w-8 sm:w-12 h-[0.75px] bg-[#C3A56B]/40" />
        </div>
      </div>

      {/* Events Stack */}
      <div className="relative z-10 space-y-2.5 my-auto py-0.5 px-1 sm:px-2">
        {day2Events.map((evt, idx) => (
          <div key={evt.id} className="text-center group">
            {/* Time & Venue Capsule Badge */}
            <div className="inline-flex items-center justify-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAE2D3]/60 border border-[#C3A56B]/30 text-[8.5px] sm:text-[9.5px] font-cormorant uppercase tracking-[0.16em] text-[#657968] font-semibold mb-0.5">
              <Clock className="w-2.5 h-2.5 text-[#8C6226] shrink-0" />
              <span>{evt.time}</span>
              <span className="text-[#C3A56B]">•</span>
              <MapPin className="w-2.5 h-2.5 text-[#41584C] shrink-0" />
              <span>{evt.venue}</span>
            </div>

            {/* Event Title */}
            <h4 className="font-cormorant text-[13.5px] sm:text-[15.5px] font-bold text-[#28382E] tracking-tight leading-snug">
              {evt.title}
            </h4>

            {/* Tagline */}
            {evt.tagline && (
              <p className="font-devanagari text-[9.5px] sm:text-[10.5px] text-[#A78343] font-medium mt-0.5 leading-tight">
                {evt.tagline}
              </p>
            )}

            {/* Description */}
            <p className="font-cormorant text-[10px] sm:text-[11px] text-[#55695A] leading-tight max-w-sm mx-auto mt-0.5">
              {evt.desc}
            </p>

            {/* Action Links */}
            <div className="flex items-center justify-center gap-2 mt-1">
              <a
                href={createGoogleCalendarUrl(evt)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-0.5 rounded-full bg-[#28382E]/5 border border-[#28382E]/15 text-[#28382E] hover:bg-[#28382E]/10 text-[8.5px] sm:text-[9px] font-cormorant font-semibold uppercase tracking-wider flex items-center gap-1 transition-all"
              >
                <CalendarPlus className="w-2.5 h-2.5 text-[#8C6226]" />
                <span>Add to Calendar</span>
              </a>
              <button
                type="button"
                onClick={() => downloadIcs(evt)}
                className="px-2 py-0.5 rounded-full bg-white/70 border border-[#C3A56B]/35 text-[#8C6226] hover:bg-[#F4EEE2] text-[8.5px] sm:text-[9px] font-cormorant font-semibold uppercase tracking-wider cursor-pointer transition-all"
              >
                .ics
              </button>
            </div>

            {/* Hairline Divider */}
            {idx < day2Events.length - 1 && (
              <div className="w-16 sm:w-24 h-[0.5px] bg-[#C3A56B]/30 mx-auto mt-2" />
            )}
          </div>
        ))}
      </div>

      {/* Page Footer */}
      <div className="relative z-10 text-center pt-1 border-t border-[#C3A56B]/20">
        <span className="font-cormorant italic text-[9px] sm:text-[10px] text-[#657968]">
          Attire: Regal Pastels, Sherwanis &amp; Silk Lehengas
        </span>
      </div>
    </div>
  );
}

/**
 * Primary Venue Page: The Waterstone Resort
 * High-end editorial stationery style.
 */
function PrimaryVenuePage() {
  const [copied, setCopied] = useState(false);
  const address = 'Nagpur Road, Chhindwara, Madhya Pradesh 480001, India';
  const directionsUrl =
    'https://www.google.com/maps/dir/?api=1&destination=The+Waterstone+Resort+Nagpur+Road+Chhindwara+Madhya+Pradesh+480001';

  const copyAddress = () => {
    navigator.clipboard.writeText(`The Waterstone Resort, ${address}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="relative w-full h-full bg-[#FCF9F2] text-[#28382E] p-3 sm:p-5 flex flex-col justify-between border-2 border-[#C3A56B]/40 rounded-r-2xl shadow-[0_16px_40px_rgba(44,62,52,0.22)] overflow-y-auto select-none">
      {/* Paper texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(195,165,107,0.08) 0%, transparent 80%)',
          backgroundSize: '100% 100%'
        }}
      />
      {/* Fine Double Gold Border Inset */}
      <div className="absolute inset-1.5 sm:inset-2 border border-[#C3A56B]/30 rounded-xl pointer-events-none" />
      <div className="absolute inset-2.5 sm:inset-3 border border-[#C3A56B]/15 rounded-lg pointer-events-none" />

      {/* Corner Botanical Sprigs */}
      <div className="absolute top-2 right-2 pointer-events-none opacity-25 transform rotate-12 scale-65">
        <BotanicalCornerSprig className="w-10 h-10 text-[#C3A56B]" />
      </div>
      <div className="absolute bottom-2 left-2 pointer-events-none opacity-25 transform -rotate-[165deg] scale-65">
        <BotanicalCornerSprig className="w-10 h-10 text-[#C3A56B]" />
      </div>

      {/* Page Header */}
      <div className="relative z-10 text-center pt-0.5 pb-1">
        <span className="font-cormorant uppercase text-[8.5px] sm:text-[9.5px] tracking-[0.28em] text-[#8C6226] font-semibold block">
          PRIMARY WEDDING VENUE
        </span>
        <h3 className="font-cormorant text-[1.35rem] sm:text-2xl font-bold text-[#28382E] tracking-tight mt-0.5 leading-tight">
          THE WATERSTONE RESORT
        </h3>
        <p className="font-cormorant text-[9.5px] sm:text-[10.5px] text-[#A78343] uppercase tracking-[0.18em] font-semibold mt-0.5">
          Chhindwara, Madhya Pradesh
        </p>

        {/* Delicate Diamond Divider */}
        <div className="flex items-center justify-center gap-2 my-1 select-none">
          <div className="w-8 sm:w-12 h-[0.75px] bg-[#C3A56B]/40" />
          <span className="text-[#C3A56B] text-[9px]">✧</span>
          <div className="w-8 sm:w-12 h-[0.75px] bg-[#C3A56B]/40" />
        </div>
      </div>

      {/* Editorial Venue Content */}
      <div className="relative z-10 space-y-2.5 my-auto py-1 px-1 sm:px-2 text-center">
        <p className="font-cormorant text-[11px] sm:text-[12px] text-[#55695A] leading-relaxed max-w-sm mx-auto">
          A serene lakeside sanctuary hosting all auspicious celebrations — from the vibrant Haldi carnival to the sacred Vedic nuptials.
        </p>

        {/* Celebration Zones */}
        <div className="space-y-1.5 py-1">
          <div className="inline-block px-3 py-1 rounded-xl bg-[#EAE2D3]/50 border border-[#C3A56B]/30 max-w-xs text-center">
            <span className="font-cormorant text-[11px] sm:text-xs font-bold text-[#28382E] block">
              The Deck – Lake Side
            </span>
            <span className="font-cormorant text-[9.5px] sm:text-[10px] text-[#657968]">
              Nuptial Mandap &amp; Sacred Vedic Phere
            </span>
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className="px-2.5 py-1 rounded-xl bg-[#EAE2D3]/50 border border-[#C3A56B]/30 text-center">
              <span className="font-cormorant text-[10.5px] sm:text-[11px] font-bold text-[#28382E] block">
                The Pool Side
              </span>
              <span className="font-cormorant text-[9px] text-[#657968]">
                Rangrez Haldi Carnival
              </span>
            </div>
            <div className="px-2.5 py-1 rounded-xl bg-[#EAE2D3]/50 border border-[#C3A56B]/30 text-center">
              <span className="font-cormorant text-[10.5px] sm:text-[11px] font-bold text-[#28382E] block">
                The Garden Estate
              </span>
              <span className="font-cormorant text-[9px] text-[#657968]">
                Sangeet &amp; Sajan Goth
              </span>
            </div>
          </div>
        </div>

        {/* Address Badge */}
        <div className="flex items-center justify-center gap-1.5 text-[9.5px] sm:text-[10.5px] font-cormorant text-[#55695A] max-w-xs mx-auto">
          <MapPin className="w-3 h-3 text-[#41584C] shrink-0" />
          <span>{address}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-2 pt-1">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 rounded-full bg-[#28382E] text-[#FDFBF7] text-[10px] font-cormorant uppercase tracking-[0.16em] font-semibold hover:bg-[#18231B] transition-all flex items-center justify-center gap-1.5 shadow-2xs"
          >
            <Compass className="w-3 h-3 text-[#C3A56B]" />
            <span>Get Directions</span>
          </a>
          <button
            type="button"
            onClick={copyAddress}
            className="px-3 py-1.5 rounded-full bg-white/80 border border-[#C3A56B]/45 text-[#28382E] text-[10px] font-cormorant uppercase tracking-[0.14em] font-semibold hover:bg-[#EAE2D3] transition-all flex items-center justify-center gap-1 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-[#41584C]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-[#8C6226]" />
                <span>Copy Address</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Page Footer */}
      <div className="relative z-10 text-center pt-1 border-t border-[#C3A56B]/20">
        <span className="font-cormorant italic text-[9px] sm:text-[10px] text-[#657968]">
          Main Celebration Sanctuary • Valet &amp; Guest Assistance Available
        </span>
      </div>
    </div>
  );
}

/**
 * Secondary Venue Page: Hotel The Karan
 * High-end editorial stationery style.
 */
function SecondaryVenuePage() {
  const [copied, setCopied] = useState(false);
  const address = 'Gram Sarra, Nagpur Road, Chandangaon, Chhindwara, Madhya Pradesh 480001';
  const directionsUrl = 'https://maps.app.goo.gl/bHtM2vUZE9Qa84XY6';

  const copyAddress = () => {
    navigator.clipboard.writeText(`Hotel The Karan, ${address}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="relative w-full h-full bg-[#FCF9F2] text-[#28382E] p-3 sm:p-5 flex flex-col justify-between border-2 border-[#C3A56B]/40 rounded-r-2xl shadow-[0_16px_40px_rgba(44,62,52,0.22)] overflow-y-auto select-none">
      {/* Paper texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(195,165,107,0.08) 0%, transparent 80%)',
          backgroundSize: '100% 100%'
        }}
      />
      {/* Fine Double Gold Border Inset */}
      <div className="absolute inset-1.5 sm:inset-2 border border-[#C3A56B]/30 rounded-xl pointer-events-none" />
      <div className="absolute inset-2.5 sm:inset-3 border border-[#C3A56B]/15 rounded-lg pointer-events-none" />

      {/* Corner Botanical Sprigs */}
      <div className="absolute top-2 right-2 pointer-events-none opacity-25 transform rotate-12 scale-65">
        <BotanicalCornerSprig className="w-10 h-10 text-[#C3A56B]" />
      </div>
      <div className="absolute bottom-2 left-2 pointer-events-none opacity-25 transform -rotate-[165deg] scale-65">
        <BotanicalCornerSprig className="w-10 h-10 text-[#C3A56B]" />
      </div>

      {/* Page Header */}
      <div className="relative z-10 text-center pt-0.5 pb-1">
        <span className="font-cormorant uppercase text-[8.5px] sm:text-[9.5px] tracking-[0.28em] text-[#8C6226] font-semibold block">
          GUEST HOSPITALITY &amp; RETREAT
        </span>
        <h3 className="font-cormorant text-[1.35rem] sm:text-2xl font-bold text-[#28382E] tracking-tight mt-0.5 leading-tight">
          HOTEL THE KARAN
        </h3>
        <p className="font-cormorant text-[9.5px] sm:text-[10.5px] text-[#A78343] uppercase tracking-[0.18em] font-semibold mt-0.5">
          Chandangaon, Chhindwara
        </p>

        {/* Delicate Diamond Divider */}
        <div className="flex items-center justify-center gap-2 my-1 select-none">
          <div className="w-8 sm:w-12 h-[0.75px] bg-[#C3A56B]/40" />
          <span className="text-[#C3A56B] text-[9px]">✧</span>
          <div className="w-8 sm:w-12 h-[0.75px] bg-[#C3A56B]/40" />
        </div>
      </div>

      {/* Editorial Hospitality Content */}
      <div className="relative z-10 space-y-2.5 my-auto py-1 px-1 sm:px-2 text-center">
        <p className="font-cormorant text-[11px] sm:text-[12px] text-[#55695A] leading-relaxed max-w-sm mx-auto">
          Dedicated luxury guest suites and welcoming accommodations for esteemed family and out-of-town attendees.
        </p>

        {/* Hospitality Features */}
        <div className="space-y-1.5 py-1">
          <div className="px-3 py-1 rounded-xl bg-[#EAE2D3]/50 border border-[#C3A56B]/30 max-w-xs mx-auto text-center">
            <span className="font-cormorant text-[11px] sm:text-xs font-bold text-[#28382E] block">
              Guest Reception &amp; Welcome Concierge
            </span>
            <span className="font-cormorant text-[9.5px] text-[#657968]">
              Check-in desk, refreshments &amp; luggage assistance
            </span>
          </div>

          <div className="px-3 py-1 rounded-xl bg-[#EAE2D3]/50 border border-[#C3A56B]/30 max-w-xs mx-auto text-center">
            <span className="font-cormorant text-[11px] sm:text-xs font-bold text-[#28382E] block">
              Scheduled Event Shuttles
            </span>
            <span className="font-cormorant text-[9.5px] text-[#657968]">
              Seamless transfers to &amp; from The Waterstone Resort
            </span>
          </div>
        </div>

        {/* Address Badge */}
        <div className="flex items-center justify-center gap-1.5 text-[9.5px] sm:text-[10.5px] font-cormorant text-[#55695A] max-w-xs mx-auto">
          <MapPin className="w-3 h-3 text-[#41584C] shrink-0" />
          <span>{address}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-2 pt-1">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 rounded-full bg-[#28382E] text-[#FDFBF7] text-[10px] font-cormorant uppercase tracking-[0.16em] font-semibold hover:bg-[#18231B] transition-all flex items-center justify-center gap-1.5 shadow-2xs"
          >
            <Compass className="w-3 h-3 text-[#C3A56B]" />
            <span>Get Directions</span>
          </a>
          <button
            type="button"
            onClick={copyAddress}
            className="px-3 py-1.5 rounded-full bg-white/80 border border-[#C3A56B]/45 text-[#28382E] text-[10px] font-cormorant uppercase tracking-[0.14em] font-semibold hover:bg-[#EAE2D3] transition-all flex items-center justify-center gap-1 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-[#41584C]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-[#8C6226]" />
                <span>Copy Address</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Page Footer */}
      <div className="relative z-10 text-center pt-1 border-t border-[#C3A56B]/20">
        <span className="font-cormorant italic text-[9px] sm:text-[10px] text-[#657968]">
          Guest Care, Family Hospitality &amp; Concierge Hub
        </span>
      </div>
    </div>
  );
}

/**
 * Traditional Book Spine Component
 */
function BookSpine() {
  return (
    <div
      className="absolute top-0 bottom-0 left-0 w-3 sm:w-4.5 z-40 rounded-l-md overflow-hidden pointer-events-none"
      style={{
        background:
          'linear-gradient(90deg, #0E1811 0%, #28382E 40%, #142118 80%, #080E0A 100%)',
        boxShadow: 'inset 0 0 6px rgba(0,0,0,0.6)'
      }}
    >
      <div className="absolute top-[18%] inset-x-0 h-[2px] bg-[#C3A56B]/75 shadow-xs" />
      <div className="absolute top-[38%] inset-x-0 h-[2px] bg-[#C3A56B]/75 shadow-xs" />
      <div className="absolute top-[62%] inset-x-0 h-[2px] bg-[#C3A56B]/75 shadow-xs" />
      <div className="absolute top-[82%] inset-x-0 h-[2px] bg-[#C3A56B]/75 shadow-xs" />
    </div>
  );
}

/**
 * Final Keepsake Welcome Cover (Image 5)
 * Pure, sacred conclusion to the cinematic experience:
 * - Heirloom Monogram Crest
 * - WITH LOVE & RESPECT
 * - Awaiting to Welcome You All
 * - Baluapuri Family & Verma Family
 * - Botanical Gold Flourish Divider
 * - Elegant luxury action buttons (RSVP Joyfully, Explore Classic Website, Replay Story)
 * STRICT REQUIREMENT: Image 6 (the 3 host contact cards) is completely removed from this cinematic flow.
 */
export function FinalWelcomeKeepsake({
  onOpenRsvp,
  onSwitchToClassic,
  onScrollToTop,
  className = ''
}) {
  return (
    <div className={`w-full max-w-md mx-auto px-4 text-center select-none ${className}`}>
      {/* Final Cover Card Presentation (Matching Image 5) */}
      <div className="relative bg-[#FCF9F2] rounded-3xl p-6 sm:p-9 border border-[#C3A56B]/50 shadow-[0_24px_55px_rgba(20,30,22,0.28)] flex flex-col items-center">
        {/* Double Gold Inset Frame */}
        <div className="absolute inset-2 sm:inset-3 border border-[#C3A56B]/30 rounded-2xl pointer-events-none" />
        <div className="absolute inset-3.5 sm:inset-4.5 border border-[#C3A56B]/15 rounded-xl pointer-events-none" />

        {/* Corner Botanical Sprigs */}
        <div className="absolute top-2.5 right-2.5 pointer-events-none opacity-30 transform rotate-12 scale-70">
          <BotanicalCornerSprig className="w-12 h-12 text-[#C3A56B]" />
        </div>
        <div className="absolute bottom-2.5 left-2.5 pointer-events-none opacity-30 transform -rotate-[165deg] scale-70">
          <BotanicalCornerSprig className="w-12 h-12 text-[#C3A56B]" />
        </div>

        {/* Monogram Heirloom Crest */}
        <div className="relative z-10 mb-2">
          <img
            src="/monogram_gold_transparent.png"
            alt="Tanishq and Shivangee Crest"
            className="w-14 h-18 sm:w-16 sm:h-20 object-contain filter drop-shadow-xs"
            loading="eager"
          />
        </div>

        {/* Auspicious Shloka */}
        <p className="relative z-10 font-devanagari text-xs sm:text-sm text-[#A78343] font-semibold mb-1">
          ॥ ॐ श्री गणेशाय नमः ॥
        </p>

        {/* Subtitle */}
        <span className="relative z-10 font-cormorant uppercase text-[10.5px] sm:text-xs tracking-[0.3em] text-[#657968] font-semibold">
          With Love &amp; Respect
        </span>

        {/* Grand Headline */}
        <h3 className="relative z-10 font-cormorant text-2xl sm:text-3.5xl font-normal text-[#28382E] mt-1.5 tracking-tight max-w-sm mx-auto leading-tight">
          Awaiting to Welcome You All
        </h3>

        {/* Families Line */}
        <div className="relative z-10 flex items-center justify-center flex-nowrap w-full max-w-sm mx-auto mt-3.5 sm:mt-4 px-2">
          <span className="font-cormorant font-bold text-[clamp(1.05rem,4.2vw,1.55rem)] text-[#28382E] whitespace-nowrap">
            Baluapuri Family
          </span>
          <span className="font-pinyon text-[clamp(1.35rem,5vw,2.1rem)] text-[#C3A56B] mx-2 sm:mx-3 shrink-0 select-none">
            &amp;
          </span>
          <span className="font-cormorant font-bold text-[clamp(1.05rem,4.2vw,1.55rem)] text-[#28382E] whitespace-nowrap">
            Verma Family
          </span>
        </div>

        {/* Botanical Divider */}
        <div className="relative z-10 w-full max-w-xs mx-auto my-3.5">
          <BotanicalDivider className="w-full text-[#C3A56B]" />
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

  // Dynamic page turn calibrations with generous reading dwell windows:
  // 1. Cover opening [0.72 -> 0.76], closing [0.975 -> 0.99]
  const coverRotateY = useTransform(
    scrollProgress,
    isMaster
      ? [0.72, 0.76, 0.975, 0.99]
      : [0.08, 0.22, 0.96, 1.00],
    prefersReducedMotion ? [0, -180, -180, 0] : [0, -180, -180, 0]
  );
  const coverZIndex = useTransform(coverRotateY, (deg) => (deg < -90 ? 1 : 40));

  // 2. Page 1 flip [0.80 -> 0.84] (Day 1 visible 0.76 -> 0.80)
  const page1RotateY = useTransform(
    scrollProgress,
    isMaster
      ? [0.80, 0.84]
      : [0.36, 0.48],
    prefersReducedMotion ? [0, -180] : [0, -180]
  );
  const page1ZIndex = useTransform(page1RotateY, (deg) => (deg < -90 ? 1 : 30));

  // 3. Page 2 flip [0.87 -> 0.90] (Day 2 visible 0.84 -> 0.87)
  const page2RotateY = useTransform(
    scrollProgress,
    isMaster
      ? [0.87, 0.90]
      : [0.62, 0.74],
    prefersReducedMotion ? [0, -180] : [0, -180]
  );
  const page2ZIndex = useTransform(page2RotateY, (deg) => (deg < -90 ? 1 : 20));

  // 4. Primary Venue flip [0.93 -> 0.955] (Primary Venue visible 0.90 -> 0.93; Secondary Venue visible 0.955 -> 0.975)
  const venue1RotateY = useTransform(
    scrollProgress,
    isMaster
      ? [0.93, 0.955]
      : [0.84, 0.92],
    prefersReducedMotion ? [0, -180] : [0, -180]
  );
  const venue1ZIndex = useTransform(venue1RotateY, (deg) => (deg < -90 ? 1 : 10));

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

          {/* LAYER 4 (BOTTOMMOST SHEET): Secondary Venue (Hotel The Karan) */}
          <div className="absolute inset-0 z-[5]">
            <SecondaryVenuePage />
          </div>

          {/* LAYER 3: Primary Venue Page (Flips to reveal Secondary Venue) */}
          <motion.div
            style={{
              transformOrigin: 'left center',
              rotateY: venue1RotateY,
              transformStyle: 'preserve-3d',
              zIndex: venue1ZIndex
            }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              <PrimaryVenuePage />
            </div>

            <div
              className="absolute inset-0 bg-[#FCF9F2] rounded-l-2xl border-2 border-[#C3A56B]/40 p-5 text-center flex flex-col items-center justify-center"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)'
              }}
            >
              <SacredLotus className="w-8 h-8 text-[#C3A56B] mb-2" />
              <p className="font-cormorant italic text-xs text-[#657968]">
                "May your presence grace our celebratory days."
              </p>
            </div>
          </motion.div>

          {/* LAYER 2: Day 2 Page (Flips to reveal Primary Venue) */}
          <motion.div
            style={{
              transformOrigin: 'left center',
              rotateY: page2RotateY,
              transformStyle: 'preserve-3d',
              zIndex: page2ZIndex
            }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              <Day2Page />
            </div>

            <div
              className="absolute inset-0 bg-[#FCF9F2] rounded-l-2xl border-2 border-[#C3A56B]/40 p-5 text-center flex flex-col items-center justify-center"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)'
              }}
            >
              <BotanicalDivider className="w-24 text-[#C3A56B] mb-2" />
              <p className="font-cormorant text-xs text-[#28382E] font-semibold uppercase tracking-wider">
                Wedding Celebrations
              </p>
            </div>
          </motion.div>

          {/* LAYER 1: Day 1 Page (Flips to reveal Day 2) */}
          <motion.div
            style={{
              transformOrigin: 'left center',
              rotateY: page1RotateY,
              transformStyle: 'preserve-3d',
              zIndex: page1ZIndex
            }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              <Day1Page />
            </div>

            <div
              className="absolute inset-0 bg-[#FCF9F2] rounded-l-2xl border-2 border-[#C3A56B]/40 p-5 text-center flex flex-col items-center justify-center"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)'
              }}
            >
              <p className="font-devanagari text-xs text-[#A78343] font-medium">
                ॥ वरमाला एवं पवित्र फेरे ॥
              </p>
            </div>
          </motion.div>

          {/* LAYER 0 (FRONT COVER): Lord Ganesha Line Art */}
          <motion.div
            style={{
              transformOrigin: 'left center',
              rotateY: coverRotateY,
              transformStyle: 'preserve-3d',
              zIndex: coverZIndex
            }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              <BookCoverFront />
            </div>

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
