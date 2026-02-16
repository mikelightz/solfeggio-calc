
import { frequencyToCents, getClosestNote, SOLFEGGIO_FREQUENCIES } from './src/utils/audioMath';

console.log("Running Verification Tests...");

// Test 1: Check frequencyToCents
// A4 (440) to A4# (approx 466.16) should be 100 cents
const test1 = frequencyToCents(466.16376, 440);
console.log(`Test 1 (440 -> 466.16): Expected ~100. Actual: ${test1.toFixed(2)}`);
if (Math.abs(test1 - 100) < 0.1) console.log("PASS"); else console.log("FAIL");

// Test 2: Check 528Hz logic
// 528Hz is close to C5 (approx 523.25Hz).
// Difference should be positive.
const res2 = getClosestNote(528, 440);
console.log(`Test 2 (528Hz): Note=${res2.note}${res2.octave}, Cents=${res2.cents.toFixed(2)}`);
// Expect C5 (midi 72 - 60 = C5? Wait. 69=A4. 72=C5.)
// Note: My function returns note name and octave index.
// Frequency of C5 (3 semitones above A4) = 440 * 2^(3/12) = 523.251
// Cents diff = 1200 * log2(528/523.251) = approx 15.6 cents.
if (res2.note === "C" && Math.abs(res2.cents - 15.6) < 1.0) console.log("PASS"); else console.log("FAIL");

// Test 3: Check 432Hz logic
// 432Hz is slightly flatter than A4=440.
// Should be closest to A4, with negative cents.
const res3 = getClosestNote(432, 440);
console.log(`Test 3 (432Hz): Note=${res3.note}${res3.octave}, Cents=${res3.cents.toFixed(2)}`);
// 1200 * log2(432/440) = -31.76 cents.
if (res3.note === "A" && Math.abs(res3.cents - (-31.77)) < 0.1) console.log("PASS"); else console.log("FAIL");

console.log("Verification Complete.");
