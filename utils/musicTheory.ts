export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const SHARP_TO_FLAT: { [key: string]: string } = {
  'C#': 'Db',
  'D#': 'Eb',
  'F#': 'Gb',
  'G#': 'Ab',
  'A#': 'Bb',
};

// Tunings Dictionary
export interface TuningDefinition {
  name: string;
  offsets: number[]; // relative to NOTES array, representing E2, A2 etc
}

// Standard is E2(4), A2(9), D3(2), G3(7), B3(11), E4(4)
// We treat numbers as semitones from C0 (arbitrary base) or just index in 12-tone. 
// For frequency calc, we need specific octaves. 
// Let's store [StringIndex, OctaveOffset] logic or just MIDI numbers.
// Existing code used indices 0-11. Let's stick to simple indices for display, but for frequency we need octaves.
// Standard: E2, A2, D3, G3, B3, E4.
// Indices in NOTES: 4, 9, 2, 7, 11, 4.

export const TUNINGS: Record<string, number[]> = {
  'Standard': [4, 9, 2, 7, 11, 4],
  'Drop D': [2, 9, 2, 7, 11, 4],     // D2 A2 D3 G3 B3 E4
  'Eb Standard': [3, 8, 1, 6, 10, 3], // Eb2 Ab2 Db3 Gb3 Bb3 Eb4
  'DADGAD': [2, 9, 2, 7, 9, 2],       // D2 A2 D3 G3 A3 D4
  'Open G': [2, 7, 2, 7, 11, 2],      // D2 G2 D3 G3 B3 D4
  'Open E': [4, 11, 4, 8, 11, 4],     // E2 B2 E3 G#3 B3 E4
};

// Map tuning to MIDI notes for audio (Approximation for playback)
// Base octaves for Standard: 2, 2, 3, 3, 3, 4
// We will dynamically calculate this in Fretboard or just hardcode a mapping for simplicity here
export const TUNING_MIDI_OFFSETS: Record<string, number[]> = {
   'Standard': [40, 45, 50, 55, 59, 64],
   'Drop D': [38, 45, 50, 55, 59, 64],
   'Eb Standard': [39, 44, 49, 54, 58, 63],
   'DADGAD': [38, 45, 50, 55, 57, 62],
   'Open G': [38, 43, 50, 55, 59, 62],
   'Open E': [40, 47, 52, 56, 59, 64],
}

export interface ScaleDefinition {
  name: string;
  intervals: number[];
  description?: string;
  category: '7 Tone' | '5 Tone' | '6 Tone' | '8 Tone' | 'Exotic';
}

export const SCALES: ScaleDefinition[] = [
  // 7 Tone Scales
  { name: 'Major (Ionian)', intervals: [0, 2, 4, 5, 7, 9, 11], category: '7 Tone', description: 'The fundamental scale of Western music.' },
  { name: 'Dorian', intervals: [0, 2, 3, 5, 7, 9, 10], category: '7 Tone', description: 'Minor scale with a major 6th. Jazzy and soulful.' },
  { name: 'Phrygian', intervals: [0, 1, 3, 5, 7, 8, 10], category: '7 Tone', description: 'Minor scale with a flat 2nd. Spanish/Flamenco flavor.' },
  { name: 'Lydian', intervals: [0, 2, 4, 6, 7, 9, 11], category: '7 Tone', description: 'Major scale with a sharp 4th. Dreamy and mystical.' },
  { name: 'Mixolydian', intervals: [0, 2, 4, 5, 7, 9, 10], category: '7 Tone', description: 'Major scale with a flat 7th. Blues and Rock staple.' },
  { name: 'Aeolian (Natural Minor)', intervals: [0, 2, 3, 5, 7, 8, 10], category: '7 Tone', description: 'The sad, emotional natural minor scale.' },
  { name: 'Locrian', intervals: [0, 1, 3, 5, 6, 8, 10], category: '7 Tone', description: 'Minor scale with flat 2 and flat 5. Unstable and dark.' },
  { name: 'Harmonic Minor', intervals: [0, 2, 3, 5, 7, 8, 11], category: '7 Tone', description: 'Classical minor sound with a raised 7th.' },
  { name: 'Melodic Minor', intervals: [0, 2, 3, 5, 7, 9, 11], category: '7 Tone', description: 'Ascending version used in Jazz.' },
  { name: 'Hungarian Minor', intervals: [0, 2, 3, 6, 7, 8, 11], category: '7 Tone', description: 'Exotic, gypsy flavor.' },
  { name: 'Neapolitan Minor', intervals: [0, 1, 3, 5, 7, 8, 11], category: '7 Tone', description: 'Dark and dramatic.' },
  { name: 'Enigmatic', intervals: [0, 1, 4, 6, 8, 10, 11], category: '7 Tone', description: 'Mysterious and unconventional.' },
  
  // 5 Tone Scales
  { name: 'Minor Pentatonic', intervals: [0, 3, 5, 7, 10], category: '5 Tone', description: 'The rock and blues essential.' },
  { name: 'Major Pentatonic', intervals: [0, 2, 4, 7, 9], category: '5 Tone', description: 'Bright and country/folk sounding.' },
  { name: 'Kumoi', intervals: [0, 2, 3, 7, 9], category: '5 Tone', description: 'Japanese sounding scale.' },
  { name: 'Hirajoshi', intervals: [0, 2, 3, 7, 8], category: '5 Tone', description: 'Traditional Japanese scale.' },

  // 6 Tone Scales
  { name: 'Whole Tone', intervals: [0, 2, 4, 6, 8, 10], category: '6 Tone', description: 'Dreamy, floating sound. No half steps.' },
  { name: 'Blues', intervals: [0, 3, 5, 6, 7, 10], category: '6 Tone', description: 'Minor pentatonic with the "blue" note (flat 5).' },
  { name: 'Augmented', intervals: [0, 3, 4, 7, 8, 11], category: '6 Tone', description: 'Symmetrical pattern.' },

  // 8 Tone Scales
  { name: 'Diminished (Whole-Half)', intervals: [0, 2, 3, 5, 6, 8, 9, 11], category: '8 Tone', description: 'Symmetrical scale alternating whole and half steps.' },
  { name: 'Bebop Dominant', intervals: [0, 2, 4, 5, 7, 9, 10, 11], category: '8 Tone', description: 'Mixolydian with a passing chromatic 7th.' },
];

export const getNoteName = (index: number, useFlats = false): string => {
  const normalizedIndex = (index % 12 + 12) % 12;
  const note = NOTES[normalizedIndex];
  if (useFlats && SHARP_TO_FLAT[note]) {
    return SHARP_TO_FLAT[note];
  }
  return note;
};

export const getScaleNotes = (rootIndex: number, scale: ScaleDefinition): number[] => {
  return scale.intervals.map(interval => (rootIndex + interval) % 12);
};

export const getIntervalName = (semitones: number): string => {
  switch (semitones) {
    case 0: return 'R';
    case 1: return 'b2';
    case 2: return '2';
    case 3: return 'b3';
    case 4: return '3';
    case 5: return '4';
    case 6: return 'b5';
    case 7: return '5';
    case 8: return 'b6';
    case 9: return '6';
    case 10: return 'b7';
    case 11: return '7';
    default: return '?';
  }
};

// Calculate diatonic chords for a scale (simple triads)
export const getDiatonicChords = (rootIndex: number, scale: ScaleDefinition) => {
  // Only meaningful for 7 tone scales usually, but we can try for others
  // Logic: Take every other note in the scale 1, 3, 5
  if (scale.intervals.length < 5) return [];

  const notes = getScaleNotes(rootIndex, scale);
  const chords = [];

  // Create triad for each degree
  for (let i = 0; i < notes.length; i++) {
     const root = notes[i];
     const third = notes[(i + 2) % notes.length];
     const fifth = notes[(i + 4) % notes.length];
     
     // Analyze quality
     const rTo3 = (third - root + 12) % 12;
     const rTo5 = (fifth - root + 12) % 12;

     let quality = '';
     if (rTo3 === 4 && rTo5 === 7) quality = 'Maj';
     else if (rTo3 === 3 && rTo5 === 7) quality = 'min';
     else if (rTo3 === 3 && rTo5 === 6) quality = 'dim';
     else if (rTo3 === 4 && rTo5 === 8) quality = 'aug';
     else quality = '(?)';

     chords.push({
       root: getNoteName(root),
       quality: quality,
       degree: i + 1,
       notes: [root, third, fifth]
     });
  }
  return chords;
};


// Audio Context Singleton
let audioContext: AudioContext | null = null;

export const playNote = (frequency: number, type: 'sine' | 'square' | 'sawtooth' | 'triangle' = 'triangle') => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  
  const osc = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, audioContext.currentTime);
  
  gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 1.0);
  
  // Filter for warmer sound
  const filter = audioContext.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1000, audioContext.currentTime);
  
  osc.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  osc.start();
  osc.stop(audioContext.currentTime + 1.0);
};

export const getFrequency = (stringIndex: number, fret: number, tuningName: string = 'Standard'): number => {
  // A4 = 440Hz
  const baseMidi = TUNING_MIDI_OFFSETS[tuningName] || TUNING_MIDI_OFFSETS['Standard'];
  const midiNote = baseMidi[stringIndex] + fret;
  return 440 * Math.pow(2, (midiNote - 69) / 12);
};