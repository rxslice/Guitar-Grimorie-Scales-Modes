import React from 'react';
import { NOTES, SCALES, ScaleDefinition, TUNINGS } from '../utils/musicTheory';

interface ControlsProps {
  rootNoteIndex: number;
  setRootNoteIndex: (i: number) => void;
  selectedScale: ScaleDefinition;
  setSelectedScale: (s: ScaleDefinition) => void;
  showIntervals: boolean;
  setShowIntervals: (b: boolean) => void;
  tuningName: string;
  setTuningName: (t: string) => void;
}

const Controls: React.FC<ControlsProps> = ({
  rootNoteIndex,
  setRootNoteIndex,
  selectedScale,
  setSelectedScale,
  showIntervals,
  setShowIntervals,
  tuningName,
  setTuningName
}) => {
  
  const categories = Array.from(new Set(SCALES.map(s => s.category)));
  const tuningOptions = Object.keys(TUNINGS);

  return (
    <div className="bg-[#1c1917] p-6 md:p-8 rounded shadow-2xl border border-stone-800/50">
      
      {/* Configuration Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Key Selection - Compact Grid on Mobile */}
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-stone-800 pb-8 md:pb-0 md:pr-8">
          <h3 className="text-red-600 font-cinzel font-bold text-lg mb-4 tracking-widest flex items-center gap-2">
            <span className="text-stone-600 font-mono text-xs">01</span> Root Key
          </h3>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-4 gap-2">
            {NOTES.map((note, idx) => (
              <button
                key={note}
                onClick={() => setRootNoteIndex(idx)}
                className={`
                  h-12 md:h-10 flex items-center justify-center font-cinzel font-bold text-sm transition-all duration-300 rounded-sm
                  ${rootNoteIndex === idx 
                    ? 'bg-red-700 text-stone-100 shadow-[0_0_15px_rgba(185,28,28,0.4)] border border-red-500' 
                    : 'bg-stone-900 text-stone-500 border border-stone-800 hover:border-red-900 hover:text-red-400 active:bg-stone-800'}
                `}
              >
                {note}
              </button>
            ))}
          </div>

           {/* Tuning Selector (Moved here for mobile logic) */}
           <div className="mt-8">
             <h3 className="text-red-600 font-cinzel font-bold text-lg mb-2 tracking-widest flex items-center gap-2">
                <span className="text-stone-600 font-mono text-xs">02</span> Tuning
             </h3>
             <select 
               value={tuningName}
               onChange={(e) => setTuningName(e.target.value)}
               className="w-full bg-stone-900 border border-stone-700 text-stone-300 text-sm p-3 rounded-sm focus:outline-none focus:border-red-600 font-serif"
             >
               {tuningOptions.map(t => (
                 <option key={t} value={t}>{t}</option>
               ))}
             </select>
          </div>
        </div>

        {/* Scale Selection */}
        <div className="md:col-span-8">
          <h3 className="text-red-600 font-cinzel font-bold text-lg mb-4 tracking-widest flex items-center gap-2">
             <span className="text-stone-600 font-mono text-xs">03</span> Scale Mode
          </h3>
          
          {/* Mobile: Accordion or Scrollable Area? Let's use a dense wrap for mobile */}
          <div className="space-y-6 h-96 md:h-auto overflow-y-auto md:overflow-visible pr-2 custom-scrollbar">
            {categories.map(cat => (
              <div key={cat}>
                <h4 className="sticky top-0 bg-[#1c1917]/95 backdrop-blur py-1 text-[10px] font-bold text-stone-500 uppercase tracking-[0.2em] mb-2 flex items-center gap-2 z-10">
                  <span className="w-1 h-1 bg-red-800 rounded-full"></span> {cat}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {SCALES.filter(s => s.category === cat).map((scale) => (
                    <button
                      key={scale.name}
                      onClick={() => setSelectedScale(scale)}
                      className={`
                        flex-grow md:flex-grow-0 px-3 py-2 text-xs font-serif tracking-wide transition-all duration-200 border rounded-sm text-center
                        ${selectedScale.name === scale.name
                          ? 'bg-red-900/20 text-red-500 border-red-800 shadow-[0_0_10px_rgba(127,29,29,0.2)]' 
                          : 'bg-stone-900 text-stone-400 border-stone-800 hover:border-stone-600 hover:text-stone-300'}
                      `}
                    >
                      {scale.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Toggle Switch */}
        <label className="flex items-center gap-3 cursor-pointer group select-none bg-stone-900/50 px-4 py-2 rounded-full border border-stone-800 hover:border-stone-600 transition-colors w-full sm:w-auto justify-center sm:justify-start">
          <div className="relative">
            <input 
              type="checkbox" 
              className="sr-only peer"
              checked={showIntervals}
              onChange={(e) => setShowIntervals(e.target.checked)}
            />
            <div className="w-10 h-5 bg-stone-950 border border-stone-700 rounded-full peer peer-focus:ring-1 peer-focus:ring-red-900 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[1px] after:left-[1px] after:bg-stone-500 after:border-stone-400 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-red-900 peer-checked:border-red-700 peer-checked:after:bg-stone-200"></div>
          </div>
          <span className="font-cinzel font-bold text-stone-400 group-hover:text-red-400 transition-colors text-xs uppercase tracking-wider">Show Intervals</span>
        </label>
        
        <div className="text-center sm:text-right hidden sm:block">
           <span className="text-stone-600 text-[10px] font-mono uppercase tracking-widest">Grimoire Digital System v1.2</span>
        </div>
      </div>
    </div>
  );
};

export default Controls;