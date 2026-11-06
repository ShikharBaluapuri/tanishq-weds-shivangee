import React from 'react';
import { motion } from 'framer-motion';

/**
 * High-Performance Responsive Artwork Canvas
 * Houses the user's authentic vector artwork: /artwork/wedding-couple-artwork.svg (903 x 1280)
 * Displays the illustrated Indian wedding couple with full richness, vibrant pink bridal lehenga,
 * gold-embroidered sherwani, warm ivory background, and cascading bougainvillea.
 * NOTE: Zero overlaid fading gradients over the couple so they remain vivid, clear, and rich.
 */
export default function ArtworkCanvas({
  scale = 1,
  y = 0,
  opacity = 1,
  artworkSrc = '/artwork/wedding-couple-artwork.svg',
  className = ''
}) {
  return (
    <div
      className={`absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center bg-[#F0E3D4] select-none pointer-events-none ${className}`}
    >
      {/* Background Warm Ivory Base */}
      <div className="absolute inset-0 bg-[#F0E3D4] pointer-events-none" />

      {/* Subtle Fine Paper Texture */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(180, 138, 67, 0.05) 0%, transparent 70%), radial-gradient(rgba(52, 74, 59, 0.03) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 28px 28px'
        }}
      />

      {/* Main Vector Artwork with GPU Transform */}
      <motion.div
        style={{
          scale,
          y,
          opacity,
          willChange: 'transform, opacity'
        }}
        className="relative w-full h-full max-w-[640px] max-h-[100dvh] flex items-center justify-center"
      >
        <img
          src={artworkSrc}
          alt="Tanishq and Shivangee Illustrated Royal Wedding Setting"
          className="w-full h-full object-contain object-center pointer-events-none drop-shadow-[0_12px_40px_rgba(44,62,52,0.08)] transform -translate-y-4 sm:translate-y-0 scale-[1.08] sm:scale-100"
          loading="eager"
          decoding="async"
        />
      </motion.div>
    </div>
  );
}
