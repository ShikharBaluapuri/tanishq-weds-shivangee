import React from 'react';
import { Calendar, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';

export default function MobileNavigation({ onOpenRsvp, onEnterStoryMode }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] pointer-events-none">
      <nav 
        aria-label="Mobile Navigation Dock"
        className="glass-ivory mx-auto max-w-sm rounded-full p-1.5 shadow-2xl border border-[#C3A56B]/40 flex items-center justify-around pointer-events-auto"
      >
        <button
          onClick={() => scrollTo('itinerary')}
          className="flex flex-col items-center justify-center py-1 px-2.5 text-[9.5px] font-cormorant uppercase tracking-wider text-[#343F35] hover:text-[#41584C] transition-colors"
        >
          <Calendar className="w-3.5 h-3.5 text-[#C3A56B] mb-0.5" />
          <span>Events</span>
        </button>

        <button
          onClick={() => scrollTo('venue-section')}
          className="flex flex-col items-center justify-center py-1 px-2.5 text-[9.5px] font-cormorant uppercase tracking-wider text-[#343F35] hover:text-[#41584C] transition-colors"
        >
          <MapPin className="w-3.5 h-3.5 text-[#41584C] mb-0.5" />
          <span>Venue</span>
        </button>

        {onEnterStoryMode && (
          <button
            onClick={onEnterStoryMode}
            className="flex flex-col items-center justify-center py-1 px-2.5 text-[9.5px] font-cormorant uppercase tracking-wider text-[#343F35] hover:text-[#41584C] transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C3A56B] mb-0.5" />
            <span>Story</span>
          </button>
        )}

        <button
          onClick={onOpenRsvp}
          className="flex items-center gap-1.5 py-1.5 px-3.5 rounded-full bg-[#41584C] text-[#F5F0E5] text-[10.5px] font-cormorant uppercase tracking-wider font-semibold shadow-sm border border-[#C3A56B]/40 hover:bg-[#2C3E34] transition-all"
        >
          <CheckCircle2 className="w-3 h-3 text-[#C3A56B]" />
          <span>RSVP</span>
        </button>
      </nav>
    </div>
  );
}
