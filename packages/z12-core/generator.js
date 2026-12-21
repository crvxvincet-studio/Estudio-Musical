// packages/z12-core/generator.js
// Generadores paramétricos de guitarra/piano para Espacio Musical (basados en Z₁₂)

export const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

// Afinación estándar: cuerda 1 = e aguda (64) ... cuerda 6 = E grave (40)
export const STANDARD_TUNING = [
  { s: 1, label: "e", midi: 64 },
  { s: 2, label: "B", midi: 59 },
  { s: 3, label: "G", midi: 55 },
  { s: 4, label: "D", midi: 50 },
  { s: 5, label: "A", midi: 45 },
  { s: 6, label: "E", midi: 40 }
];

export const STRING_SETS = {
  EAD: [6, 5, 4],
  ADG: [5, 4, 3],
  DGB: [4, 3, 2],
  GBE: [3, 2, 1]
};

export function midiToName(midi) {
  const pc = ((midi % 12) + 12) % 12;
  return NOTE_NAMES[pc] + (Math.floor(midi / 12) - 1);
}

export function midiToHz(midi) {
  return Number((440 * Math.pow(2, (midi - 69) / 12)).toFixed(2));
}

export function findPositionForMidi(midi, minFret = 0, maxFret = 24, preferredStrings = null) {
  const list = preferredStrings
    ? preferredStrings.map((s) => STANDARD_TUNING.find((x) => x.s === s)).filter(Boolean)
    : [...STANDARD_TUNING].reverse();
  for (const info of list) {
    const fret = midi - info.midi;
    if (fret >= minFret && fret <= Math.min(maxFret, minFret + 4)) return { s: info.s, fret, midi };
  }
  for (const info of list) {
    const fret = midi - info.midi;
    if (fret >= 0 && fret <= 24) return { s: info.s, fret, midi };
  }
  const fb = list[0] || STANDARD_TUNING[5];
  return { s: fb.s, fret: Math.max(0, Math.min(24, midi - fb.midi)), midi };
}

function applyDirection(seq, direction = "up") {
  if (direction === "down") return [...seq].reverse();
  if (direction === "up-down") return [...seq, ...seq.slice(0, -1).reverse()];
  if (direction === "zigzag") {
    const out = [];
    for (let i = 0; i < seq.length - 2; i++) out.push(seq[i], seq[i + 2], seq[i + 1]);
    return out.length ? out : seq;
  }
  return seq;
}

function packIntoMeasures(midiEvents, chordLabel = "", beatsPerMeasure = 4) {
  const notes = [];
  midiEvents.forEach((ev, idx) => {
    const m = Math.floor(idx / beatsPerMeasure);
    const b = idx % beatsPerMeasure;
    notes.push({
      m,
      b,
      note: midiToName(ev.midi),
      tab: `${ev.s}:${ev.fret}`,
      midi: ev.midi,
      chord: b === 0 ? chordLabel : "",
      rootHz: midiToHz(ev.midi),
      dur: 1,
      harmonic: ev.harmonic || null
    });
  });
  return {
    measures: Math.max(1, Math.ceil(midiEvents.length / beatsPerMeasure)),
    notes
  };
}

export function generateScale({
  rootPc = 9,
  mask = [0, 3, 5, 7, 10],
  position = 5,
  octaves = 1,
  direction = "up",
  label = "Pentatónica menor"
} = {}) {
  const lowBase = 40 + ((rootPc - 4 + 12) % 12);
  let startMidi = lowBase;
  if (position >= 5) startMidi = lowBase + 12;
  const raw = [];
  for (let o = 0; o < octaves; o++) {
    for (const semi of mask) raw.push(startMidi + o * 12 + semi);
  }
  raw.push(startMidi + octaves * 12);
  const ordered = applyDirection(raw, direction);
  const events = ordered.map((midi) => findPositionForMidi(midi, Math.max(0, position - 1), position + 5));
  return { ...packIntoMeasures(events, NOTE_NAMES[rootPc]), label };
}

export function generateTriad({
  rootPc = 9,
  intervals = [0, 3, 7],
  inversion = 0,
  stringSet = "DGB",
  direction = "up",
  qualityLabel = "m"
} = {}) {
  const strings = STRING_SETS[stringSet] || STRING_SETS.DGB;
  let degs = [...intervals];
  for (let i = 0; i < inversion % degs.length; i++) {
    const first = degs.shift();
    degs.push(first + 12);
  }
  const baseMidi = 40 + ((rootPc - 4 + 12) % 12) + 12;
  const raw = degs.map((semi, idx) => {
    const midi = baseMidi + semi;
    const s = strings[idx % strings.length];
    const info = STANDARD_TUNING.find((x) => x.s === s);
    let fret = midi - info.midi;
    while (fret < 0) fret += 12;
    while (fret > 15) fret -= 12;
    return { s, fret, midi: info.midi + fret };
  });
  const ordered = applyDirection(raw, direction);
  const invName = inversion === 0 ? "Raíz" : `${inversion}ª inv.`;
  return { ...packIntoMeasures(ordered, `${NOTE_NAMES[rootPc]}${qualityLabel}`), label: `${NOTE_NAMES[rootPc]}${qualityLabel} (${invName}, ${stringSet})` };
}

export function generateArpeggio({
  rootPc = 9,
  intervals = [0, 3, 7, 10],
  pattern = "up-down",
  octaves = 1,
  position = 5,
  qualityLabel = "m7"
} = {}) {
  const baseMidi = 40 + ((rootPc - 4 + 12) % 12) + (position >= 5 ? 12 : 0);
  let seq = [];
  for (let o = 0; o < octaves; o++) intervals.forEach((semi) => seq.push(baseMidi + o * 12 + semi));
  seq.push(baseMidi + octaves * 12);
  if (pattern === "1-3-2-4" && seq.length >= 4) seq = [seq[0], seq[2], seq[1], seq[3], seq[2], seq[1], seq[0]];
  else if (pattern === "1-4-2-3" && seq.length >= 4) seq = [seq[0], seq[3], seq[1], seq[2], seq[0]];
  else seq = applyDirection(seq, pattern);
  const events = seq.map((midi) => findPositionForMidi(midi, Math.max(0, position - 1), position + 5));
  return { ...packIntoMeasures(events, `${NOTE_NAMES[rootPc]}${qualityLabel}`), label: `Arpegio ${NOTE_NAMES[rootPc]}${qualityLabel} (${pattern})` };
}

export function generateHarmonic({
  type = "natural",
  string = 3,
  baseFret = 3
} = {}) {
  const info = STANDARD_TUNING.find((x) => x.s === string) || STANDARD_TUNING[2];
  let events = [];
  if (type === "natural") {
    const nodes = [12, 7, 5, 19, 12];
    events = nodes.map((node) => ({
      s: string,
      fret: node,
      midi: info.midi + (node === 5 ? 24 : node === 7 ? 19 : node),
      harmonic: { type: "natural", node }
    }));
  } else {
    const touch = baseFret + 12;
    events = [
      { s: string, fret: baseFret, midi: info.midi + baseFret, harmonic: null },
      { s: string, fret: touch, midi: info.midi + baseFret + 12, harmonic: { type, baseFret, touchFret: touch } },
      { s: string, fret: baseFret + 7, midi: info.midi + baseFret + 19, harmonic: { type, baseFret, touchFret: baseFret + 7 } },
      { s: string, fret: touch, midi: info.midi + baseFret + 12, harmonic: { type, baseFret, touchFret: touch } }
    ];
  }
  return { ...packIntoMeasures(events, `Arm. ${type}`), label: `Armónicos ${type} (cuerda ${info.label})` };
}

export function generateTechnique({
  startString = 6,
  startFret = 5,
  pattern = "1-2-3-4",
  reps = 2
} = {}) {
  const offsets = pattern.split("-").map((n) => Number(n) - 1);
  const events = [];
  for (let r = 0; r < reps; r++) {
    const s = Math.max(1, startString - r);
    const info = STANDARD_TUNING.find((x) => x.s === s) || STANDARD_TUNING[5];
    for (const off of offsets) {
      const fret = Math.max(0, Math.min(24, startFret + off));
      events.push({ s, fret, midi: info.midi + fret });
    }
  }
  return { ...packIntoMeasures(events, `Técnica ${pattern}`), label: `Cromático ${pattern} (traste ${startFret})` };
}

export function generateInterval({
  rootPc = 9,
  semitones = 4,
  direction = "up",
  position = 5
} = {}) {
  const base = 40 + ((rootPc - 4 + 12) % 12) + (position >= 5 ? 12 : 0);
  const seq = direction === "down" ? [base + semitones, base] : [base, base + semitones];
  const events = seq.map((midi) => findPositionForMidi(midi, Math.max(0, position - 1), position + 5));
  return { ...packIntoMeasures(events, NOTE_NAMES[rootPc]), label: `Intervalo ${semitones} st (${direction})` };
}
