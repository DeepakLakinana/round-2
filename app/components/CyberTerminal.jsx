import React from 'react';

export default function CyberTerminal({ children, stage }) {
  if (stage === 'crash') {
    return (
      <div className="min-h-screen bg-black text-[#ff3040] font-mono p-10 flex items-center justify-center">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#06080a] text-[#c0c8d8] font-mono relative overflow-hidden flex flex-col">
      <div className="scan-line pointer-events-none"></div>
      
      <div className="relative z-10 flex-1 flex flex-col h-screen">
        {children}
      </div>
    </div>
  );
}
