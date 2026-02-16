
export const SOLFEGGIO_FREQUENCIES = [
    { freq: 174, name: "Pain Relief", description: "Natural Anesthetic" },
    { freq: 285, name: "Healing Tissue", description: "Restores Tissue" },
    { freq: 396, name: "Liberation", description: "Liberating Guilt and Fear" },
    { freq: 417, name: "Change", description: "Undoing Situations and Facilitating Change" },
    { freq: 528, name: "Transformation", description: "Miracles and DNA Repair" },
    { freq: 639, name: "Connection", description: "Connecting/Relationships" },
    { freq: 741, name: "Intuition", description: "Awakening Intuition" },
    { freq: 852, name: "Spiritual Order", description: " returning to Spiritual Order" },
    { freq: 963, name: "Higher Self", description: "Connection to Cosmos" },
];

export const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

/**
 * Calculates the cents difference between two frequencies.
 * @param targetFreq The desired frequency in Hz
 * @param baseFreq The reference frequency in Hz
 * @returns The difference in cents
 */
export function frequencyToCents(targetFreq: number, baseFreq: number): number {
    return 1200 * Math.log2(targetFreq / baseFreq);
}

/**
 * Finds the closest standard musical note to a given frequency (assuming A4=440Hz).
 * @param freq The frequency to analyze
 * @returns Object containing the note name, octave, and cents deviation
 */
export function getClosestNote(freq: number, a4: number = 440) {
    const semitonesFromA4 = 12 * Math.log2(freq / a4);
    const roundedSemitones = Math.round(semitonesFromA4);
    const centsOff = (semitonesFromA4 - roundedSemitones) * 100;

    const noteIndex = (Math.round(semitonesFromA4) + 69) % 12; // MIDI note 69 is A4
    // Handle negative indices correctly
    const normalizedNoteIndex = noteIndex < 0 ? noteIndex + 12 : noteIndex;

    const octave = Math.floor((Math.round(semitonesFromA4) + 69) / 12) - 1;
    const noteName = NOTE_NAMES[normalizedNoteIndex];

    return {
        note: noteName,
        octave: octave,
        cents: centsOff,
        closestStandardFreq: a4 * Math.pow(2, roundedSemitones / 12)
    };
}
