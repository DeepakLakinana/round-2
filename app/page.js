'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CyberTerminal from './components/CyberTerminal';
import SpectralCanvas from './components/SpectralCanvas';
import CinematicOverlay from './components/CinematicOverlay';

const RIDDLES = [
  "SEQ_01: I am the god of war, painted in rust and dust.",
  "SEQ_02: I am the king of the gods, a giant of storms.",
  "SEQ_03: I wear a crown of ice and rock, dancing in the dark.",
  "SEQ_04: I am the anchor of the sky, guiding lost sailors home."
];

export default function Page() {
  const [input, setInput] = useState('');
  const [shakeError, setShakeError] = useState(false);
  const [stage, setStage] = useState('puzzle'); // puzzle, victory, glitch, crash

  const handleSubmit = (e) => {
    e.preventDefault();
    if (stage !== 'puzzle') return;

    if (input.toUpperCase() === 'C3F6BCEF') {
      // Trigger Cinematic Sequence
      setStage('victory');
      
      // T=4s: Glitch
      setTimeout(() => {
        setStage('glitch');
      }, 4000);

      // T=5s: Crash
      setTimeout(() => {
        setStage('crash');
      }, 5000);
    } else {
      // Trigger Shake Error
      setShakeError(true);
      setTimeout(() => setShakeError(false), 500);
    }
  };

  if (stage === 'crash') {
    return (
      <CyberTerminal stage={stage}>
        <CinematicOverlay stage={stage} />
      </CyberTerminal>
    );
  }

  const isVictoryOrGlitch = stage === 'victory' || stage === 'glitch';

  return (
    <CyberTerminal stage={stage}>
      {/* Header */}
      <header className={`px-6 py-4 border-b border-[var(--cyan)] flex justify-between items-center bg-black/40 ${isVictoryOrGlitch ? 'opacity-0 transition-opacity duration-1000' : ''}`}>
        <div className="flex space-x-4 items-center">
          <span className="text-[var(--cyan)]">[RE:WIND OS v0.9.7]</span>
          <span className="text-white">|</span>
          <span className="text-white tracking-widest font-bold">PROJECT HOURGLASS</span>
          <span className="text-white">|</span>
          <span className="text-gray-400">SUBJECT: SAM</span>
        </div>
        <div className="flex items-center space-x-2 border border-[var(--green)] px-3 py-1 bg-[var(--green)]/10 text-shadow-green">
          <div className="w-2 h-2 rounded-full bg-[var(--green)] animate-pulse shadow-[0_0_8px_rgba(0,255,136,1)]" />
          <span className="text-[var(--green)] text-sm tracking-widest">ACTIVE</span>
        </div>
      </header>

      {/* Alert Banner */}
      <div className={`w-full bg-[var(--red)]/20 border-b border-[var(--red)] py-2 px-6 flex items-center ${isVictoryOrGlitch ? 'opacity-0 transition-opacity duration-1000' : ''}`}>
        <span className="text-[var(--red)] font-bold tracking-widest text-sm text-shadow-red animate-pulse">
          MEMORY SECTOR: PLANETARIUM SPECTRAL ARCHIVE - VISUAL DATA ENCRYPTED. INITIATE STAR SCANNER OVERRIDE.
        </span>
      </div>

      {isVictoryOrGlitch && stage !== 'glitch' && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-24 left-1/2 -translate-x-1/2 z-50 bg-[var(--green)]/20 border border-[var(--green)] px-8 py-4 text-center shadow-[0_0_20px_rgba(0,255,136,0.3)] backdrop-blur-sm"
        >
          <span className="text-[var(--green)] font-bold tracking-widest text-xl text-shadow-green">
            SPECTRAL ARCHIVE UNLOCKED. VISUALS RESTORED.
          </span>
        </motion.div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar */}
        <aside className={`w-1/4 max-w-sm border-r border-white/10 p-6 flex flex-col space-y-6 overflow-y-auto bg-black/30 ${isVictoryOrGlitch ? 'opacity-0 transition-opacity duration-1000' : ''}`}>
          <div className="text-[var(--magenta)] text-sm tracking-widest font-bold mb-4 text-shadow-magenta">
            // DECRYPTION_SEQUENCE
          </div>
          {RIDDLES.map((riddle, idx) => (
            <div key={idx} className="border border-white/20 p-4 bg-black/40 hover:border-[var(--cyan)] transition-colors duration-300">
              <p className="text-gray-300 leading-relaxed text-sm">
                {riddle}
              </p>
            </div>
          ))}
        </aside>

        {/* Spectral Canvas */}
        <main className={`flex-1 relative p-6 ${isVictoryOrGlitch ? 'p-0 opacity-100 transition-all duration-1000' : ''}`}>
           <SpectralCanvas stage={stage} />
        </main>
      </div>

      {/* Bottom Bar */}
      <footer className={`p-6 border-t border-[var(--cyan)] bg-black/40 flex flex-col items-center justify-center relative ${isVictoryOrGlitch ? 'opacity-0 transition-opacity duration-1000' : ''}`}>
        {shakeError && (
          <div className="absolute top-1 text-[var(--red)] text-sm tracking-widest font-bold text-shadow-red">
            INVALID SIGNATURE
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex w-full max-w-3xl items-center gap-4 mt-2">
          <label className="text-[var(--cyan)] whitespace-nowrap text-lg tracking-widest">
            INPUT ARCHIVE OVERRIDE:
          </label>
          <motion.div 
            className="flex-1"
            animate={shakeError ? { x: [-10, 10, -10, 10, -5, 5, 0] } : {}}
            transition={{ duration: 0.4 }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value.toUpperCase())}
              className={`w-full bg-black/50 border-2 ${shakeError ? 'border-[var(--red)] shadow-[0_0_15px_rgba(255,48,64,0.5)]' : 'border-[var(--cyan)] shadow-[0_0_15px_rgba(0,240,255,0.2)]'} text-white px-4 py-3 outline-none text-xl tracking-widest uppercase font-mono transition-all duration-300 focus:shadow-[0_0_20px_rgba(0,240,255,0.6)]`}
              placeholder="XXXXXXXX"
              maxLength={8}
            />
          </motion.div>
          <button 
            type="submit"
            className="bg-[var(--cyan)] text-black font-bold px-8 py-3 text-lg tracking-widest hover:bg-white transition-colors duration-300 shadow-[0_0_15px_rgba(0,240,255,0.5)]"
          >
            SUBMIT
          </button>
        </form>
      </footer>
    </CyberTerminal>
  );
}
