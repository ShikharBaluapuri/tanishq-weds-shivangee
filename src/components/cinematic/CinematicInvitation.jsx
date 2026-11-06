import React, { useEffect } from 'react';
import Segment1Hero from './Segment1Hero';
import WeddingCountdown from './WeddingCountdown';
import WeddingBook from './WeddingBook';
import AudioPlayer from '../AudioPlayer';

/**
 * Root Conductor for the Cinematic Wedding Invitation Experience
 * Sequence of Scenes:
 * - Scene 1: Cinematic Opening Hero (Vector couple artwork, lanterns, petals, Tangerine names, unrolling parchment)
 * - Scene 2: Wedding Countdown (Tabular serif numerals, Days/Hours/Mins/Secs, RSVP Joyfully & The Celebrations)
 * - Scene 3-10: Traditional 3D Animated Wedding Book (Cover -> Day 1 -> Day 2 -> Primary Venue -> Secondary Venue -> Book closes -> Final Cover & Concierge)
 */
export default function CinematicInvitation({ onSwitchToClassic, onOpenRsvp }) {
  // Ensure smooth scroll and title
  useEffect(() => {
    document.title = 'Tanishq & Shivangee • Cinematic Wedding Invitation';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#F0E3D4] text-[#344A3B] overflow-x-clip selection:bg-[#B48A43]/20">
      
      {/* 1. Ambient Wedding Soundtrack Engine */}
      <AudioPlayer autoStart={true} />

      {/* 2. Top Minimalist Return to Classic / Navigation Pill */}
      <header className="fixed top-3.5 right-3.5 sm:top-5 sm:right-6 z-50 flex items-center gap-2">
        {onSwitchToClassic && (
          <button
            type="button"
            onClick={onSwitchToClassic}
            className="px-3.5 py-1.5 rounded-full bg-[#F0E3D4]/92 border border-[#B48A43]/40 text-[#344A3B] text-[10.5px] sm:text-[11px] font-cormorant uppercase tracking-[0.18em] font-semibold hover:bg-[#344A3B] hover:text-[#F0E3D4] transition-all shadow-xs flex items-center gap-1.5 cursor-pointer backdrop-blur-md"
          >
            <span>← Classic View</span>
          </button>
        )}
      </header>

      {/* 3. Master Cinematic Scroll Flow */}
      <main className="w-full">
        {/* SCENE 1: Floral Opening & Unrolling Parchment */}
        <Segment1Hero />

        {/* SCENE 2: Wedding Countdown Section */}
        <WeddingCountdown onOpenRsvp={onOpenRsvp} />

        {/* SCENES 3 to 10: Traditional Animated 3D Wedding Book & Concierge */}
        <WeddingBook />
      </main>
    </div>
  );
}
