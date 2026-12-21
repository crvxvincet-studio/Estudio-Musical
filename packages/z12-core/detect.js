// packages/z12-core/detect.js
// Detección inversa de escala, acorde, posición y transformaciones directas sobre notas

import { NOTE_NAMES, STANDARD_TUNING, midiToName, midiToHz, findPositionForMidi } from "./generator.js";

export function analyzeNotes(notes, z12Library) {
  if (!Array.isArray(notes) || !notes.length) {
    return { scale: null, chord: null, position: null, pitchClasses: [] };
  }
  const midis = [];
  const frets = [];
  const pcs = new Set();

  for (const n of notes) {
    let midi = n.midi;
    if (midi === undefined && n.tab && n.tab.includes(":")) {
      const [s, fret] = n.tab.split(":").map(Number);
      const info = STANDARD_TUNING.find((x) => x.s === s);
      if (info) {
        midi = info.midi + fret;
        frets.push(fret);
      }
    } else if (n.tab && n.tab.includes(":")) {
      frets.push(Number(n.tab.split(":")[1]));
    }
    if (typeof midi === "number") {
      midis.push(midi);
      pcs.add(((midi % 12) + 12) % 12);
    }
  }

  const pcArr = [...pcs].sort((a, b) => a - b);
  const position = frets.length
    ? { minFret: Math.min(...frets), maxFret: Math.max(...frets) }
    : null;

  // Match chord
  let chord = null;
  if (pcArr.length >= 2) {
    const dict = z12Library?.diccionario_acordes || {
      May: [0, 4, 7], min: [0, 3, 7], dim: [0, 3, 6], aug: [0, 4, 8],
      sus2: [0, 2, 7], sus4: [0, 5, 7], Maj7: [0, 4, 7, 11], min7: [0, 3, 7, 10], "7": [0, 4, 7, 10]
    };
    let bestScore = -1;
    for (let root = 0; root < 12; root++) {
      for (const [qual, ivs] of Object.entries(dict)) {
        if (!Array.isArray(ivs)) continue;
        const tplSet = new Set(ivs.map((i) => (root + (i % 12)) % 12));
        let hits = 0;
        for (const pc of pcArr) if (tplSet.has(pc)) hits++;
        const coverage = hits / tplSet.size;
        const purity = hits / pcArr.length;
        const score = coverage * 0.6 + purity * 0.35 + (pcs.has(root) ? 0.05 : 0);
        if (score > bestScore) {
          bestScore = score;
          chord = { root: NOTE_NAMES[root], quality: qual, label: `${NOTE_NAMES[root]}${qual === "May" ? "" : qual}`, confidence: Number(Math.min(1, score).toFixed(2)) };
        }
      }
    }
  }

  // Match scale
  let scale = null;
  if (pcArr.length >= 3 && z12Library?.escalas) {
    let bestScore = -1;
    for (const [group, entries] of Object.entries(z12Library.escalas)) {
      for (const [mode, ivs] of Object.entries(entries)) {
        if (!Array.isArray(ivs)) continue;
        const modeSet = new Set(ivs.map((i) => i % 12));
        for (let root = 0; root < 12; root++) {
          let hits = 0;
          for (const pc of pcArr) {
            const rel = (pc - root + 12) % 12;
            if (modeSet.has(rel)) hits++;
          }
          const score = (hits / pcArr.length) * 0.72 + (hits / modeSet.size) * 0.23 + (pcs.has(root) ? 0.05 : 0);
          if (score > bestScore) {
            bestScore = score;
            scale = { root: NOTE_NAMES[root], mode, group, confidence: Number(Math.min(1, score).toFixed(2)) };
          }
        }
      }
    }
  }

  return { scale, chord, position, pitchClasses: pcArr };
}

export function transposeNotes(notes, semitones) {
  return notes.map((n) => {
    let midi = n.midi;
    if (midi === undefined && n.tab && n.tab.includes(":")) {
      const [s, fret] = n.tab.split(":").map(Number);
      const info = STANDARD_TUNING.find((x) => x.s === s);
      if (info) midi = info.midi + fret;
    }
    const nextMidi = Math.max(40, Math.min(88, (midi ?? 60) + semitones));
    const pos = findPositionForMidi(nextMidi, 0, 20);
    return {
      ...n,
      midi: nextMidi,
      note: midiToName(nextMidi),
      tab: `${pos.s}:${pos.fret}`,
      rootHz: midiToHz(nextMidi)
    };
  });
}

export function reverseNotes(notes) {
  const rev = [...notes].reverse();
  return rev.map((n, idx) => ({ ...n, m: Math.floor(idx / 4), b: idx % 4 }));
}

export function mirrorUpDown(notes) {
  if (notes.length < 2) return notes;
  const mirrored = [...notes, ...notes.slice(0, -1).reverse()];
  return mirrored.map((n, idx) => ({ ...n, m: Math.floor(idx / 4), b: idx % 4 }));
}
