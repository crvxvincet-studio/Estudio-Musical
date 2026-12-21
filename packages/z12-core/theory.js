// packages/z12-core/theory.js
// Aritmética modular Z12, escalas, tensión y pathfinding por distancia de Hamming (derivado de Modulo12).

export const NOTE_FREQS = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, "G#4": 415.30, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00
};

export const Z12_SHARPS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export const Z12_FLATS  = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

export function pitchFromNote(noteStr) {
  const clean = noteStr.replace(/\d/g, "");
  const idx = Z12_SHARPS.indexOf(clean);
  if (idx !== -1) return idx;
  return Math.max(0, Z12_FLATS.indexOf(clean));
}

export function getNoteName(pitch, scaleRoot = 0) {
  const flatRoots = [1, 3, 5, 8, 10];
  const useFlats = flatRoots.includes(scaleRoot) || (scaleRoot === 0 && pitch === 10);
  return (useFlats ? Z12_FLATS : Z12_SHARPS)[(pitch + 12) % 12];
}

export function arrayToMask(arr, rootOffset = 0) {
  let mask = 0;
  arr.forEach((semi) => { mask |= (1 << ((semi + rootOffset) % 12)); });
  return mask;
}

export function rotateMask(mask, shift) {
  const s = ((shift % 12) + 12) % 12;
  return ((mask << s) | (mask >>> (12 - s))) & 0xfff;
}

export function popCount(mask) {
  let c = 0, x = mask & 0xfff;
  while (x) { c += x & 1; x >>= 1; }
  return c;
}

export function evaluateTension(pitches) {
  if (!pitches || pitches.length < 2) return { level: 0.0, label: "Reposo" };
  let maxT = 0.3;
  let label = "Estable";
  for (let i = 0; i < pitches.length; i++) {
    for (let j = i + 1; j < pitches.length; j++) {
      const dist = Math.abs(pitches[i] - pitches[j]);
      const iv = Math.min(dist, 12 - dist);
      if (iv === 6) return { level: 1.0, label: "Tritono" };
      if (iv === 1) { maxT = Math.max(maxT, 0.7); label = "Tensión"; }
    }
  }
  return { level: maxT, label };
}

export function suggestPath(activeMask, scaleMask, z12Library) {
  let best = null;
  let bestDist = 99;
  let bestTension = 99;
  const chords = z12Library?.diccionario_acordes || {};
  Object.entries(chords).forEach(([cName, cObj]) => {
    for (let r = 0; r < 12; r++) {
      const cMask = arrayToMask(cObj.mask, r);
      if ((cMask & scaleMask) !== cMask || cMask === activeMask) continue;
      const hamming = popCount(activeMask ^ cMask);
      if (hamming < bestDist || (hamming === bestDist && cObj.tension < bestTension)) {
        bestDist = hamming;
        bestTension = cObj.tension;
        best = { root: r, name: getNoteName(r, r) + cName, mask: cMask, dist: hamming };
      }
    }
  });
  return best;
}

export function inferScale(activeMask, z12Library) {
  let best = null;
  let bestScore = -1;
  Object.values(z12Library?.escalas || {}).forEach((group) => {
    Object.entries(group).forEach(([scaleName, def]) => {
      for (let root = 0; root < 12; root++) {
        const sMask = arrayToMask(def.mask, root);
        const matches = popCount(activeMask & sMask);
        const extras = popCount(activeMask & ~sMask);
        const score = matches * 2 - extras * 3;
        if (score > bestScore) {
          bestScore = score;
          best = { root, name: scaleName, mask: sMask };
        }
      }
    });
  });
  return best;
}

export function approxRational(x, maxDen = 12) {
  let bestP = 1, bestQ = 1, bestErr = Infinity;
  for (let q = 1; q <= maxDen; q++) {
    const p = Math.round(x * q);
    if (p < 1) continue;
    const err = Math.abs(x - p / q);
    if (err < bestErr - 1e-6) { bestErr = err; bestP = p; bestQ = q; }
  }
  const cents = Math.round(1200 * Math.log2(x / (bestP / bestQ)));
  return { p: bestP, q: bestQ, cents };
}

export function nearestNoteName(freq) {
  let bestName = null, bestCents = Infinity;
  Object.entries(NOTE_FREQS).forEach(([name, target]) => {
    const cents = Math.abs(1200 * Math.log2(freq / target));
    if (cents < bestCents) { bestCents = cents; bestName = name; }
  });
  return { name: bestName, cents: bestCents };
}
