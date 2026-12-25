/**
 * Ilm-ul-Adad (Abjad numerals) helpers.
 *
 * The Abjad system assigns a fixed number to each of the 28 Arabic letters
 * (Abjad Hawwaz order). Urdu and Persian letters take the value of the Arabic
 * letter they derive from, which is the common convention in the subcontinent.
 */

export const ABJAD_VALUES: Record<string, number> = {
  // Arabic letters
  "ا": 1, "ب": 2, "ج": 3, "د": 4, "ه": 5, "و": 6, "ز": 7, "ح": 8, "ط": 9,
  "ي": 10, "ك": 20, "ل": 30, "م": 40, "ن": 50, "س": 60, "ع": 70, "ف": 80, "ص": 90,
  "ق": 100, "ر": 200, "ش": 300, "ت": 400, "ث": 500, "خ": 600, "ذ": 700, "ض": 800, "ظ": 900, "غ": 1000,
  // Alif and hamza forms
  "آ": 1, "أ": 1, "إ": 1, "ٱ": 1, "ء": 1,
  "ؤ": 6, "ئ": 10, "ى": 10,
  // Ta marbuta is written as ha
  "ة": 5,
  // Urdu / Persian letters take the value of their parent letter
  "پ": 2, "چ": 3, "ڈ": 4, "ٹ": 400, "ڑ": 200, "ژ": 7,
  "ک": 20, "گ": 20, "ی": 10, "ے": 10, "ہ": 5, "ھ": 5, "ۃ": 5, "ں": 50,
};

/** The classic table, in Abjad order, for display. */
export const ABJAD_TABLE: { letter: string; name: string; value: number }[] = [
  { letter: "ا", name: "Alif", value: 1 }, { letter: "ب", name: "Ba", value: 2 },
  { letter: "ج", name: "Jim", value: 3 }, { letter: "د", name: "Dal", value: 4 },
  { letter: "ه", name: "Ha", value: 5 }, { letter: "و", name: "Waw", value: 6 },
  { letter: "ز", name: "Zay", value: 7 }, { letter: "ح", name: "Ha (Hutti)", value: 8 },
  { letter: "ط", name: "Ta (Toy)", value: 9 }, { letter: "ي", name: "Ya", value: 10 },
  { letter: "ك", name: "Kaf", value: 20 }, { letter: "ل", name: "Lam", value: 30 },
  { letter: "م", name: "Mim", value: 40 }, { letter: "ن", name: "Nun", value: 50 },
  { letter: "س", name: "Sin", value: 60 }, { letter: "ع", name: "Ayn", value: 70 },
  { letter: "ف", name: "Fa", value: 80 }, { letter: "ص", name: "Sad", value: 90 },
  { letter: "ق", name: "Qaf", value: 100 }, { letter: "ر", name: "Ra", value: 200 },
  { letter: "ش", name: "Shin", value: 300 }, { letter: "ت", name: "Ta", value: 400 },
  { letter: "ث", name: "Tha", value: 500 }, { letter: "خ", name: "Kha", value: 600 },
  { letter: "ذ", name: "Dhal", value: 700 }, { letter: "ض", name: "Dad", value: 800 },
  { letter: "ظ", name: "Zha", value: 900 }, { letter: "غ", name: "Ghayn", value: 1000 },
];

/**
 * Approximate values for names typed in English letters. Arabic does not write
 * short vowels, so a Latin spelling can never be exact; typing the name in
 * Arabic or Urdu script gives the true Abjad value.
 */
const LATIN_DIGRAPHS: Record<string, number> = {
  kh: 600, sh: 300, th: 500, dh: 700, gh: 1000, ch: 3, ph: 80, zh: 7,
};
const LATIN_LETTERS: Record<string, number> = {
  a: 1, b: 2, j: 3, d: 4, h: 5, w: 6, v: 6, o: 6, u: 6, z: 7, i: 10, y: 10, e: 10,
  k: 20, c: 20, g: 20, l: 30, m: 40, n: 50, s: 60, x: 60, f: 80, q: 100, r: 200, t: 400, p: 2,
};

export interface LetterValue {
  letter: string;
  value: number;
}

export interface AbjadResult {
  letters: LetterValue[];
  total: number;
  /** Total reduced to a single digit (1-9) by repeatedly adding its digits. */
  root: number;
  /** True when the name was typed in Latin letters and the values are approximate. */
  approximate: boolean;
}

const ARABIC_SCRIPT = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/;

/** Adds the digits of a number repeatedly until a single digit remains. */
export function reduceToRoot(n: number): number {
  let value = Math.abs(Math.trunc(n));
  while (value > 9) {
    value = String(value).split("").reduce((sum, digit) => sum + Number(digit), 0);
  }
  return value;
}

export function calculateAbjad(name: string): AbjadResult {
  const input = name.trim();
  const letters: LetterValue[] = [];
  const approximate = !ARABIC_SCRIPT.test(input);

  if (!approximate) {
    for (const char of input) {
      const value = ABJAD_VALUES[char];
      if (value) letters.push({ letter: char, value });
    }
  } else {
    const lower = input.toLowerCase();
    let i = 0;
    while (i < lower.length) {
      const pair = lower.slice(i, i + 2);
      if (LATIN_DIGRAPHS[pair]) {
        letters.push({ letter: pair, value: LATIN_DIGRAPHS[pair] });
        i += 2;
        continue;
      }
      const char = lower[i];
      // A doubled letter is one letter with shadda in Arabic, counted once.
      if (LATIN_LETTERS[char] && char !== lower[i - 1]) {
        letters.push({ letter: char, value: LATIN_LETTERS[char] });
      }
      i += 1;
    }
  }

  const total = letters.reduce((sum, item) => sum + item.value, 0);
  return { letters, total, root: reduceToRoot(total), approximate };
}

/** Reduces a date of birth (YYYY-MM-DD) to its root number. */
export function calculateBirthNumber(isoDate: string): { total: number; root: number } | null {
  const digits = isoDate.replace(/\D/g, "");
  if (digits.length !== 8) return null;
  const total = digits.split("").reduce((sum, digit) => sum + Number(digit), 0);
  return { total, root: reduceToRoot(total) };
}

/** Qualities traditionally associated with each root number, for reflection only. */
export const ROOT_MEANINGS: Record<number, { title: string; text: string }> = {
  1: { title: "Initiative", text: "Associated with independence, leadership and new beginnings. A reminder to pair confidence with humility and tawakkul." },
  2: { title: "Harmony", text: "Associated with gentleness, partnership and sensitivity to others. A reminder to keep good company and guard the heart." },
  3: { title: "Expression", text: "Associated with communication, creativity and warmth. A reminder to use speech for what is good and truthful." },
  4: { title: "Stability", text: "Associated with discipline, patience and steady effort. A reminder that barakah often comes through consistency." },
  5: { title: "Change", text: "Associated with curiosity, travel and adaptability. A reminder to stay anchored in salah while life moves." },
  6: { title: "Care", text: "Associated with family, responsibility and service. A reminder that looking after others is itself worship." },
  7: { title: "Reflection", text: "Associated with contemplation, knowledge and solitude. A reminder to turn reflection into dhikr and gratitude." },
  8: { title: "Responsibility", text: "Associated with ambition, authority and material affairs. A reminder that wealth and position are a trust (amanah)." },
  9: { title: "Compassion", text: "Associated with generosity, completion and concern for people. A reminder to give for the sake of Allah alone." },
};

const HARMONY_GROUPS = [[1, 5, 7], [2, 4, 8], [3, 6, 9]];

/** A gentle, non-predictive note on how two root numbers relate. */
export function describePairing(a: number, b: number): { title: string; text: string } {
  if (a === b) {
    return {
      title: "Shared temperament",
      text: "Both names reduce to the same number, which is traditionally read as similar temperaments. Similarity brings ease, and also means you may share the same blind spots.",
    };
  }
  const sameGroup = HARMONY_GROUPS.some((group) => group.includes(a) && group.includes(b));
  if (sameGroup) {
    return {
      title: "Naturally complementary",
      text: "These two numbers fall in the same traditional group, which is read as temperaments that complement one another with little friction.",
    };
  }
  return {
    title: "Different strengths",
    text: "These numbers fall in different traditional groups, which is read as two different temperaments. Difference is not a bad sign: it calls for patience, communication and mutual respect.",
  };
}
