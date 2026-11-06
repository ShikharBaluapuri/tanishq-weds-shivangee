import React, { useEffect } from 'react';
import Segment1Hero from './Segment1Hero';
import AudioPlayer from '../AudioPlayer';

/**
 * Root Conductor for the Cinematic Wedding Invitation Experience
 * Modular architecture:
 * - Segment 1: Scroll-Driven Cinematic Hero (Artwork, Hanging Lanterns, Tangerine Calligraphy)
 * - Future Segments (Segment 2, Segment 3...) will slot sequentially below Segment 1.
 */
export default function CinematicInvitation({ onSwitchToClassic }) {
  // Ensure smooth scroll and standard background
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
            onClick={onSwitchToClassic}
            className="px-3.5 py-1.5 rounded-full bg-[#F0E3D4]/92 border border-[#B48A43]/40 text-[#344A3B] text-[10.5px] sm:text-[11px] font-cormorant uppercase tracking-[0.18em] font-semibold hover:bg-[#344A3B] hover:text-[#F0E3D4] transition-all shadow-xs flex items-center gap-1.5 cursor-pointer backdrop-blur-md"
          >
            <span>← Classic View</span>
          </button>
        )}
      </header>

      {/* 3. SEGMENT 1: Scroll-Driven Cinematic Hero */}
      <main className="w-full">
        <Segment1Hero />

        {/* -------------------------------------------------------------
            FUTURE SEGMENTS EXTENSION POINT (Segment 2, Segment 3...)
            Reserved cleanly for upcoming segments per user instructions.
            ------------------------------------------------------------- */}
      </main>
    </div>
  );
}
