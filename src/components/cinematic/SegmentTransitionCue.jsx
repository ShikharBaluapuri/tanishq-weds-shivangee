import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * Segment 1 -> Segment 2 Transition Cue
 * Elegant antique gold scroll prompt that emerges as Segment 1 reaches completion.
 * Establishes a clean architectural hook for Segment 2.
 */
export default function SegmentTransitionCue({
  opacity = 0,
  y = 0,
  className = ''
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      style={{ opacity, y }}
      className={`absolute bottom-6 sm:bottom-8 inset-x-0 flex flex-col items-center justify-center text-center pointer-events-none select-none z-20 ${className}`}
    >
      <div className="flex flex-col items-center gap-1.5 px-4 py-2 rounded-full bg-[#F0E3D4]/85 border border-[#B48A43]/30 backdrop-blur-xs shadow-sm">
        <span className="font-cormorant uppercase text-[10px] sm:text-[11px] tracking-[0.26em] text-[#344A3B] font-semibold">
          Scroll to Unfold the Celebration
        </span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-3.5 h-3.5 text-[#B48A43]" />
        </motion.div>
      </div>
    </motion.div>
  );
}
