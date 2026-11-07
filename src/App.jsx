import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import WaxSealPreloader from './components/WaxSealPreloader';
import HeroSection from './components/HeroSection';
import ItinerarySection from './components/ItinerarySection';
import VenueSection from './components/VenueSection';
import WallOfBlessings from './components/WallOfBlessings';
import RollOfHonor from './components/RollOfHonor';
import RsvpModal from './components/RsvpModal';
import AdminDashboardModal from './components/AdminDashboardModal';
import AudioPlayer from './components/AudioPlayer';
import MobileNavigation from './components/MobileNavigation';
import CinematicInvitation from './components/cinematic/CinematicInvitation';

export default function App() {
  const [isCinematicMode, setIsCinematicMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.has('cinematic') || params.get('mode') === 'cinematic' || window.location.pathname.startsWith('/cinematic');
    }
    return false;
  });
  const [isRsvpOpen, setIsRsvpOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).has('rsvp');
    }
    return false;
  });
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [hasOpenedInvitation, setHasOpenedInvitation] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).has('opened');
    }
    return false;
  });

  // Lock body scroll while opening envelope is visible, unlock cleanly when opened or in cinematic mode
  useEffect(() => {
    if (isCinematicMode) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      return;
    }
    if (!hasOpenedInvitation) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [hasOpenedInvitation, isCinematicMode]);

  // Handle instant anchor scrolling on page load
  useEffect(() => {
    if (hasOpenedInvitation && typeof window !== 'undefined' && window.location.hash) {
      const id = window.location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'instant', block: 'start' });
        }, 50);
      }
    }
  }, [hasOpenedInvitation]);

  const handleOpenInvitation = () => {
    setHasOpenedInvitation(true);
  };

  const handleScrollToItinerary = () => {
    const el = document.getElementById('itinerary');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnterStoryMode = () => {
    setIsCinematicMode(true);
    if (typeof window !== 'undefined' && window.history) {
      window.history.pushState({}, '', '?mode=cinematic');
    }
  };

  if (isCinematicMode) {
    return (
      <>
        <CinematicInvitation
          onOpenRsvp={() => setIsRsvpOpen(true)}
          onSwitchToClassic={() => {
            setIsCinematicMode(false);
            if (typeof window !== 'undefined' && window.history) {
              window.history.pushState({}, '', window.location.pathname);
            }
          }}
        />
        <RsvpModal
          isOpen={isRsvpOpen}
          onClose={() => setIsRsvpOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#343F35] relative font-sans">
      {/* Dev / Review Pill to Switch to Cinematic View */}
      <aside className="fixed top-3.5 left-3.5 z-40 hidden sm:block">
        <button
          onClick={() => {
            setIsCinematicMode(true);
            if (typeof window !== 'undefined' && window.history) {
              window.history.pushState({}, '', '?mode=cinematic');
            }
          }}
          className="px-3 py-1.5 rounded-full bg-[#41584C]/90 text-[#F5F0E5] text-[10.5px] font-cormorant uppercase tracking-[0.16em] font-medium border border-[#C3A56B]/40 shadow-xs hover:bg-[#2C3E34] transition-all cursor-pointer backdrop-blur-xs flex items-center gap-1.5"
          title="Preview the Scroll-Driven Cinematic Wedding Invitation"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C3A56B] animate-pulse" />
          <span>Cinematic Preview</span>
        </button>
      </aside>
      {/* 1. Wax Seal Envelope Preloader (Full screen initial experience) */}
      <WaxSealPreloader onOpenInvitation={handleOpenInvitation} initialOpen={hasOpenedInvitation} />

      {/* 2. Ambient Indian Classical Shehnai / Flute Music Player */}
      <AudioPlayer autoStart={hasOpenedInvitation} />

      {/* 3. Floating Top Navigation Bar */}
      <Navbar onOpenRsvp={() => setIsRsvpOpen(true)} onEnterStoryMode={handleEnterStoryMode} />

      {/* 4. Main Royal Wedding Sections */}
      <main>
        {/* Sacred Invocation & Couple Hero */}
        <HeroSection 
          onOpenRsvp={() => setIsRsvpOpen(true)} 
          onScrollToItinerary={handleScrollToItinerary}
          onEnterStoryMode={handleEnterStoryMode}
        />

        {/* Dynamic Theme-Shifting Itinerary */}
        <ItinerarySection />

        {/* Resort Venue & Residence Concierge */}
        <VenueSection />

        {/* Real-time Wall of Blessings */}
        <WallOfBlessings onOpenBlessingModal={() => setIsRsvpOpen(true)} />

        {/* Family Credits & Quick Contacts */}
        <RollOfHonor onOpenAdminModal={() => setIsAdminOpen(true)} />
      </main>

      {/* 5. Mobile-first sticky bottom navigation dock */}
      <MobileNavigation 
        onOpenRsvp={() => setIsRsvpOpen(true)} 
        onEnterStoryMode={handleEnterStoryMode} 
      />

      {/* 6. Multi-Step RSVP & Boarding Pass Modal */}
      <RsvpModal 
        isOpen={isRsvpOpen} 
        onClose={() => setIsRsvpOpen(false)} 
      />

      {/* 7. Family Host Admin Dashboard Modal */}
      <AdminDashboardModal 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
      />
    </div>
  );
}
