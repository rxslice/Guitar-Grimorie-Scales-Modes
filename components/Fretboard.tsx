import React, { useMemo } from 'react';
import { getNoteName, ScaleDefinition, getScaleNotes, getIntervalName, playNote, getFrequency, TUNINGS } from '../utils/musicTheory';

interface FretboardProps {
  rootNoteIndex: number;
  scale: ScaleDefinition;
  showIntervals: boolean;
  tuningName: string;
}

const FRET_COUNT = 15; // 0 (open) to 15

const Fretboard: React.FC<FretboardProps> = ({ rootNoteIndex, scale, showIntervals, tuningName }) => {
  const scaleNotes = useMemo(() => getScaleNotes(rootNoteIndex, scale), [rootNoteIndex, scale]);
  
  const currentTuning = TUNINGS[tuningName] || TUNINGS['Standard'];

  const isNoteInScale = (noteIndex: number) => scaleNotes.includes(noteIndex);
  
  const getInterval = (noteIndex: number) => {
    let dist = (noteIndex - rootNoteIndex + 12) % 12;
    return getIntervalName(dist);
  };

  const handleNoteClick = (stringIndex: number, fret: number) => {
    const freq = getFrequency(stringIndex, fret, tuningName);
    playNote(freq, 'triangle');
  };

  return (
    <div className="w-full relative group">
      {/* Scroll hint for mobile */}
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-stone-950 to-transparent pointer-events-none md:hidden z-30 opacity-80" />
      
      <div className="w-full overflow-x-auto pb-6 custom-scrollbar select-none touch-pan-x">
        <div className="relative min-w-[650px] md:min-w-[800px] h-[260px] md:h-[300px] bg-[#141211] border-y-[6px] border-[#292524] shadow-2xl mx-auto">
          
          {/* Fretboard Wood Texture Effect */}
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] pointer-events-none mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40 pointer-events-none"></div>

          {/* Frets */}
          <div className="absolute inset-0 flex">
            {Array.from({ length: FRET_COUNT + 1 }).map((_, i) => (
              <div 
                key={i} 
                className={`h-full border-r relative flex items-end justify-center pb-2 ${i === 0 ? 'w-10 md:w-14 bg-[#211e1c] border-r-[6px] border-[#3f3b38] z-10 shadow-lg' : 'flex-1 border-[#44403c] border-opacity-60'}`}
              >
                {/* Top Fret Number */}
                <span className="text-[9px] text-stone-600 font-cinzel font-bold mb-[-18px] absolute bottom-0">{i}</span>
                
                {/* Inlays */}
                {[3, 5, 7, 9, 15].includes(i) && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#d6d3d1] shadow-inner opacity-20"></div>
                )}
                 {i === 12 && (
                   <>
                    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#d6d3d1] shadow-inner opacity-20"></div>
                    <div className="absolute top-2/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#d6d3d1] shadow-inner opacity-20"></div>
                   </>
                )}
              </div>
            ))}
          </div>

          {/* Strings */}
          <div className="absolute inset-0 flex flex-col justify-between py-6 px-0 z-0">
            {currentTuning.map((_, i) => (
              <div 
                key={i} 
                className="relative w-full shadow-[0_2px_4px_rgba(0,0,0,0.9)]" 
                style={{ 
                  height: `${1 + i * 0.5}px`, 
                  backgroundColor: i < 3 ? '#a8a29e' : '#d6d3d1', // wound vs plain strings
                  opacity: 0.8 
                }}
              ></div>
            ))}
          </div>

          {/* Notes Layer */}
          <div className="absolute inset-0 flex flex-col justify-between py-[17px] md:py-[15px] z-20"> 
            {[...currentTuning].reverse().map((openNoteIndex, reversedStringIndex) => {
               const actualStringIndex = 5 - reversedStringIndex;
               const openNote = currentTuning[actualStringIndex];

               return (
                <div key={actualStringIndex} className="flex h-7 items-center relative">
                  {Array.from({ length: FRET_COUNT + 1 }).map((_, fret) => {
                    const noteIndex = (openNote + fret) % 12;
                    const active = isNoteInScale(noteIndex);
                    const isRoot = noteIndex === rootNoteIndex;
                    const interval = getInterval(noteIndex);

                    if (!active) return <div key={fret} className={fret === 0 ? "w-10 md:w-14" : "flex-1"} />;

                    return (
                      <div 
                        key={fret} 
                        className={`relative flex items-center justify-center cursor-pointer group ${fret === 0 ? "w-10 md:w-14" : "flex-1"}`}
                        onClick={() => handleNoteClick(actualStringIndex, fret)}
                      >
                        <div className={`
                          w-6 h-6 md:w-7 md:h-7 rounded-full flex items-center justify-center text-[9px] md:text-[10px] font-bold shadow-[0_4px_6px_rgba(0,0,0,0.6)] border transition-all duration-100 active:scale-95
                          ${isRoot 
                            ? 'bg-gradient-to-br from-red-500 to-red-700 text-white border-red-400 ring-2 ring-red-900/60 scale-110 z-10' 
                            : 'bg-gradient-to-br from-stone-100 to-stone-300 text-stone-900 border-stone-400 hover:scale-110'}
                        `}>
                          {showIntervals ? interval : getNoteName(noteIndex)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="text-center text-[10px] text-stone-500 font-mono mt-2 md:hidden">
         Swipe to view full neck
      </div>
    </div>
  );
};

export default Fretboard;