import React, { useState, useMemo } from 'react';
import Fretboard from './components/Fretboard';
import Controls from './components/Controls';
import { NOTES, SCALES, getNoteName, getIntervalName, getDiatonicChords } from './utils/musicTheory';

const App: React.FC = () => {
  const [rootNoteIndex, setRootNoteIndex] = useState(0); // C
  const [selectedScale, setSelectedScale] = useState(SCALES[0]); // Major
  const [showIntervals, setShowIntervals] = useState(false);
  const [tuningName, setTuningName] = useState('Standard');

  const diatonicChords = useMemo(() => getDiatonicChords(rootNoteIndex, selectedScale), [rootNoteIndex, selectedScale]);

  return (
    <div className="min-h-screen text-stone-200 pb-20 relative overflow-x-hidden">
      
      {/* Texture Overlay Wrapper */}
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] mix-blend-overlay z-0"></div>

      {/* Header / Hero */}
      <header className="relative border-b-4 border-red-900/50 bg-[#0c0a09] pt-8 pb-6 md:pt-12 md:pb-10 z-10">
        <div className="max-w-7xl mx-auto px-4 relative flex flex-col items-center justify-center text-center">
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-cinzel font-black text-red-600 tracking-wider drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] mb-1 leading-none" style={{ textShadow: '2px 2px 0px #450a0a' }}>
            THE GUITAR
          </h1>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-cinzel font-black text-red-600 tracking-wider drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] mb-4 md:mb-6 leading-none" style={{ textShadow: '2px 2px 0px #450a0a' }}>
            GRIMOIRE<span className="text-lg align-top ml-1">®</span>
          </h1>

          <div className="h-px w-24 md:w-32 bg-red-800 my-4 shadow-[0_0_10px_#ef4444]"></div>

          <p className="text-stone-400 font-cinzel font-bold tracking-[0.3em] uppercase text-xs md:text-base text-red-700">
            Scales & Modes
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 md:py-12 space-y-8 md:space-y-12 relative z-10">
        
        {/* Controls Section */}
        <section>
          <Controls 
            rootNoteIndex={rootNoteIndex}
            setRootNoteIndex={setRootNoteIndex}
            selectedScale={selectedScale}
            setSelectedScale={setSelectedScale}
            showIntervals={showIntervals}
            setShowIntervals={setShowIntervals}
            tuningName={tuningName}
            setTuningName={setTuningName}
          />
        </section>

        {/* Fretboard Section */}
        <section className="bg-stone-950 p-1 rounded border-2 border-stone-800 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <div className="bg-[#1c1917] px-4 md:px-6 py-3 border-b border-stone-800 flex flex-col md:flex-row justify-between items-center gap-2">
            <h2 className="text-xl md:text-2xl font-cinzel text-stone-200 tracking-wide text-center md:text-left">
              <span className="text-red-600 font-bold drop-shadow-sm">{getNoteName(rootNoteIndex)}</span> <span className="text-stone-400">-</span> {selectedScale.name}
            </h2>
            <div className="text-[10px] text-stone-500 font-mono tracking-widest uppercase border border-stone-800 px-2 py-1 rounded bg-black/40">
              {tuningName} Tuning
            </div>
          </div>
          <div className="p-4 md:p-8 bg-[#0c0a09]">
            <Fretboard 
              rootNoteIndex={rootNoteIndex}
              scale={selectedScale}
              showIntervals={showIntervals}
              tuningName={tuningName}
            />
          </div>
        </section>

        {/* Info / Theory Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          
          {/* Scale Formula Box */}
          <div className="bg-stone-900/80 border border-stone-800 p-6 md:p-8 rounded shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-900 via-red-600 to-red-900 opacity-50"></div>
            <h3 className="text-red-600 font-cinzel font-bold text-lg md:text-xl mb-6 tracking-widest uppercase flex items-center gap-2">
              <span className="text-xl">❖</span> Scale Formula
            </h3>
            <div className="flex gap-2 md:gap-3 flex-wrap justify-center md:justify-start">
              {selectedScale.intervals.map((interval, idx) => (
                <div key={idx} className="flex flex-col items-center justify-center w-10 h-10 md:w-14 md:h-14 bg-stone-950 rounded-full border border-stone-800 shadow-inner group-hover:border-red-900/50 transition-colors">
                  <span className="hidden md:block text-[8px] text-stone-600 font-mono mb-0.5">{idx + 1}</span>
                  <span className="text-sm md:text-lg font-cinzel font-bold text-stone-200">
                    {getIntervalName(interval)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-start gap-4">
               <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-full border-2 border-stone-800 flex items-center justify-center bg-stone-950 text-red-700 font-black font-cinzel text-2xl md:text-3xl">
                 {selectedScale.name.charAt(0)}
               </div>
               <p className="text-xs md:text-sm text-stone-500 font-serif italic leading-relaxed pt-1">
                 {selectedScale.description}
               </p>
            </div>
          </div>

          {/* Compatible Chords (Diatonic) */}
          <div className="bg-stone-900/80 border border-stone-800 p-6 md:p-8 rounded shadow-lg relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-stone-800 via-stone-600 to-stone-800 opacity-50"></div>
             <h3 className="text-red-600 font-cinzel font-bold text-lg md:text-xl mb-6 tracking-widest uppercase flex items-center gap-2">
               <span className="text-xl">❖</span> Diatonic Chords
             </h3>
             
             {diatonicChords.length > 0 ? (
               <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                 {diatonicChords.map((chord, idx) => (
                   <div key={idx} className="bg-stone-950 border border-stone-800 p-2 md:p-3 rounded text-center hover:border-red-900/30 transition-colors">
                      <div className="text-[10px] text-stone-600 uppercase tracking-wider mb-1">
                        {['I','II','III','IV','V','VI','VII'][idx]}
                      </div>
                      <div className="text-sm md:text-base font-bold text-stone-200 font-cinzel">
                        {chord.root}<span className="text-red-500 text-xs">{chord.quality}</span>
                      </div>
                   </div>
                 ))}
               </div>
             ) : (
               <p className="text-stone-500 italic text-sm">Diatonic chords not available for this scale type.</p>
             )}
             
             <p className="mt-4 text-[10px] text-stone-600 font-mono uppercase tracking-widest text-right">
               Harmonized Triads
             </p>
          </div>
        </section>

      </main>

      <footer className="text-center py-12 text-stone-700 text-sm border-t border-stone-900 mt-12 bg-[#050404]">
        <p className="font-cinzel text-stone-600 tracking-widest mb-2">THE GUITAR GRIMOIRE</p>
        <p className="text-xs opacity-40 font-mono">DIGITAL ADAPTATION v2.0</p>
      </footer>
    </div>
  );
};

export default App;