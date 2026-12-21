// packages/z12-core/score-model.js
// Modelo rítmico y armónico completo (Sprint 1 + 2): measures[].events[]

export function beatsFromTimeSig(timeSig = "4/4") {
  const [num, den] = String(timeSig).split("/").map(Number);
  if (!num || !den) return 4;
  if (den === 8) return num; // 6/8 -> 6 corcheas (beats visuales)
  return num;
}

export function eventDurationBeats(ev, timeSig = "4/4") {
  let d = Number(ev?.dur ?? 1);
  if (ev?.tuplet?.actual && ev?.tuplet?.normal) {
    d = d * (ev.tuplet.normal / ev.tuplet.actual);
  }
  if (String(timeSig).endsWith("/8")) return d * 2;
  return d;
}

export function createMeasure({ timeSig = "4/4", pickup = false, rehearsalMark = null, dynamic = null, events = [] } = {}) {
  return { timeSig, pickup, rehearsalMark, dynamic, events };
}

export function createEvent({ beat = 0, dur = 1, rest = false, tie = false, tuplet = null, dynamic = null, notes = [] } = {}) {
  return { beat, dur, rest, tie, tuplet, dynamic, notes };
}

// Adapta el formato plano heredado ({ m, b, note, tab, midi, dur }) al nuevo measures[].events[]
export function fromLegacyNotes(notes = [], { timeSig = "4/4", beatsPerBar = 4 } = {}) {
  if (!Array.isArray(notes) || !notes.length) return [createMeasure({ timeSig, events: [] })];
  const maxM = Math.max(...notes.map((n) => n.m || 0));
  const measures = [];
  for (let m = 0; m <= maxM; m++) {
    const inM = notes.filter((n) => (n.m || 0) === m);
    const byBeat = new Map();
    for (const n of inM) {
      const b = n.b || 0;
      if (!byBeat.has(b)) byBeat.set(b, []);
      const [s, fret] = n.tab && n.tab.includes(":") ? n.tab.split(":").map(Number) : [1, 0];
      byBeat.get(b).push({ s, fret, midi: n.midi ?? 60, articulations: n.articulations || [] });
    }
    const events = [...byBeat.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([beat, noteArr]) => createEvent({ beat, dur: 1, notes: noteArr }));
    measures.push(createMeasure({ timeSig, events }));
  }
  return measures;
}
