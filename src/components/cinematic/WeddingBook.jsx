import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Sparkles,
  CalendarPlus,
  Compass,
  Copy,
  Check,
  Phone,
  MessageCircle,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import {
  BotanicalDivider,
  BotanicalCornerSprig,
  GaneshaIcon,
  MarigoldSprig,
  CrescentMoonStar,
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
 */
function BookCoverFront() {
  return (
    <div className="relative w-full h-full bg-[#1F2B23] text-[#FDFBF7] p-5 sm:p-9 flex flex-col items-center justify-between border-2 border-[#C3A56B]/60 rounded-r-2xl shadow-[0_24px_50px_rgba(20,30,22,0.45)] overflow-hidden select-none">
      {/* Rich Leather Grain Texture Effect */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(195,165,107,0.15) 0%, transparent 80%), radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 18px 18px'
        }}
      />

      {/* Outer Embossed Gold Border */}
      <div className="absolute inset-3 sm:inset-4 border border-[#C3A56B]/40 rounded-xl pointer-events-none" />
      {/* Inner Fine Gold Inset Frame */}
      <div className="absolute inset-5 sm:inset-6 border border-[#C3A56B]/25 rounded-lg pointer-events-none" />

      {/* Filigree Corner Accents */}
      <div className="absolute top-4 right-4 sm:top-5 sm:right-5 pointer-events-none opacity-30 transform rotate-12 scale-75">
        <BotanicalCornerSprig className="w-16 h-16 text-[#C3A56B]" />
      </div>
      <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 pointer-events-none opacity-30 transform -rotate-[165deg] scale-75">
        <BotanicalCornerSprig className="w-16 h-16 text-[#C3A56B]" />
      </div>

      {/* Top Header Tag */}
      <div className="relative z-10 pt-4 flex flex-col items-center">
        <span className="font-cormorant uppercase text-[10px] sm:text-xs tracking-[0.35em] text-[#C3A56B] font-semibold">
          Shubh Vivah • Wedding Keepsake
        </span>
        <div className="w-16 h-[0.75px] bg-gradient-to-r from-transparent via-[#C3A56B]/60 to-transparent mt-2" />
      </div>

      {/* Centerpiece: Royal Crest & Hardcover Title */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto py-4">
        {/* Monogram Crest */}
        <img
          src="/monogram_gold_transparent.png"
          alt="Tanishq and Shivangee Crest"
          className="w-16 h-20 sm:w-20 sm:h-24 object-contain filter drop-shadow-md mb-3"
          loading="eager"
        />

        {/* Embossed Gold Title */}
        <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl font-bold tracking-[0.12em] text-[#FDFBF7] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
          The Celebrations
        </h2>

        {/* Subtitle */}
        <p className="font-cormorant text-xs sm:text-sm tracking-[0.25em] text-[#C3A56B] uppercase font-semibold mt-1.5">
          Wedding Itinerary
        </p>

        {/* Sanskrit Auspicious Blessing */}
        <p className="font-devanagari text-xs sm:text-sm text-[#C3A56B]/90 mt-4 tracking-wide font-medium">
          ॥ शुभविवाह महोत्सव ॥
        </p>
      </div>

      {/* Bottom Footer Details */}
      <div className="relative z-10 pb-2 flex flex-col items-center text-center">
        <p className="font-cormorant text-[11px] sm:text-xs text-[#EAE2D3]/85 tracking-[0.2em] uppercase font-medium">
          14th – 15th February 2027
        </p>
        <p className="font-cormorant text-[10px] sm:text-[11px] text-[#C3A56B] tracking-[0.16em] uppercase mt-0.5">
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
    <div className="relative w-full h-full bg-[#FAF6EE] text-[#343F35] p-6 sm:p-9 flex flex-col items-center justify-center border-2 border-[#C3A56B]/40 rounded-l-2xl shadow-inner select-none overflow-hidden">
      <div className="absolute inset-3 border border-[#C3A56B]/25 rounded-xl pointer-events-none" />
      <div className="text-center max-w-xs space-y-3">
        <GaneshaIcon className="w-10 h-10 text-[#C3A56B] mx-auto" />
        <p className="font-devanagari text-xs text-[#A78343] font-semibold">
          ॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ॥
        </p>
        <p className="font-cormorant italic text-xs sm:text-sm text-[#657968] leading-relaxed">
          "Together with our families, we invite you to turn the pages and share in the joy of our wedding celebrations."
        </p>
        <div className="w-20 h-[0.75px] bg-[#C3A56B]/40 mx-auto" />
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
      title: 'Ganesh Poojan, Mandap and Mamera',
      time: '9:00 AM Onwards',
      venue: 'The Hut – Garden Estate',
      attire: 'Traditional Grace / Auspicious Tones',
      subtitle: 'Auspicious Vedic chants and family blessings.',
      calStart: '20270214T033000Z',
      calEnd: '20270214T063000Z',
      Icon: GaneshaIcon
    },
    {
      id: 'haldi-carnival',
      title: 'Rangrez Haldi Carnival',
      time: '12:00 Noon Onwards',
      venue: 'The Pool Side – Courtyard',
      attire: 'Sunshine Yellow, Bohemian Flora & Poolside Breezy',
      subtitle: 'Haldi, Phool & Pool party followed by a poolside feast.',
      isHaldi: true,
      calStart: '20270214T063000Z',
      calEnd: '20270214T103000Z',
      Icon: MarigoldSprig
    },
    {
      id: 'sham-e-sangeet',
      title: 'Sham-e-Sangeet',
      time: '6:00 PM Onwards',
      venue: 'The Garden Estate',
      attire: 'Indo-Western Glamour & Evening Shimmer',
      subtitle: 'Ring Ceremony at 6:00 PM with Aashish Vachan, Cocktails & Music.',
      calStart: '20270214T123000Z',
      calEnd: '20270214T183000Z',
      Icon: CrescentMoonStar
    }
  ];

  return (
    <div className="relative w-full h-full bg-[#FDFBF7] text-[#343F35] p-4 sm:p-7 flex flex-col justify-between border-2 border-[#C3A56B]/35 rounded-r-2xl shadow-[0_16px_40px_rgba(44,62,52,0.15)] overflow-y-auto select-none">
      {/* Decorative Gold Inset */}
      <div className="absolute inset-2 sm:inset-3 border border-[#C3A56B]/20 rounded-xl pointer-events-none" />

      {/* Page Header */}
      <div className="relative z-10 text-center pt-1 pb-2 border-b border-[#C3A56B]/20">
        <span className="font-cormorant uppercase text-[9.5px] sm:text-[11px] tracking-[0.25em] text-[#657968] font-semibold">
          Day 1 Itinerary
        </span>
        <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#343F35] tracking-tight">
          DAY 1 — JASHN
        </h3>
        <p className="font-cormorant text-[11px] sm:text-xs text-[#A78343] tracking-[0.16em] uppercase font-semibold">
          Sunday, 14 February 2027
        </p>
      </div>

      {/* Events List */}
      <div className="relative z-10 space-y-3 sm:space-y-4 my-auto py-2">
        {day1Events.map((evt) => (
          <div
            key={evt.id}
            className="p-2.5 sm:p-3 rounded-xl bg-[#EAE2D3]/45 border border-[#C3A56B]/25 hover:border-[#C3A56B]/50 transition-all text-left shadow-2xs"
          >
            <div className="flex items-center justify-between gap-1.5 mb-1">
              <span className="font-cormorant text-[13px] sm:text-base font-bold text-[#343F35] leading-tight">
                {evt.title}
              </span>
              <div className="flex items-center gap-1 text-[10px] sm:text-[11px] font-sans font-medium text-[#41584C] bg-[#41584C]/10 px-2 py-0.5 rounded-full shrink-0">
                <Clock className="w-2.5 h-2.5 text-[#C3A56B]" />
                <span>{evt.time}</span>
              </div>
            </div>

            <p className="font-cormorant text-[11px] sm:text-xs text-[#657968] leading-tight mb-1.5">
              {evt.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-1 text-[9.5px] sm:text-[10.5px] text-[#657968] pt-1 border-t border-[#C3A56B]/15">
              <span className="font-medium flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5 text-[#41584C]" />
                {evt.venue}
              </span>

              <div className="flex items-center gap-2">
                {evt.isHaldi && (
                  <button
                    type="button"
                    onClick={triggerHaldiSplash}
                    className="text-[#B48A43] hover:text-[#8C6226] font-semibold text-[9.5px] flex items-center gap-0.5 cursor-pointer underline"
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    Haldi Splash
                  </button>
                )}
                <a
                  href={createGoogleCalendarUrl(evt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#41584C] hover:text-[#2C3E34] font-medium flex items-center gap-0.5"
                >
                  <CalendarPlus className="w-2.5 h-2.5 text-[#C3A56B]" />
                  Add Cal
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Page Footer */}
      <div className="relative z-10 text-center pt-2 border-t border-[#C3A56B]/20">
        <span className="font-cormorant italic text-[10px] sm:text-[11px] text-[#657968]">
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
      attire: 'Regal Pastels, Sherwanis & Silk Lehengas',
      subtitle: 'Barat Prasthan at 9:00 AM • Varmala & Vedic Phere at 10:00 AM.',
      calStart: '20270215T033000Z',
      calEnd: '20270215T083000Z',
      Icon: SacredLotus
    },
    {
      id: 'sajan-goth',
      title: 'Sajan Goth – The Rajbhog Lunch',
      time: 'Post Varmala & Phere',
      venue: 'The Hut – Garden Estate',
      attire: 'Traditional Elegance',
      subtitle: 'A celebratory sit-down traditional banquet to cherish family togetherness.',
      calStart: '20270215T073000Z',
      calEnd: '20270215T110000Z',
      Icon: SacredLotus
    }
  ];

  return (
    <div className="relative w-full h-full bg-[#FDFBF7] text-[#343F35] p-4 sm:p-7 flex flex-col justify-between border-2 border-[#C3A56B]/35 rounded-r-2xl shadow-[0_16px_40px_rgba(44,62,52,0.15)] overflow-y-auto select-none">
      {/* Decorative Gold Inset */}
      <div className="absolute inset-2 sm:inset-3 border border-[#C3A56B]/20 rounded-xl pointer-events-none" />

      {/* Page Header */}
      <div className="relative z-10 text-center pt-1 pb-2 border-b border-[#C3A56B]/20">
        <span className="font-cormorant uppercase text-[9.5px] sm:text-[11px] tracking-[0.25em] text-[#657968] font-semibold">
          Day 2 Itinerary
        </span>
        <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#343F35] tracking-tight">
          DAY 2 — THE WEDDING
        </h3>
        <p className="font-cormorant text-[11px] sm:text-xs text-[#A78343] tracking-[0.16em] uppercase font-semibold">
          Monday, 15 February 2027
        </p>
        <p className="font-devanagari text-xs text-[#A78343] mt-0.5">
          ॥ वरमाला एवं पवित्र फेरे ॥
        </p>
      </div>

      {/* Events List */}
      <div className="relative z-10 space-y-4 my-auto py-2">
        {day2Events.map((evt) => (
          <div
            key={evt.id}
            className="p-3 sm:p-3.5 rounded-xl bg-[#EAE2D3]/45 border border-[#C3A56B]/25 hover:border-[#C3A56B]/50 transition-all text-left shadow-2xs"
          >
            <div className="flex items-center justify-between gap-1.5 mb-1.5">
              <span className="font-cormorant text-[13.5px] sm:text-lg font-bold text-[#343F35] leading-tight">
                {evt.title}
              </span>
              <div className="flex items-center gap-1 text-[10px] sm:text-[11px] font-sans font-medium text-[#41584C] bg-[#41584C]/10 px-2 py-0.5 rounded-full shrink-0">
                <Clock className="w-2.5 h-2.5 text-[#C3A56B]" />
                <span>{evt.time}</span>
              </div>
            </div>

            <p className="font-cormorant text-xs sm:text-sm text-[#657968] leading-relaxed mb-2">
              {evt.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-[11px] text-[#657968] pt-1.5 border-t border-[#C3A56B]/15">
              <span className="font-medium flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#41584C]" />
                {evt.venue}
              </span>

              <div className="flex items-center gap-2.5">
                <a
                  href={createGoogleCalendarUrl(evt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#41584C] hover:text-[#2C3E34] font-medium flex items-center gap-0.5"
                >
                  <CalendarPlus className="w-2.5 h-2.5 text-[#C3A56B]" />
                  Add Cal
                </a>
                <button
                  type="button"
                  onClick={() => downloadIcs(evt)}
                  className="text-[#A78343] hover:text-[#6E491A] font-medium text-[9.5px] cursor-pointer"
                >
                  .ics
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Page Footer */}
      <div className="relative z-10 text-center pt-2 border-t border-[#C3A56B]/20">
        <span className="font-cormorant italic text-[10px] sm:text-[11px] text-[#657968]">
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
    <div className="relative w-full h-full bg-[#FDFBF7] text-[#343F35] p-4 sm:p-7 flex flex-col justify-between border-2 border-[#C3A56B]/35 rounded-r-2xl shadow-[0_16px_40px_rgba(44,62,52,0.15)] overflow-y-auto select-none">
      <div className="absolute inset-2 sm:inset-3 border border-[#C3A56B]/20 rounded-xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center pt-1 pb-2 border-b border-[#C3A56B]/20">
        <span className="font-cormorant uppercase text-[9.5px] sm:text-[11px] tracking-[0.25em] text-[#657968] font-semibold">
          Primary Venue
        </span>
        <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#343F35] tracking-tight">
          THE WATERSTONE RESORT
        </h3>
        <p className="font-cormorant text-[10.5px] sm:text-xs text-[#A78343] tracking-[0.16em] uppercase font-semibold">
          Chhindwara, Madhya Pradesh
        </p>
      </div>

      {/* Venue Visual Card & Address */}
      <div className="relative z-10 space-y-3 my-auto py-2">
        <div className="p-3 sm:p-4 rounded-xl bg-[#EAE2D3]/45 border border-[#C3A56B]/30 text-left">
          <div className="flex items-start gap-2 mb-2">
            <MapPin className="w-4 h-4 text-[#41584C] shrink-0 mt-0.5" />
            <div>
              <strong className="font-cormorant text-sm sm:text-base font-bold text-[#343F35] block">
                The Waterstone Resort
              </strong>
              <p className="font-cormorant text-xs sm:text-sm text-[#657968] leading-snug mt-0.5">
                {address}
              </p>
            </div>
          </div>

          {/* Sub-Venues Tags */}
          <div className="flex flex-wrap gap-1.5 my-2.5">
            <span className="px-2 py-0.5 rounded-full bg-[#FAF6EE] border border-[#C3A56B]/30 text-[9.5px] font-cormorant font-semibold text-[#343F35]">
              The Deck – Lake Side
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#FAF6EE] border border-[#C3A56B]/30 text-[9.5px] font-cormorant font-semibold text-[#343F35]">
              The Pool Side – Courtyard
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#FAF6EE] border border-[#C3A56B]/30 text-[9.5px] font-cormorant font-semibold text-[#343F35]">
              The Hut – Garden Estate
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pt-2 border-t border-[#C3A56B]/20">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-1.5 px-3 rounded-lg bg-[#41584C] text-[#FDFBF7] text-[11px] font-cormorant uppercase tracking-[0.14em] font-semibold hover:bg-[#2C3E34] transition-all flex items-center justify-center gap-1.5 shadow-2xs"
            >
              <Compass className="w-3.5 h-3.5 text-[#C3A56B]" />
              <span>Get Directions</span>
            </a>
            <button
              type="button"
              onClick={copyAddress}
              className="py-1.5 px-2.5 rounded-lg bg-[#FAF6EE] border border-[#C3A56B]/40 text-[#343F35] text-[11px] font-cormorant uppercase tracking-[0.12em] font-semibold hover:bg-[#EAE2D3] transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-[#41584C]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-[#A78343]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 text-center pt-2 border-t border-[#C3A56B]/20">
        <span className="font-cormorant italic text-[10.5px] sm:text-[11.5px] text-[#657968]">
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
    <div className="relative w-full h-full bg-[#FDFBF7] text-[#343F35] p-4 sm:p-7 flex flex-col justify-between border-2 border-[#C3A56B]/35 rounded-r-2xl shadow-[0_16px_40px_rgba(44,62,52,0.15)] overflow-y-auto select-none">
      <div className="absolute inset-2 sm:inset-3 border border-[#C3A56B]/20 rounded-xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center pt-1 pb-2 border-b border-[#C3A56B]/20">
        <span className="font-cormorant uppercase text-[9.5px] sm:text-[11px] tracking-[0.25em] text-[#657968] font-semibold">
          Secondary Venue
        </span>
        <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#343F35] tracking-tight">
          HOTEL THE KARAN
        </h3>
        <p className="font-cormorant text-[10.5px] sm:text-xs text-[#A78343] tracking-[0.16em] uppercase font-semibold">
          Chandangaon, Chhindwara
        </p>
      </div>

      {/* Venue Visual Card & Address */}
      <div className="relative z-10 space-y-3 my-auto py-2">
        <div className="p-3 sm:p-4 rounded-xl bg-[#EAE2D3]/45 border border-[#C3A56B]/30 text-left">
          <div className="flex items-start gap-2 mb-2">
            <MapPin className="w-4 h-4 text-[#41584C] shrink-0 mt-0.5" />
            <div>
              <strong className="font-cormorant text-sm sm:text-base font-bold text-[#343F35] block">
                Hotel The Karan
              </strong>
              <p className="font-cormorant text-xs sm:text-sm text-[#657968] leading-snug mt-0.5">
                {address}
              </p>
            </div>
          </div>

          <p className="font-cormorant text-xs text-[#657968] italic my-2">
            Designated guest residence and premium hospitality accommodation for attending families and friends.
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pt-2 border-t border-[#C3A56B]/20">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-1.5 px-3 rounded-lg bg-[#41584C] text-[#FDFBF7] text-[11px] font-cormorant uppercase tracking-[0.14em] font-semibold hover:bg-[#2C3E34] transition-all flex items-center justify-center gap-1.5 shadow-2xs"
            >
              <Compass className="w-3.5 h-3.5 text-[#C3A56B]" />
              <span>Get Directions</span>
            </a>
            <button
              type="button"
              onClick={copyAddress}
              className="py-1.5 px-2.5 rounded-lg bg-[#FAF6EE] border border-[#C3A56B]/40 text-[#343F35] text-[11px] font-cormorant uppercase tracking-[0.12em] font-semibold hover:bg-[#EAE2D3] transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-[#41584C]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-[#A78343]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 text-center pt-2 border-t border-[#C3A56B]/20">
        <span className="font-cormorant italic text-[10.5px] sm:text-[11.5px] text-[#657968]">
          Guest Accommodations &amp; Family Residence Hub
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
          'linear-gradient(90deg, #18221B 0%, #344A3B 40%, #18221B 80%, #0E1510 100%)',
        boxShadow: 'inset 0 0 6px rgba(0,0,0,0.6)'
      }}
    >
      {/* 4 Gold Embossed Spine Ribs */}
      <div className="absolute top-[18%] inset-x-0 h-[2px] bg-[#C3A56B]/75 shadow-xs" />
      <div className="absolute top-[38%] inset-x-0 h-[2px] bg-[#C3A56B]/75 shadow-xs" />
      <div className="absolute top-[62%] inset-x-0 h-[2px] bg-[#C3A56B]/75 shadow-xs" />
      <div className="absolute top-[82%] inset-x-0 h-[2px] bg-[#C3A56B]/75 shadow-xs" />
    </div>
  );
}

/**
 * Scene 10: Final Closed Cover & Concierge Contact Section
 * Directly inspired by the 3rd screenshot:
 * - Monogram Crest
 * - WITH LOVE & RESPECT
 * - Awaiting to Welcome You All
 * - Baluapuri Family & Verma Family
 * - One-Tap Quick Contact & Assistance with 3 host cards
 */
function FinalCoverAndConcierge() {
  const CONTACTS = [
    { name: 'Dr. Nidhi & Mr. Manish Baluapuri', number: '9425006278', role: 'Main Host Contact' },
    { name: 'Late Shri Lalit Mohan Verma Family / Shikhar', number: '8623876930', role: 'Logistics & Guest Care' },
    { name: 'Tanishq Baluapuri', number: '9167166675', role: 'Groom & Host' }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-16 sm:py-24 text-center select-none">
      {/* Final Cover Card Presentation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-[#FDFBF7] rounded-3xl p-7 sm:p-12 border border-[#C3A56B]/35 shadow-[0_20px_50px_rgba(44,62,52,0.14)] mb-12 flex flex-col items-center"
      >
        <div className="absolute inset-3 border border-[#C3A56B]/20 rounded-2xl pointer-events-none" />

        {/* Monogram Heirloom Crest */}
        <img
          src="/monogram_gold_transparent.png"
          alt="Tanishq and Shivangee Crest"
          className="w-14 h-18 sm:w-16 sm:h-20 object-contain filter drop-shadow-sm mb-3"
        />

        <span className="font-cormorant uppercase text-xs tracking-[0.3em] text-[#657968] font-semibold">
          With Love &amp; Respect
        </span>

        <h3 className="font-cormorant text-3xl sm:text-4xl md:text-5xl font-normal text-[#343F35] mt-2 tracking-tight max-w-md mx-auto leading-tight">
          Awaiting to Welcome You All
        </h3>

        {/* Families Line */}
        <div className="flex items-center justify-center flex-nowrap w-full max-w-lg mx-auto mt-4 sm:mt-5 px-2">
          <span className="font-cormorant font-medium text-[clamp(1.1rem,4.5vw,1.85rem)] text-[#343F35] whitespace-nowrap">
            Baluapuri Family
          </span>
          <span className="font-pinyon text-[clamp(1.4rem,5.2vw,2.3rem)] text-[#C3A56B] mx-2.5 sm:mx-4 shrink-0 select-none">
            &amp;
          </span>
          <span className="font-cormorant font-medium text-[clamp(1.1rem,4.5vw,1.85rem)] text-[#343F35] whitespace-nowrap">
            Verma Family
          </span>
        </div>

        <div className="w-full max-w-xs mx-auto my-5">
          <BotanicalDivider className="w-full text-[#C3A56B]" />
        </div>
      </motion.div>

      {/* One-Tap Quick Contact & Assistance Dock */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="p-6 sm:p-9 rounded-3xl bg-[#FDFBF7] border border-[#C3A56B]/30 shadow-botanical text-center"
      >
        <h4 className="font-cormorant uppercase text-xs sm:text-sm tracking-[0.25em] text-[#343F35] mb-1 font-semibold">
          One-Tap Quick Contact &amp; Assistance
        </h4>
        <p className="font-cormorant italic text-xs sm:text-sm text-[#657968] mb-6 max-w-md mx-auto">
          Feel free to reach out to our family coordinators for any travel, accommodation, or celebration assistance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CONTACTS.map((c, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-[#EAE2D3]/50 border border-[#C3A56B]/25 hover:border-[#C3A56B]/50 transition-colors shadow-2xs flex flex-col justify-between text-left"
            >
              <div>
                <span className="text-[10px] uppercase font-sans font-medium tracking-wider text-[#657968] block">
                  {c.role}
                </span>
                <strong className="text-xs sm:text-sm font-sans font-semibold text-[#343F35] block mt-0.5 leading-snug">
                  {c.name}
                </strong>
                <div className="text-xs font-mono font-medium text-[#343F35] mt-1.5">
                  +91 {c.number}
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#C3A56B]/20">
                <a
                  href={`tel:+91${c.number}`}
                  className="flex-1 py-1.5 px-2 rounded-lg bg-[#344A3B] text-[#FDFBF7] text-[11px] font-sans font-medium text-center hover:bg-[#25352A] transition-all flex items-center justify-center gap-1 shadow-xs"
                >
                  <Phone className="w-3 h-3 text-[#C3A56B]" />
                  <span>Call</span>
                </a>
                <a
                  href={`https://wa.me/91${c.number}?text=${encodeURIComponent('Hello! Looking forward to attending Tanishq & Shivangee’s wedding celebrations.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-1.5 px-2 rounded-lg bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 text-[#128C7E] text-[11px] font-sans font-medium text-center transition-all flex items-center justify-center gap-1"
                >
                  <MessageCircle className="w-3 h-3 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Master 3D Animated Wedding Book Component (Scenes 3 to 10)
 * Scroll milestones:
 * - 0.00 to 0.12: Closed book cover (Scene 3)
 * - 0.12 to 0.28: Book cover opens in 3D (Scene 4)
 * - 0.28 to 0.44: Day 1 - Jashn (Scene 5)
 * - 0.44 to 0.60: Page 1 turns, revealing Day 2 - The Wedding (Scene 6)
 * - 0.60 to 0.74: Day 2 - The Wedding (Scene 6)
 * - 0.74 to 0.86: Page 2 turns, revealing Primary Venue (Scene 7)
 * - 0.86 to 0.94: Primary Venue turns, revealing Secondary Venue (Scene 8)
 * - 0.94 to 1.00: Book closes elegantly (Scene 9)
 * Followed immediately by Final Cover & Concierge Contact (Scene 10)
 */
export default function WeddingBook() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Master scroll across the 520vh runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  // 1. Cover Opening [0.08 -> 0.22] and Closing [0.96 -> 1.00]:
  // Closed (0deg) -> Opens (-180deg) -> Remains open -> Closes back over pages (0deg)
  const coverRotateY = useTransform(
    scrollYProgress,
    [0.08, 0.22, 0.96, 1.00],
    prefersReducedMotion ? [0, -180, -180, 0] : [0, -180, -180, 0]
  );
  // Cover shadow opacity during swing
  const coverShadow = useTransform(
    scrollYProgress,
    [0.08, 0.15, 0.22, 0.96, 0.98, 1.00],
    [0, 0.4, 0, 0, 0.4, 0]
  );

  // 2. Page 1 (Day 1) Flip [0.36 -> 0.48]: 0deg -> -180deg
  const page1RotateY = useTransform(
    scrollYProgress,
    [0.36, 0.48],
    prefersReducedMotion ? [0, -180] : [0, -180]
  );
  const page1Shadow = useTransform(
    scrollYProgress,
    [0.36, 0.42, 0.48],
    [0, 0.35, 0]
  );

  // 3. Page 2 (Day 2) Flip [0.62 -> 0.74]: 0deg -> -180deg
  const page2RotateY = useTransform(
    scrollYProgress,
    [0.62, 0.74],
    prefersReducedMotion ? [0, -180] : [0, -180]
  );
  const page2Shadow = useTransform(
    scrollYProgress,
    [0.62, 0.68, 0.74],
    [0, 0.35, 0]
  );

  // 4. Primary Venue Flip [0.84 -> 0.92]: 0deg -> -180deg
  const venue1RotateY = useTransform(
    scrollYProgress,
    [0.84, 0.92],
    prefersReducedMotion ? [0, -180] : [0, -180]
  );
  const venue1Shadow = useTransform(
    scrollYProgress,
    [0.84, 0.88, 0.92],
    [0, 0.35, 0]
  );

  return (
    <div id="wedding-book" className="relative w-full bg-[#F0E3D4]">
      {/* 520vh Scroll Runway for 3D Book Stages */}
      <div ref={containerRef} className="relative w-full h-[520vh]">
        {/* Sticky Viewport Stage: Pinned Book Display */}
        <div className="sticky top-0 w-full h-[100dvh] flex flex-col items-center justify-center p-3 sm:p-6 overflow-hidden select-none">

          {/* Perspective Book Container */}
          <div
            className="relative w-full max-w-[360px] sm:max-w-[420px] md:max-w-[480px] h-[78vh] max-h-[620px] flex items-center justify-center"
            style={{
              perspective: '1800px',
              perspectiveOrigin: 'center center'
            }}
          >
            {/* The Physical Book Structure */}
            <div
              className="relative w-full h-full"
              style={{
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Central Leather Spine on Left Edge */}
              <BookSpine />

              {/* LAYER 4 (BOTTOMMOST SHEET): Secondary Venue (Hotel The Karan) */}
              <div className="absolute inset-0 z-0">
                <SecondaryVenuePage />
              </div>

              {/* LAYER 3: Primary Venue Page (Flips to reveal Secondary Venue) */}
              <motion.div
                style={{
                  rotateY: venue1RotateY,
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform'
                }}
                className="absolute inset-0 z-10"
              >
                {/* Front Face: Primary Venue */}
                <div
                  className="w-full h-full"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden'
                  }}
                >
                  <PrimaryVenuePage />
                  <motion.div
                    style={{ opacity: venue1Shadow }}
                    className="absolute inset-0 bg-black/40 pointer-events-none rounded-r-2xl"
                  />
                </div>

                {/* Back Face: Parchment Texture */}
                <div
                  className="absolute inset-0 bg-[#FAF6EE] border-2 border-[#C3A56B]/30 rounded-l-2xl shadow-inner flex items-center justify-center"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                >
                  <BotanicalCornerSprig className="w-24 h-24 text-[#C3A56B]/30" />
                </div>
              </motion.div>

              {/* LAYER 2: Day 2 Page (Flips to reveal Primary Venue) */}
              <motion.div
                style={{
                  rotateY: page2RotateY,
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform'
                }}
                className="absolute inset-0 z-20"
              >
                {/* Front Face: Day 2 Content */}
                <div
                  className="w-full h-full"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden'
                  }}
                >
                  <Day2Page />
                  <motion.div
                    style={{ opacity: page2Shadow }}
                    className="absolute inset-0 bg-black/40 pointer-events-none rounded-r-2xl"
                  />
                </div>

                {/* Back Face: Decorative Parchment */}
                <div
                  className="absolute inset-0 bg-[#FAF6EE] border-2 border-[#C3A56B]/30 rounded-l-2xl shadow-inner flex items-center justify-center"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                >
                  <SacredLotus className="w-16 h-16 text-[#C3A56B]/35" />
                </div>
              </motion.div>

              {/* LAYER 1: Day 1 Page (Flips to reveal Day 2) */}
              <motion.div
                style={{
                  rotateY: page1RotateY,
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform'
                }}
                className="absolute inset-0 z-30"
              >
                {/* Front Face: Day 1 Content */}
                <div
                  className="w-full h-full"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden'
                  }}
                >
                  <Day1Page />
                  <motion.div
                    style={{ opacity: page1Shadow }}
                    className="absolute inset-0 bg-black/40 pointer-events-none rounded-r-2xl"
                  />
                </div>

                {/* Back Face: Decorative Inset */}
                <div
                  className="absolute inset-0 bg-[#FAF6EE] border-2 border-[#C3A56B]/30 rounded-l-2xl shadow-inner flex items-center justify-center"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                >
                  <GaneshaIcon className="w-16 h-16 text-[#C3A56B]/35" />
                </div>
              </motion.div>

              {/* LAYER 0 (TOP COVER): Traditional Hardcover (Opens at beginning, closes at end) */}
              <motion.div
                style={{
                  rotateY: coverRotateY,
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform'
                }}
                className="absolute inset-0 z-40"
              >
                {/* Front Face of Front Cover */}
                <div
                  className="w-full h-full"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden'
                  }}
                >
                  <BookCoverFront />
                  <motion.div
                    style={{ opacity: coverShadow }}
                    className="absolute inset-0 bg-black/40 pointer-events-none rounded-r-2xl"
                  />
                </div>

                {/* Inside Face of Front Cover */}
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

          {/* Bottom Interactive Scroll Hint */}
          <div className="absolute bottom-2 inset-x-0 flex items-center justify-center text-center pointer-events-none">
            <span className="font-cormorant text-[10.5px] uppercase tracking-[0.25em] text-[#657968] font-medium bg-[#F0E3D4]/80 px-3 py-1 rounded-full backdrop-blur-xs">
              Scroll down to flip pages • Scroll up to reverse
            </span>
          </div>

        </div>
      </div>

      {/* =========================================================================
          SCENE 10: Final Closed Cover & Concierge Contact Section
          Displays directly below the book runway inspired by the 3rd screenshot
          ========================================================================= */}
      <FinalCoverAndConcierge />
    </div>
  );
}
