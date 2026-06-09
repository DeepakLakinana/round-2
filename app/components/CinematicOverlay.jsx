'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function CinematicOverlay({ stage }) {
  const [textStage, setTextStage] = useState(0);

  useEffect(() => {
    if (stage === 'crash') {
      const timers = [
        setTimeout(() => setTextStage(1), 500),
        setTimeout(() => setTextStage(2), 1500),
        setTimeout(() => setTextStage(3), 2500),
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, [stage]);

  if (stage !== 'crash') return null;

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-start justify-center h-full text-2xl md:text-4xl leading-relaxed space-y-6">
      {textStage >= 1 && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-shadow-red"
        >
          {'>'} CRITICAL SYSTEM FAILURE.
        </motion.div>
      )}
      
      {textStage >= 2 && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-shadow-red"
        >
          {'>'} SIGNAL LOST.
        </motion.div>
      )}

      {textStage >= 3 && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-shadow-red flex items-center"
        >
          {'>'} SUBJECT LOCATION: UNKNOWN.
          <span className="ml-4 w-4 md:w-6 h-6 md:h-10 bg-[#ff3040] cursor-blink inline-block shadow-[0_0_15px_rgba(255,48,64,0.8)]" />
        </motion.div>
      )}

      {textStage < 3 && textStage >= 1 && (
        <div className="flex items-center">
          <span className="ml-4 w-4 md:w-6 h-6 md:h-10 bg-[#ff3040] cursor-blink inline-block shadow-[0_0_15px_rgba(255,48,64,0.8)]" />
        </div>
      )}
    </div>
  );
}
