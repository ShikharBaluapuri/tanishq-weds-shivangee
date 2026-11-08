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
      // Explicit classic view override
      if (params.get('view') === 'classic' || params.get('mode') === 'classic') {
        return false;
      }
      // Envelope opens directly into Cinematic / Story mode as default primary experience
      return true;
    }
    return true;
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
      const params = new URLSearchParams(window.location.search);
      return params.has('opened') || params.get('opened') === 'true';
    }
    return false;
  });

  // Lock body scroll while opening envelope is visible, unlock cleanly when opened
  useEffect(() => {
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
  }, [hasOpenedInvitation]);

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

  const handleSwitchToClassic = () => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      if (window.history) {
        window.history.pushState({}, '', '?view=classic');
      }
    }
    setIsCinematicMode(false);
  };

  // Deterministically anchor Classic View to the very top upon entry
  useEffect(() => {
    if (!isCinematicMode && typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

      const rAF1 = requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        const rAF2 = requestAnimationFrame(() => {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        });
        return () => cancelAnimationFrame(rAF2);
      });
      return () => cancelAnimationFrame(rAF1);
    }
  }, [isCinematicMode]);

  const handleEnterStoryMode = () => {
    setIsCinematicMode(true);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      if (window.history) {
        window.history.pushState({}, '', '?mode=cinematic');
      }
    }
  };

  return (
    <>
      {/* 1. Wax Seal Envelope Preloader: Full-screen opening ceremony on initial load */}
      <WaxSealPreloader
        onOpenInvitation={handleOpenInvitation}
        initialOpen={hasOpenedInvitation}
      />

      {isCinematicMode ? (
        <>
          <CinematicInvitation
            isEnvelopeOpened={hasOpenedInvitation}
            onOpenRsvp={() => setIsRsvpOpen(true)}
            onSwitchToClassic={handleSwitchToClassic}
          />
          <RsvpModal
            isOpen={isRsvpOpen}
            onClose={() => setIsRsvpOpen(false)}
          />
        </>
      ) : (
        <div className="min-h-screen bg-[#F5F0E5] text-[#343F35] relative font-sans">
          {/* Ambient Indian Classical Shehnai / Flute Music Player */}
          <AudioPlayer autoStart={hasOpenedInvitation} />

          {/* Floating Top Navigation Bar (Clean & Uncrowded, Story button removed) */}
          <Navbar
            onOpenRsvp={() => setIsRsvpOpen(true)}
            onEnterStoryMode={handleEnterStoryMode}
          />

          {/* Main Royal Wedding Sections */}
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

          {/* Mobile-first sticky bottom navigation dock */}
          <MobileNavigation 
            onOpenRsvp={() => setIsRsvpOpen(true)} 
            onEnterStoryMode={handleEnterStoryMode} 
          />

          {/* Multi-Step RSVP & Boarding Pass Modal */}
          <RsvpModal 
            isOpen={isRsvpOpen} 
            onClose={() => setIsRsvpOpen(false)} 
          />

          {/* Family Host Admin Dashboard Modal */}
          <AdminDashboardModal 
            isOpen={isAdminOpen} 
            onClose={() => setIsAdminOpen(false)} 
          />
        </div>
      )}
    </>
  );
}
