import React, { useState, useEffect } from 'react';
import { SOLFEGGIO_FREQUENCIES, getClosestNote } from '../utils/audioMath';

const Calculator: React.FC = () => {
    const [baseFreq, setBaseFreq] = useState<number | string>(440);
    const [selectedFreq, setSelectedFreq] = useState(SOLFEGGIO_FREQUENCIES[4]); // Default to 528Hz

    const [result, setResult] = useState<{
        note: string;
        octave: number;
        cents: number;
        detuneAmount: number;
    } | null>(null);

    useEffect(() => {
        // 1. Find the closest note in standard tuning (or custom A4 base)
        // Actually, "detuning a synth patch" in Serum usually means detuning the oscillator from standard pitch.
        // If I play C5 on the keyboard, Serum expects ~523.25Hz (if A4=440).
        // If I want 528Hz, I need to detune C5 up by some cents.

        // Calculate cents difference between Target (Solfeggio) and the closest standard note.
        if (!baseFreq) {
            setResult(null);
            return;
        }
        const noteInfo = getClosestNote(selectedFreq.freq, Number(baseFreq));

        // The cents deviation returned by getClosestNote tells us how far the target is from the calculated note.
        // If target is 528 and closest note is C5 (523.25), the difference is positive.
        // getClosestNote returns `cents` as (semitones - rounded) * 100.
        // This is exactly what we need for Fine Tune.

        // However, we also need to know the global pitch shift for a track.
        // If a track is in A4=440 and we want to shift it to align with Solfeggio frequencies...
        // That's slightly different. Usually that means shifting the whole track so that A4 becomes X, 
        // OR shifting it so that the tonic hits the Solfeggio freq.
        // For now, let's focus on the "Producer detuning a synth" use case first.

        setResult({
            note: noteInfo.note,
            octave: noteInfo.octave, // Solfeggio frequencies are low? 528Hz is C5. getClosestNote returns octave index. 
            // Logic check: A4 is 440. getClosestNote: (69/12)-1 = 4. Correct.
            // But often standard notation might use different octave numbering? 
            // Scientific Pitch Notation: A4 is 440. 
            // My function returns octave assuming MIDI 0 is C-1.
            // MIDI 69 = A4. (69/12)-1 = 4.75 -> 4.
            // So noteInfo.octave is correct Scientific Pitch.
            cents: noteInfo.cents,
            detuneAmount: noteInfo.cents
        });

    }, [baseFreq, selectedFreq]);

    return (
        <div className="w-full max-w-2xl mx-auto p-8 bg-background-card border border-brand-red-dark shadow-[0_0_20px_rgba(148,21,13,0.3)]">
            <div className="mb-8 text-center border-b border-brand-red-dark/50 pb-6">
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-brand-red-bright mb-2 uppercase tracking-wide">
                    Frequency Tuner
                </h2>
                <p className="text-brand-beige-light/80 font-serif italic text-lg">Align your sound with universal harmonies.</p>
            </div>

            {/* Base Frequency Input */}
            <div className="mb-8">
                <label className="block text-sm font-mono tracking-widest uppercase text-brand-beige-light/80 mb-2">Base Frequency (A4)</label>
                <div className="flex items-center space-x-4">
                    <input
                        type="number"
                        value={baseFreq}
                        onChange={(e) => {
                            const val = e.target.value;
                            setBaseFreq(val === '' ? '' : Number(val));
                        }}
                        className="w-full bg-background-dark border border-brand-red-dark py-3 px-4 text-brand-beige-light text-lg focus:ring-1 focus:ring-brand-red-bright focus:border-brand-red-bright outline-none font-mono"
                    />
                    <span className="text-brand-beige-light/60 font-mono tracking-widest">HZ</span>
                </div>
            </div>

            {/* Frequency Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {SOLFEGGIO_FREQUENCIES.map((freq) => (
                    <button
                        key={freq.freq}
                        onClick={() => setSelectedFreq(freq)}
                        className={`p-4 border transition-colors duration-200 text-left ${selectedFreq.freq === freq.freq
                            ? 'bg-brand-red-dark/20 border-brand-red-bright shadow-[0_0_15px_rgba(187,36,23,0.3)]'
                            : 'bg-background-dark border-brand-red-dark/50 hover:border-brand-red-dark'
                            }`}
                    >
                        <div className="flex justify-between items-center mb-1">
                            <span className={`text-xl font-bold font-serif ${selectedFreq.freq === freq.freq ? 'text-brand-beige-light' : 'text-brand-beige-light/80'}`}>
                                {freq.freq} Hz
                            </span>
                            {selectedFreq.freq === freq.freq && <span className="w-2 h-2 bg-brand-red-bright shadow-[0_0_8px_rgba(187,36,23,0.8)]"></span>}
                        </div>
                        <div className="text-sm text-brand-rose font-medium font-mono tracking-wide">{freq.name}</div>
                        <div className="text-xs text-brand-beige-light/50 font-mono mt-1">{freq.description}</div>
                    </button>
                ))}
            </div>

            {/* Results Display */}
            {result && (
                <div className="bg-background-dark p-6 border border-brand-red-dark relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-[0.03] text-brand-beige-light">
                        <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.39-2.1 1.39-1.6 0-2.23-.72-2.32-1.64H8.04c.1 1.7 1.36 2.66 2.86 2.97V19h2.34v-1.67c1.52-.29 2.72-1.16 2.73-2.77-.01-2.2-1.9-2.96-3.66-3.42z" /></svg>
                    </div>

                    <h3 className="text-xs uppercase tracking-[0.2em] text-brand-rose mb-4 font-mono font-bold border-b border-brand-red-dark/30 pb-2 inline-block">Tuning Instructions</h3>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left">
                            <div className="text-5xl font-mono font-bold text-brand-beige-light mb-2 tracking-tighter">
                                {result.detuneAmount > 0 ? '+' : ''}{result.detuneAmount.toFixed(2)}
                                <span className="text-xl text-brand-rose ml-2 tracking-widest font-normal">cents</span>
                            </div>
                            <div className="text-brand-beige-light/70 font-mono tracking-wide uppercase text-sm">
                                Target Note: <span className="font-bold text-accent-gold text-lg ml-1">{result.note}{result.octave}</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 w-full md:w-auto">
                            <div className="bg-background-card p-3 border-l-2 border-brand-red-bright">
                                <span className="text-[10px] text-brand-beige-light/50 tracking-widest uppercase block mb-1">Serum / Synth Fine Tune</span>
                                <span className="font-mono font-bold text-brand-beige-light text-lg">
                                    {result.detuneAmount > 0 ? '+' : ''}{Math.round(result.detuneAmount)} cents
                                </span>
                            </div>
                            <div className="bg-background-card p-3 border-l-2 border-accent-gold">
                                <span className="text-[10px] text-brand-beige-light/50 tracking-widest uppercase block mb-1">Global Pitch Shift</span>
                                <span className="font-mono font-bold text-brand-beige-light text-lg">
                                    {(result.detuneAmount / 100).toFixed(3)} semitones
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Calculator;
