import React from 'react';
import { motion } from 'framer-motion';

/**
 * High-Performance Responsive Artwork Canvas
 * Houses the user's authentic supplied wedding artwork: /artwork/untitled-design.svg (810 x 1440)
 * Displays the illustrated Indian wedding couple, warm ivory textured setting, and cascading pink flowers.
 * Sized responsively to cover the entire phone viewport with zero white gaps, zero black strips, and zero seams.
 * Remains persistent across all cinematic stages.
 */
export default function ArtworkCanvas({
  scale = 1,
  y = 0,
  opacity = 1,
  scrimOpacity = 0,
  artworkSrc = '/artwork/untitled-design.svg',
  className = ''
}) {
  return (
    <div
      className={`absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center bg-[#FDFBF7] select-none pointer-events-none ${className}`}
    >
      {/* Background Warm Ivory Base Tone matching artwork paper */}
      <div className="absolute inset-0 bg-[#FDFBF7] pointer-events-none" />

      {/* Main Persistent Vector / Raster Composite Artwork */}
      <motion.div
        style={{
          scale,
          y,
          opacity,
          willChange: 'transform, opacity'
        }}
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
      >
        <img
          src={artworkSrc}
          alt="Tanishq and Shivangee Illustrated Royal Wedding Setting"
          className="w-full h-full object-cover object-[center_60%] sm:object-[center_55%] pointer-events-none select-none"
          loading="eager"
          decoding="async"
        />
      </motion.div>

      {/* Subtle Localized Readability Scrim (adjusted per scene to ensure foreground text is crisp) */}
      {scrimOpacity > 0 && (
        <motion.div
          style={{ opacity: scrimOpacity }}
          className="absolute inset-0 bg-[#FDFBF7]/35 pointer-events-none backdrop-blur-[1px]"
        />
      )}
    </div>
  );
}
