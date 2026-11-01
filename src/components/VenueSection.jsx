import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Home, Waves, Trees, Sparkles, Copy, Check } from 'lucide-react';
import { BotanicalDivider } from './BespokeIcons';

export default function VenueSection() {
  const [copiedText, setCopiedText] = useState('');
  const [selectedVenue, setSelectedVenue] = useState('primary'); // 'primary' | 'secondary'
  const [activeSubVenue, setActiveSubVenue] = useState('the-deck');

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(''), 2500);
  };

  const VENUES = {
    primary: {
      key: 'primary',
      badge: 'Primary Venue',
      name: 'The Waterstone Resort',
      address: 'Nagpur Road, Chhindwara, Madhya Pradesh, 480001, India',
      mapEmbedUrl: 'https://maps.google.com/maps?q=The+Waterstone+Resort+Nagpur+Road+Chhindwara+Madhya+Pradesh+480001&t=&z=14&ie=UTF8&iwloc=&output=embed',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=The+Waterstone+Resort+Nagpur+Road+Chhindwara+Madhya+Pradesh+480001',
      copyAddressText: 'The Waterstone Resort, Nagpur Road, Chhindwara, Madhya Pradesh, 480001, India'
    },
    secondary: {
      key: 'secondary',
      badge: 'Secondary Venue',
      name: 'Hotel The Karan',
      address: 'Gram Sarra, Nagpur Road, Chandangaon, Chhindwara, Madhya Pradesh 480001, India',
      mapEmbedUrl: 'https://maps.google.com/maps?q=Hotel+The+Karan+Gram+Sarra+Nagpur+Road+Chandangaon+Chhindwara+Madhya+Pradesh+480001&t=&z=15&ie=UTF8&iwloc=&output=embed',
      directionsUrl: 'https://maps.app.goo.gl/bHtM2vUZE9Qa84XY6',
      copyAddressText: 'Hotel The Karan, Gram Sarra, Nagpur Road, Chandangaon, Chhindwara, Madhya Pradesh 480001, India'
    }
  };

  const currentVenue = VENUES[selectedVenue];

  const SUB_VENUES = [
    {
      id: 'the-deck',
      name: 'The Deck – Lake Side',
      tagline: 'Scenic Lakeside Promenade',
      icon: Waves,
      events: 'Barat Prasthan, Varmala aur Phere (The Wedding)',
      description: 'Tranquil open-air deck along the water with panoramic vistas, hosting the sacred Vedic Phere.'
    },
    {
      id: 'the-pool-side',
      name: 'The Pool Side – Courtyard',
      tagline: 'Sunlit Courtyard & Cabanas',
      icon: Sparkles,
      events: 'Rangrez Haldi Carnival, Phool & Pool Party',
      description: 'Festive marigold courtyard with refreshing mist, music, and poolside lunch feast.'
    },
    {
      id: 'the-hut',
      name: 'The Hut – Garden Estate',
      tagline: 'Manicured Lawns & Pavilion',
      icon: Trees,
      events: 'Ganesh Poojan, Sangeet & Sajan Goth Lunch',
      description: 'Expansive wooden pavilion surrounded by lush emerald greenery for musical nights and royal banquets.'
    }
  ];

  return (
    <section id="venue-section" className="relative py-24 px-4 sm:px-6 bg-[#F5F0E5] overflow-hidden bg-paper-texture">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header with Refined Scroll Reveal */}
        <motion.div 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14"
        >
          <span className="font-cormorant uppercase text-xs tracking-[0.3em] text-[#657968] font-semibold">
            Location &amp; Concierge
          </span>
          <h3 className="font-cormorant text-4xl sm:text-5xl font-normal text-[#343F35] mt-2 tracking-tight">
            The Wedding Destinations
          </h3>
          <p className="font-cormorant italic text-[#657968] text-base max-w-md mx-auto mt-2">
            The Waterstone Resort • Hotel The Karan • Chhindwara, Madhya Pradesh
          </p>
          <BotanicalDivider className="w-full max-w-xs mx-auto my-5 text-[#C3A56B]" />
        </motion.div>

        {/* Grid: Main Venue Card + Residence Concierge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Venue Card with Interactive Switcher */}
          <div className="lg:col-span-7 bg-[#FDFBF7] rounded-3xl p-7 sm:p-9 border border-[#C3A56B]/30 shadow-botanical">
            
            {/* Interactive Venue Switcher Segmented Control */}
            <div className="flex items-center justify-start mb-6">
              <div 
                role="tablist" 
                aria-label="Wedding Venue Switcher"
                className="inline-flex p-1 rounded-full bg-[#EAE2D3]/70 border border-[#C3A56B]/35 shadow-xs"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-primary-venue"
                  aria-selected={selectedVenue === 'primary'}
                  aria-controls="panel-venue"
                  onClick={() => setSelectedVenue('primary')}
                  className={`px-5 sm:px-6 py-2 rounded-full font-cormorant uppercase text-xs sm:text-sm tracking-[0.18em] font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#41584C]/40 ${
                    selectedVenue === 'primary'
                      ? 'bg-[#41584C] text-[#F5F0E5] shadow-sm'
                      : 'text-[#343F35] hover:text-[#41584C]'
                  }`}
                >
                  Primary Venue
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-secondary-venue"
                  aria-selected={selectedVenue === 'secondary'}
                  aria-controls="panel-venue"
                  onClick={() => setSelectedVenue('secondary')}
                  className={`px-5 sm:px-6 py-2 rounded-full font-cormorant uppercase text-xs sm:text-sm tracking-[0.18em] font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#41584C]/40 ${
                    selectedVenue === 'secondary'
                      ? 'bg-[#41584C] text-[#F5F0E5] shadow-sm'
                      : 'text-[#343F35] hover:text-[#41584C]'
                  }`}
                >
                  Secondary Venue
                </button>
              </div>
            </div>

            {/* Venue Content with Smooth Fade and Vertical Transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentVenue.key}
                id="panel-venue"
                role="tabpanel"
                aria-labelledby={selectedVenue === 'primary' ? 'tab-primary-venue' : 'tab-secondary-venue'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-2 text-[#657968] font-cormorant uppercase text-xs tracking-[0.2em] font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5 text-[#41584C]" />
                  <span>{currentVenue.badge}</span>
                </div>

                <h4 className="font-cormorant text-3xl font-medium text-[#343F35] mb-1">
                  {currentVenue.name}
                </h4>

                <p className="text-xs sm:text-sm text-[#657968] font-sans mb-5 leading-relaxed">
                  {currentVenue.address}
                </p>

                {/* Embedded Map */}
                <div className="relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden border border-[#C3A56B]/30 mb-6 bg-[#EAE2D3] shadow-inner">
                  <iframe
                    key={currentVenue.key}
                    title={`${currentVenue.name} Google Map`}
                    src={currentVenue.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={currentVenue.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#41584C] text-[#F5F0E5] font-cormorant uppercase tracking-[0.15em] text-xs font-semibold hover:bg-[#2C3E34] transition-all shadow-xs"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#C3A56B]" />
                    <span>Get Directions (Google Maps)</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => copyToClipboard(currentVenue.copyAddressText, currentVenue.key)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C3A56B]/30 text-[#343F35] font-cormorant uppercase tracking-[0.15em] text-xs hover:bg-[#EAE2D3]/40 transition-all cursor-pointer"
                  >
                    {copiedText === currentVenue.key ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#C3A56B]" />
                    )}
                    <span>{copiedText === currentVenue.key ? 'Copied' : 'Copy Address'}</span>
                  </button>
                </div>

                {/* Resort Campus Spot Guide — strictly preserved for Primary Venue */}
                {selectedVenue === 'primary' && (
                  <div className="mt-8 pt-6 border-t border-[#C3A56B]/20">
                    <span className="font-cormorant uppercase text-xs tracking-[0.2em] text-[#657968] font-semibold block mb-3">
                      Resort Campus Spot Guide
                    </span>

                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {SUB_VENUES.map((sub) => {
                        const isSelected = activeSubVenue === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => setActiveSubVenue(sub.id)}
                            className={`p-2.5 rounded-xl border text-left transition-all text-xs ${
                              isSelected 
                                ? 'border-[#41584C] bg-[#EAE2D3]/70 text-[#343F35] font-semibold' 
                                : 'border-[#C3A56B]/20 bg-white text-[#657968] hover:border-[#C3A56B]/40'
                            }`}
                          >
                            <span className="block truncate font-cormorant text-sm">{sub.name.split('–')[0]}</span>
                          </button>
                        );
                      })}
                    </div>

                    {(() => {
                      const current = SUB_VENUES.find(s => s.id === activeSubVenue) || SUB_VENUES[0];
                      return (
                        <div className="p-4 rounded-xl bg-[#EAE2D3]/50 border border-[#C3A56B]/20 text-xs font-sans text-[#343F35]">
                          <div className="font-cormorant text-base font-semibold text-[#343F35] mb-1">{current.name}</div>
                          <p className="text-[#657968] mb-2">{current.description}</p>
                          <span className="inline-block px-2.5 py-0.5 rounded bg-white text-[11px] font-medium text-[#41584C] border border-[#C3A56B]/20">
                            Event: {current.events}
                          </span>
                        </div>
                      );
                    })()}
                  </div>
                )}

                {/* Hospitality Note for Secondary Venue without invented spots */}
                {selectedVenue === 'secondary' && (
                  <div className="mt-8 pt-6 border-t border-[#C3A56B]/20">
                    <span className="font-cormorant uppercase text-xs tracking-[0.2em] text-[#657968] font-semibold block mb-2">
                      Guest Hospitality &amp; Accommodations
                    </span>
                    <div className="p-4 rounded-xl bg-[#EAE2D3]/50 border border-[#C3A56B]/20 text-xs font-sans text-[#343F35] leading-relaxed">
                      <p className="text-[#657968] mb-2">
                        Welcoming our cherished outstation guests and family. Conveniently situated along Nagpur Road in Chandangaon, offering serene accommodations and dedicated hospitality for the wedding celebrations.
                      </p>
                      <span className="inline-block px-2.5 py-0.5 rounded bg-white text-[11px] font-medium text-[#41584C] border border-[#C3A56B]/20">
                        Convenient transit to The Waterstone Resort celebrations
                      </span>
                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>

          </div>

          {/* Residence Concierge Card */}
          <div className="lg:col-span-5 bg-[#FDFBF7] rounded-3xl p-7 sm:p-9 border border-[#C3A56B]/30 shadow-botanical flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#657968] font-cormorant uppercase text-xs tracking-[0.2em] font-semibold mb-2">
                <Home className="w-3.5 h-3.5 text-[#41584C]" />
                <span>Residence RSVP</span>
              </div>

              <h4 className="font-cormorant text-2xl sm:text-3xl font-medium text-[#343F35] mb-1">
                Dr. Nidhi &amp; Mr. Manish Baluapuri
              </h4>
              <p className="font-cormorant italic text-xs sm:text-sm text-[#657968] mb-4">
                White Bungalow
              </p>

              <div className="p-4 rounded-2xl bg-[#EAE2D3]/50 border border-[#C3A56B]/20 text-xs font-sans text-[#343F35] leading-relaxed mb-6">
                <p className="font-medium text-[#343F35]">House No. 89, White Bungalow,</p>
                <p>Maharishi Valmiki Ward, Adarsh Nagar,</p>
                <p>Parasia Road, Chhindwara, Madhya Pradesh 480001.</p>
              </div>

              <p className="text-xs font-cormorant italic text-[#657968] leading-relaxed mb-6">
                Our home doors are warmly open for family greetings, morning tea, and blessings throughout the wedding celebrations.
              </p>
            </div>

            <div className="flex gap-3">
              <a
                href="https://maps.app.goo.gl/eeZJ91HzoFJ98fed7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 rounded-full border border-[#C3A56B]/30 bg-white text-[#343F35] hover:bg-[#EAE2D3]/40 font-cormorant uppercase tracking-[0.15em] text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5 shadow-xs"
              >
                <Navigation className="w-3 h-3 text-[#41584C]" />
                <span>Residence Map</span>
              </a>

              <button
                type="button"
                onClick={() => copyToClipboard('House No. 89, White Bungalow, Maharishi Valmiki Ward, Adarsh Nagar, Parasia Road, Chhindwara, Madhya Pradesh 480001', 'home')}
                className="px-5 py-2.5 rounded-full border border-[#C3A56B]/30 text-[#343F35] font-cormorant uppercase tracking-[0.15em] text-xs hover:bg-[#EAE2D3]/40 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedText === 'home' ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3 text-[#C3A56B]" />}
                <span>{copiedText === 'home' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
