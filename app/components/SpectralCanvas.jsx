'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target } from 'lucide-react';

const TARGETS = [
  { id: 'mars', top: '30%', left: '20%', label: 'MARS', rawSig: '#9F8B9C', offset: '+022727' },
  { id: 'jupiter', top: '60%', left: '75%', label: 'JUPITER', rawSig: '#D1D2E1', offset: '+031315' },
  { id: 'saturn', top: '45%', left: '50%', label: 'SATURN', rawSig: '#1029AB', offset: '+021111' },
  { id: 'polaris', top: '20%', left: '80%', label: 'POLARIS', rawSig: '#768CD0', offset: '+02111F' }
];

export default function SpectralCanvas({ stage }) {
  const [activeTarget, setActiveTarget] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    // Only update if a target is active so we can make the tooltip follow
    if (activeTarget) {
      setMousePos({ x: e.clientX, y: e.clientY });
    }
  };

  const isVictoryOrGlitch = stage === 'victory' || stage === 'glitch' || stage === 'crash';
  const isCrash = stage === 'crash';

  if (isCrash) return null;

  return (
    <div 
      className={`relative w-full h-full border border-[var(--cyan)] bg-black/50 overflow-hidden ${stage === 'glitch' ? 'glitch-active' : ''}`}
      onMouseMove={handleMouseMove}
    >
      <div className="absolute top-4 left-4 z-20 flex gap-4 text-xs font-mono">
        <div className="bg-black/80 px-2 py-1 border border-white/20">
          DATA FORMAT: [RR][GG][BB]
        </div>
        <div className="bg-[var(--cyan)]/20 text-[var(--cyan)] px-2 py-1 border border-[var(--cyan)] shadow-[0_0_10px_rgba(0,240,255,0.3)]">
          SYSTEM LOG: Active Filter = BLUE
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isVictoryOrGlitch ? (
          <motion.img
            key="nebula"
            src="/nebula.png"
            alt="Spectral Archive Nebula"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 1 }}
            className={`absolute inset-0 w-full h-full object-cover mix-blend-screen`}
          />
        ) : (
          <motion.img
            key="childhood"
            src="/childhood.png"
            alt="Restored Visuals"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 2 }}
            className={`absolute inset-0 w-full h-full object-cover ${stage === 'glitch' ? 'image-inverted' : ''}`}
          />
        )}
      </AnimatePresence>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Targets */}
      {!isVictoryOrGlitch && TARGETS.map((target) => (
        <div
          key={target.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-crosshair z-10"
          style={{ top: target.top, left: target.left }}
          onMouseEnter={(e) => {
            setActiveTarget(target);
            setMousePos({ x: e.clientX, y: e.clientY });
          }}
          onMouseLeave={() => setActiveTarget(null)}
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[var(--cyan)]"
          >
            <Target size={32} strokeWidth={1} />
          </motion.div>
        </div>
      ))}

      {/* Spectrometer Tooltip Overlay */}
      <AnimatePresence>
        {activeTarget && !isVictoryOrGlitch && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed z-50 pointer-events-none bg-black/90 border border-[var(--magenta)] p-3 shadow-[0_0_15px_rgba(255,45,120,0.4)] backdrop-blur-md"
            style={{ 
              top: mousePos.y + 20, 
              left: mousePos.x + 20 
            }}
          >
            <div className="text-[var(--magenta)] text-xs mb-1 tracking-widest font-bold">
              // SPECTROMETER_READING
            </div>
            <div className="text-white font-mono text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-gray-400">TARGET:</span>
                <span className="text-[var(--cyan)]">{activeTarget.label}</span>
              </div>
              <div className="flex justify-between gap-4 mt-1">
                <span className="text-gray-400">RAW_SIG:</span>
                <span className="text-white">{activeTarget.rawSig}</span>
              </div>
              <div className="flex justify-between gap-4 mt-1 border-b border-white/20 pb-1">
                <span className="text-gray-400">OFFSET:</span>
                <span className="text-[var(--green)]">{activeTarget.offset}</span>
              </div>
              <div className="flex justify-between gap-4 mt-1 pt-1 text-xs text-[var(--red)] animate-pulse">
                <span>[CORRUPTED_DATA]</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
