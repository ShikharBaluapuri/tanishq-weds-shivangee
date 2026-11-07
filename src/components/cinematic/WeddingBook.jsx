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
 * Features the minimalist Lord Ganesha line illustration (media_1794030072046_a66fd2fe.png)
 * Solid opaque royal forest-green leather with embossed gold foil details
 */
function BookCoverFront() {
  return (
    <div className="relative w-full h-full bg-[#142118] text-[#FDFBF7] p-3.5 sm:p-6 flex flex-col items-center justify-between border-2 border-[#C3A56B]/70 rounded-r-2xl shadow-[0_24px_50px_rgba(20,30,22,0.6)] overflow-hidden select-none">
      {/* Leather Grain Texture */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(195,165,107,0.18) 0%, transparent 80%), radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 16px 16px'
        }}
      />

      {/* Embossed Gold Frames */}
      <div className="absolute inset-2 border border-[#C3A56B]/45 rounded-xl pointer-events-none" />
      <div className="absolute inset-3.5 border border-[#C3A56B]/25 rounded-lg pointer-events-none" />

      {/* Corner Filigree Sprigs */}
      <div className="absolute top-2.5 right-2.5 pointer-events-none opacity-40 transform rotate-12 scale-70">
        <BotanicalCornerSprig className="w-12 h-12 text-[#C3A56B]" />
      </div>
      <div className="absolute bottom-2.5 left-2.5 pointer-events-none opacity-40 transform -rotate-[165deg] scale-70">
        <BotanicalCornerSprig className="w-12 h-12 text-[#C3A56B]" />
      </div>

      {/* Top Header */}
      <div className="relative z-10 pt-1.5 flex flex-col items-center">
        <span className="font-cormorant uppercase text-[9px] sm:text-[10.5px] tracking-[0.3em] text-[#C3A56B] font-semibold">
          Shubh Vivah • Wedding Keepsake
        </span>
        <div className="w-12 h-[0.75px] bg-gradient-to-r from-transparent via-[#C3A56B]/70 to-transparent mt-1" />
      </div>

      {/* Centerpiece: Minimalist Lord Ganesha Line Illustration & Title */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto py-1">
        {/* Lord Ganesha Line Art Frame */}
        <div className="relative p-1.5 rounded-2xl bg-[#FCF9F2] border border-[#C3A56B]/60 shadow-md mb-2">
          <img
            src="/artwork/ganesh-cover-art.png"
            alt="Lord Ganesha Sacred Line Art"
            className="w-20 h-20 sm:w-26 sm:h-26 object-contain"
            loading="eager"
          />
        </div>

        {/* Embossed Gold Title */}
        <h2 className="font-cormorant text-2xl sm:text-3xl font-bold tracking-[0.14em] text-[#FDFBF7] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
          The Celebrations
        </h2>

        {/* Subtitle */}
        <p className="font-cormorant text-[10.5px] sm:text-xs tracking-[0.25em] text-[#C3A56B] uppercase font-semibold mt-0.5">
          Wedding Itinerary
        </p>

        {/* Auspicious Shloka */}
        <p className="font-devanagari text-[10px] sm:text-[11px] text-[#C3A56B]/95 mt-1.5 tracking-wide font-medium">
          ॥ श्री गणेशाय नमः • शुभविवाह महोत्सव ॥
        </p>
      </div>

      {/* Footer Dates */}
      <div className="relative z-10 pb-0.5 flex flex-col items-center text-center">
        <p className="font-cormorant text-[9.5px] sm:text-[10.5px] text-[#EAE2D3] tracking-[0.18em] uppercase font-medium">
          14th – 15th February 2027
        </p>
        <p className="font-cormorant text-[9px] sm:text-[9.5px] text-[#C3A56B] tracking-[0.14em] uppercase">
          The Waterstone Resort • Chhindwara
        </p>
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
 * Day 1 Page: Jashn (14 February 2027)
 */
function Day1Page() {
  const triggerHaldiSplash = (e) => {
    e.stopPropagation();
    confetti({
      particleCount: 40,
      spread: 65,
      origin: { y: 0.6 },
      colors: ['#C3A56B', '#FDFBF7', '#EAE2D3', '#657968', '#E2CA94', '#A76D6B'],
      shapes: ['circle'],
      scalar: 1.2
    });
  };

  const day1Events = [
    {
      id: 'ganesh-poojan',
      title: 'Ganesh Poojan, Mandap & Mamera',
      time: '9:00 AM Onwards',
      venue: 'The Hut – Garden Estate',
      subtitle: 'Auspicious Vedic chants and family blessings.',
      calStart: '20270214T033000Z',
      calEnd: '20270214T063000Z'
    },
    {
      id: 'haldi-carnival',
      title: 'Rangrez Haldi Carnival',
      time: '12:00 Noon Onwards',
      venue: 'The Pool Side – Courtyard',
      subtitle: 'Haldi, Phool & Pool party with poolside feast.',
      isHaldi: true,
      calStart: '20270214T063000Z',
      calEnd: '20270214T103000Z'
    },
    {
      id: 'sham-e-sangeet',
      title: 'Sham-e-Sangeet',
      time: '6:00 PM Onwards',
      venue: 'The Garden Estate',
      subtitle: 'Ring Ceremony at 6:00 PM with Cocktails & Music.',
      calStart: '20270214T123000Z',
      calEnd: '20270214T183000Z'
    }
  ];

  return (
    <div className="relative w-full h-full bg-[#FCF9F2] text-[#28382E] p-3 sm:p-5 flex flex-col justify-between border-2 border-[#C3A56B]/40 rounded-r-2xl shadow-[0_16px_40px_rgba(44,62,52,0.22)] overflow-y-auto select-none">
      <div className="absolute inset-1.5 border border-[#C3A56B]/25 rounded-xl pointer-events-none" />

      {/* Page Header */}
      <div className="relative z-10 text-center pt-0.5 pb-1 border-b border-[#C3A56B]/25">
        <span className="font-cormorant uppercase text-[9px] sm:text-[10px] tracking-[0.25em] text-[#657968] font-semibold">
          Day 1 Itinerary
        </span>
        <h3 className="font-cormorant text-xl sm:text-2xl font-bold text-[#28382E] tracking-tight">
          DAY 1 — JASHN
        </h3>
        <p className="font-cormorant text-[10px] sm:text-xs text-[#A78343] tracking-[0.16em] uppercase font-semibold">
          Sunday, 14 February 2027
        </p>
      </div>

      {/* Events List */}
      <div className="relative z-10 space-y-2 my-auto py-1">
        {day1Events.map((evt) => (
          <div
            key={evt.id}
            className="p-2 sm:p-2.5 rounded-xl bg-[#F4EEE2] border border-[#C3A56B]/30 hover:border-[#C3A56B]/50 transition-all text-left shadow-2xs"
          >
            <div className="flex items-center justify-between gap-1 mb-0.5">
              <span className="font-cormorant text-[12.5px] sm:text-[14.5px] font-bold text-[#28382E] leading-tight">
                {evt.title}
              </span>
              <div className="flex items-center gap-1 text-[9px] sm:text-[10px] font-sans font-medium text-[#28382E] bg-[#C3A56B]/20 px-1.5 py-0.5 rounded-full shrink-0">
                <Clock className="w-2.5 h-2.5 text-[#8C6226]" />
                <span>{evt.time}</span>
              </div>
            </div>

            <p className="font-cormorant text-[10.5px] sm:text-[11.5px] text-[#55695A] leading-tight mb-1">
              {evt.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-1 text-[9px] sm:text-[9.5px] text-[#55695A] pt-1 border-t border-[#C3A56B]/20">
              <span className="font-medium flex items-center gap-0.5">
                <MapPin className="w-2.5 h-2.5 text-[#41584C]" />
                {evt.venue}
              </span>

              <div className="flex items-center gap-2">
                {evt.isHaldi && (
                  <button
                    type="button"
                    onClick={triggerHaldiSplash}
                    className="text-[#996C25] hover:text-[#6E491A] font-semibold text-[9px] flex items-center gap-0.5 cursor-pointer underline"
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    Haldi Splash
                  </button>
                )}
                <a
                  href={createGoogleCalendarUrl(evt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#28382E] hover:text-[#18231B] font-semibold flex items-center gap-0.5"
                >
                  <CalendarPlus className="w-2.5 h-2.5 text-[#996C25]" />
                  Add Cal
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Page Footer */}
      <div className="relative z-10 text-center pt-1 border-t border-[#C3A56B]/20">
        <span className="font-cormorant italic text-[9.5px] sm:text-[10.5px] text-[#657968]">
          Dress Code: Festive Grace &amp; Evening Shimmer
        </span>
      </div>
    </div>
  );
}

/**
 * Day 2 Page: The Wedding (15 February 2027)
 */
function Day2Page() {
  const day2Events = [
    {
      id: 'the-royal-wedding',
      title: 'The Royal Wedding (Shubh Vivah)',
      time: '9:00 AM Onwards',
      venue: 'The Deck – Lake side',
      subtitle: 'Barat Prasthan at 9:00 AM • Varmala & Vedic Phere at 10:00 AM.',
      calStart: '20270215T033000Z',
      calEnd: '20270215T083000Z'
    },
    {
      id: 'sajan-goth',
      title: 'Sajan Goth – The Rajbhog Lunch',
      time: 'Post Varmala & Phere',
      venue: 'The Hut – Garden Estate',
      subtitle: 'A celebratory sit-down traditional banquet to cherish family togetherness.',
      calStart: '20270215T073000Z',
      calEnd: '20270215T110000Z'
    }
  ];

  return (
    <div className="relative w-full h-full bg-[#FCF9F2] text-[#28382E] p-3 sm:p-5 flex flex-col justify-between border-2 border-[#C3A56B]/40 rounded-r-2xl shadow-[0_16px_40px_rgba(44,62,52,0.22)] overflow-y-auto select-none">
      <div className="absolute inset-1.5 border border-[#C3A56B]/25 rounded-xl pointer-events-none" />

      {/* Page Header */}
      <div className="relative z-10 text-center pt-0.5 pb-1 border-b border-[#C3A56B]/25">
        <span className="font-cormorant uppercase text-[9px] sm:text-[10px] tracking-[0.25em] text-[#657968] font-semibold">
          Day 2 Itinerary
        </span>
        <h3 className="font-cormorant text-xl sm:text-2xl font-bold text-[#28382E] tracking-tight">
          DAY 2 — THE WEDDING
        </h3>
        <p className="font-cormorant text-[10px] sm:text-xs text-[#A78343] tracking-[0.16em] uppercase font-semibold">
          Monday, 15 February 2027
        </p>
        <p className="font-devanagari text-[10.5px] sm:text-xs text-[#A78343] mt-0.5">
          ॥ वरमाला एवं पवित्र फेरे ॥
        </p>
      </div>

      {/* Events List */}
      <div className="relative z-10 space-y-2.5 my-auto py-1">
        {day2Events.map((evt) => (
          <div
            key={evt.id}
            className="p-2 sm:p-2.5 rounded-xl bg-[#F4EEE2] border border-[#C3A56B]/30 hover:border-[#C3A56B]/50 transition-all text-left shadow-2xs"
          >
            <div className="flex items-center justify-between gap-1 mb-0.5">
              <span className="font-cormorant text-[13px] sm:text-base font-bold text-[#28382E] leading-tight">
                {evt.title}
              </span>
              <div className="flex items-center gap-1 text-[9px] sm:text-[10px] font-sans font-medium text-[#28382E] bg-[#C3A56B]/20 px-1.5 py-0.5 rounded-full shrink-0">
                <Clock className="w-2.5 h-2.5 text-[#8C6226]" />
                <span>{evt.time}</span>
              </div>
            </div>

            <p className="font-cormorant text-[10.5px] sm:text-xs text-[#55695A] leading-relaxed mb-1">
              {evt.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-1 text-[9px] sm:text-[9.5px] text-[#55695A] pt-1 border-t border-[#C3A56B]/20">
              <span className="font-medium flex items-center gap-0.5">
                <MapPin className="w-2.5 h-2.5 text-[#41584C]" />
                {evt.venue}
              </span>

              <div className="flex items-center gap-2">
                <a
                  href={createGoogleCalendarUrl(evt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#28382E] hover:text-[#18231B] font-semibold flex items-center gap-0.5"
                >
                  <CalendarPlus className="w-2.5 h-2.5 text-[#996C25]" />
                  Add Cal
                </a>
                <button
                  type="button"
                  onClick={() => downloadIcs(evt)}
                  className="text-[#996C25] hover:text-[#6E491A] font-semibold text-[9px] cursor-pointer"
                >
                  .ics
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Page Footer */}
      <div className="relative z-10 text-center pt-1 border-t border-[#C3A56B]/20">
        <span className="font-cormorant italic text-[9.5px] sm:text-[10.5px] text-[#657968]">
          Attire: Regal Pastels, Sherwanis &amp; Silk Lehengas
        </span>
      </div>
    </div>
  );
}

/**
 * Primary Venue Page: The Waterstone Resort
 */
function PrimaryVenuePage() {
  const [copied, setCopied] = useState(false);
  const address = 'Nagpur Road, Chhindwara, Madhya Pradesh, 480001, India';
  const directionsUrl =
    'https://www.google.com/maps/dir/?api=1&destination=The+Waterstone+Resort+Nagpur+Road+Chhindwara+Madhya+Pradesh+480001';

  const copyAddress = () => {
    navigator.clipboard.writeText(`The Waterstone Resort, ${address}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="relative w-full h-full bg-[#FCF9F2] text-[#28382E] p-3 sm:p-5 flex flex-col justify-between border-2 border-[#C3A56B]/40 rounded-r-2xl shadow-[0_16px_40px_rgba(44,62,52,0.22)] overflow-y-auto select-none">
      <div className="absolute inset-1.5 border border-[#C3A56B]/25 rounded-xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center pt-0.5 pb-1 border-b border-[#C3A56B]/25">
        <span className="font-cormorant uppercase text-[9px] sm:text-[10px] tracking-[0.25em] text-[#657968] font-semibold">
          Primary Venue
        </span>
        <h3 className="font-cormorant text-xl sm:text-2xl font-bold text-[#28382E] tracking-tight">
          THE WATERSTONE RESORT
        </h3>
        <p className="font-cormorant text-[10px] sm:text-[11px] text-[#A78343] tracking-[0.16em] uppercase font-semibold">
          Chhindwara, Madhya Pradesh
        </p>
      </div>

      {/* Venue Visual Card & Address */}
      <div className="relative z-10 space-y-2 my-auto py-1">
        <div className="p-2 sm:p-3 rounded-xl bg-[#F4EEE2] border border-[#C3A56B]/30 text-left">
          <div className="flex items-start gap-1.5 mb-1">
            <MapPin className="w-3.5 h-3.5 text-[#41584C] shrink-0 mt-0.5" />
            <div>
              <strong className="font-cormorant text-xs sm:text-sm font-bold text-[#28382E] block">
                The Waterstone Resort
              </strong>
              <p className="font-cormorant text-[10.5px] sm:text-xs text-[#55695A] leading-snug mt-0.5">
                {address}
              </p>
            </div>
          </div>

          {/* Sub-Venues Tags */}
          <div className="flex flex-wrap gap-1 my-1.5">
            <span className="px-1.5 py-0.5 rounded-full bg-[#FCF9F2] border border-[#C3A56B]/35 text-[9px] font-cormorant font-semibold text-[#28382E]">
              The Deck – Lake Side
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#FCF9F2] border border-[#C3A56B]/35 text-[9px] font-cormorant font-semibold text-[#28382E]">
              The Pool Side – Courtyard
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#FCF9F2] border border-[#C3A56B]/35 text-[9px] font-cormorant font-semibold text-[#28382E]">
              The Hut – Garden Estate
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5 pt-1.5 border-t border-[#C3A56B]/20">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-1 px-2.5 rounded-lg bg-[#28382E] text-[#FDFBF7] text-[10px] font-cormorant uppercase tracking-[0.14em] font-semibold hover:bg-[#18231B] transition-all flex items-center justify-center gap-1 shadow-2xs"
            >
              <Compass className="w-3 h-3 text-[#C3A56B]" />
              <span>Get Directions</span>
            </a>
            <button
              type="button"
              onClick={copyAddress}
              className="py-1 px-2 rounded-lg bg-[#FCF9F2] border border-[#C3A56B]/45 text-[#28382E] text-[10px] font-cormorant uppercase tracking-[0.12em] font-semibold hover:bg-[#EAE2D3] transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-[#41584C]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-[#996C25]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 text-center pt-1 border-t border-[#C3A56B]/20">
        <span className="font-cormorant italic text-[9.5px] sm:text-[10.5px] text-[#657968]">
          Main celebration hub for Haldi, Sangeet, Vedic Phere &amp; Rajbhog Lunch
        </span>
      </div>
    </div>
  );
}

/**
 * Secondary Venue Page: Hotel The Karan
 */
function SecondaryVenuePage() {
  const [copied, setCopied] = useState(false);
  const address = 'Gram Sarra, Nagpur Road, Chandangaon, Chhindwara, Madhya Pradesh 480001, India';
  const directionsUrl = 'https://maps.app.goo.gl/bHtM2vUZE9Qa84XY6';

  const copyAddress = () => {
    navigator.clipboard.writeText(`Hotel The Karan, ${address}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="relative w-full h-full bg-[#FCF9F2] text-[#28382E] p-3 sm:p-5 flex flex-col justify-between border-2 border-[#C3A56B]/40 rounded-r-2xl shadow-[0_16px_40px_rgba(44,62,52,0.22)] overflow-y-auto select-none">
      <div className="absolute inset-1.5 border border-[#C3A56B]/25 rounded-xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center pt-0.5 pb-1 border-b border-[#C3A56B]/25">
        <span className="font-cormorant uppercase text-[9px] sm:text-[10px] tracking-[0.25em] text-[#657968] font-semibold">
          Secondary Venue
        </span>
        <h3 className="font-cormorant text-xl sm:text-2xl font-bold text-[#28382E] tracking-tight">
          HOTEL THE KARAN
        </h3>
        <p className="font-cormorant text-[10px] sm:text-[11px] text-[#A78343] tracking-[0.16em] uppercase font-semibold">
          Chandangaon, Chhindwara
        </p>
      </div>

      {/* Venue Visual Card & Address */}
      <div className="relative z-10 space-y-2 my-auto py-1">
        <div className="p-2 sm:p-3 rounded-xl bg-[#F4EEE2] border border-[#C3A56B]/30 text-left">
          <div className="flex items-start gap-1.5 mb-1">
            <MapPin className="w-3.5 h-3.5 text-[#41584C] shrink-0 mt-0.5" />
            <div>
              <strong className="font-cormorant text-xs sm:text-sm font-bold text-[#28382E] block">
                Hotel The Karan
              </strong>
              <p className="font-cormorant text-[10.5px] sm:text-xs text-[#55695A] leading-snug mt-0.5">
                {address}
              </p>
            </div>
          </div>

          <p className="font-cormorant text-[10.5px] sm:text-xs text-[#55695A] leading-relaxed my-1.5">
            Comfortable luxury guest stay and welcoming accommodation for family and esteemed attendees.
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5 pt-1.5 border-t border-[#C3A56B]/20">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-1 px-2.5 rounded-lg bg-[#28382E] text-[#FDFBF7] text-[10px] font-cormorant uppercase tracking-[0.14em] font-semibold hover:bg-[#18231B] transition-all flex items-center justify-center gap-1 shadow-2xs"
            >
              <Compass className="w-3 h-3 text-[#C3A56B]" />
              <span>Get Directions</span>
            </a>
            <button
              type="button"
              onClick={copyAddress}
              className="py-1 px-2 rounded-lg bg-[#FCF9F2] border border-[#C3A56B]/45 text-[#28382E] text-[10px] font-cormorant uppercase tracking-[0.12em] font-semibold hover:bg-[#EAE2D3] transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-[#41584C]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-[#996C25]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 text-center pt-1 border-t border-[#C3A56B]/20">
        <span className="font-cormorant italic text-[9.5px] sm:text-[10.5px] text-[#657968]">
          Guest Care &amp; Hospitality Concierge Hub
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
 * Final Closed Cover & Concierge Contact Section
 * - Monogram Crest
 * - WITH LOVE & RESPECT
 * - Awaiting to Welcome You All
 * - Baluapuri Family & Verma Family
 * - One-Tap Quick Contact & Assistance with 3 host cards
 */
export function FinalCoverAndConcierge({ className = '' }) {
  const CONTACTS = [
    { name: 'Dr. Nidhi & Mr. Manish Baluapuri', number: '9425006278', role: 'Main Host Contact' },
    { name: 'Late Shri Lalit Mohan Verma Family / Shikhar', number: '8623876930', role: 'Logistics & Guest Care' },
    { name: 'Tanishq Baluapuri', number: '9167166675', role: 'Groom & Host' }
  ];

  return (
    <div className={`w-full max-w-lg mx-auto px-3 sm:px-4 text-center select-none ${className}`}>
      {/* Final Cover Card Presentation */}
      <div className="relative bg-[#FCF9F2] rounded-3xl p-5 sm:p-7 border border-[#C3A56B]/45 shadow-[0_24px_55px_rgba(20,30,22,0.28)] mb-4 flex flex-col items-center">
        <div className="absolute inset-2 border border-[#C3A56B]/25 rounded-2xl pointer-events-none" />

        {/* Monogram Heirloom Crest */}
        <img
          src="/monogram_gold_transparent.png"
          alt="Tanishq and Shivangee Crest"
          className="w-12 h-15 sm:w-15 sm:h-18 object-contain filter drop-shadow-xs mb-1.5"
        />

        <span className="font-cormorant uppercase text-[10px] sm:text-xs tracking-[0.3em] text-[#657968] font-semibold">
          With Love &amp; Respect
        </span>

        <h3 className="font-cormorant text-2xl sm:text-3xl font-normal text-[#28382E] mt-1 tracking-tight max-w-md mx-auto leading-tight">
          Awaiting to Welcome You All
        </h3>

        {/* Families Line */}
        <div className="flex items-center justify-center flex-nowrap w-full max-w-lg mx-auto mt-2.5 sm:mt-3 px-2">
          <span className="font-cormorant font-bold text-[clamp(1rem,4vw,1.5rem)] text-[#28382E] whitespace-nowrap">
            Baluapuri Family
          </span>
          <span className="font-pinyon text-[clamp(1.3rem,4.8vw,2rem)] text-[#C3A56B] mx-2 sm:mx-3 shrink-0 select-none">
            &amp;
          </span>
          <span className="font-cormorant font-bold text-[clamp(1rem,4vw,1.5rem)] text-[#28382E] whitespace-nowrap">
            Verma Family
          </span>
        </div>

        <div className="w-full max-w-xs mx-auto my-2.5">
          <BotanicalDivider className="w-full text-[#C3A56B]" />
        </div>
      </div>

      {/* One-Tap Quick Contact & Assistance Dock */}
      <div className="p-3.5 sm:p-5 rounded-3xl bg-[#FCF9F2] border border-[#C3A56B]/40 shadow-md text-center">
        <h4 className="font-cormorant uppercase text-[10.5px] sm:text-xs tracking-[0.25em] text-[#28382E] mb-0.5 font-semibold">
          One-Tap Quick Contact &amp; Assistance
        </h4>
        <p className="font-cormorant italic text-[10px] sm:text-[11px] text-[#657968] mb-3 max-w-md mx-auto">
          Reach out to our family coordinators for any travel, accommodation, or celebration assistance.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
          {CONTACTS.map((c, i) => (
            <div
              key={i}
              className="p-2.5 rounded-2xl bg-[#F4EEE2] border border-[#C3A56B]/30 hover:border-[#C3A56B]/50 transition-colors shadow-2xs flex flex-col justify-between text-left"
            >
              <div>
                <span className="text-[8.5px] uppercase font-sans font-medium tracking-wider text-[#657968] block">
                  {c.role}
                </span>
                <strong className="text-[11px] sm:text-xs font-sans font-semibold text-[#28382E] block mt-0.5 leading-snug">
                  {c.name}
                </strong>
                <div className="text-[10px] font-mono font-medium text-[#28382E] mt-1">
                  +91 {c.number}
                </div>
              </div>

              <div className="flex items-center gap-1 mt-2.5 pt-2 border-t border-[#C3A56B]/20">
                <a
                  href={`tel:+91${c.number}`}
                  className="flex-1 py-1 px-1.5 rounded-lg bg-[#28382E] text-[#FDFBF7] text-[10px] font-sans font-medium text-center hover:bg-[#18231B] transition-all flex items-center justify-center gap-1 shadow-xs"
                >
                  <Phone className="w-2.5 h-2.5 text-[#C3A56B]" />
                  <span>Call</span>
                </a>
                <a
                  href={`https://wa.me/91${c.number}?text=${encodeURIComponent('Hello! Looking forward to attending Tanishq & Shivangee’s wedding celebrations.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-1 px-1.5 rounded-lg bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 text-[#128C7E] text-[10px] font-sans font-medium text-center transition-all flex items-center justify-center gap-1"
                >
                  <MessageCircle className="w-2.5 h-2.5 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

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

  // Cover opening [0.74 -> 0.81] and closing [0.96 -> 0.98]
  const coverRotateY = useTransform(
    scrollProgress,
    isMaster
      ? [0.74, 0.81, 0.96, 0.98]
      : [0.08, 0.22, 0.96, 1.00],
    prefersReducedMotion ? [0, -180, -180, 0] : [0, -180, -180, 0]
  );

  // Page 1 flip [0.85 -> 0.89]
  const page1RotateY = useTransform(
    scrollProgress,
    isMaster
      ? [0.85, 0.89]
      : [0.36, 0.48],
    prefersReducedMotion ? [0, -180] : [0, -180]
  );

  // Page 2 flip [0.89 -> 0.93]
  const page2RotateY = useTransform(
    scrollProgress,
    isMaster
      ? [0.89, 0.93]
      : [0.62, 0.74],
    prefersReducedMotion ? [0, -180] : [0, -180]
  );

  // Primary Venue flip [0.93 -> 0.96]
  const venue1RotateY = useTransform(
    scrollProgress,
    isMaster
      ? [0.93, 0.96]
      : [0.84, 0.92],
    prefersReducedMotion ? [0, -180] : [0, -180]
  );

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
          <div className="absolute inset-0 z-0">
            <SecondaryVenuePage />
          </div>

          {/* LAYER 3: Primary Venue Page (Flips to reveal Secondary Venue) */}
          <motion.div
            style={{
              transformOrigin: 'left center',
              rotateY: venue1RotateY,
              transformStyle: 'preserve-3d',
              zIndex: 10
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
              zIndex: 20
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
              zIndex: 30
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
              zIndex: 40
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
