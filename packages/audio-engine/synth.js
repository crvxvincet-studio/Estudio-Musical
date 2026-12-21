// packages/audio-engine/synth.js
// Síntesis cálida Web Audio API para guitarra y piano (punto de extensión para SoundFonts .sf3 / alphaTab).
import { NOTE_FREQS } from "../z12-core/theory.js";

let audioCtx = null;

export function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playInstrumentNote(noteName, instrument = "guitar") {
  const ctx = ensureAudio();
  if (!ctx) return;
  const freq = NOTE_FREQS[noteName] || 440;
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.connect(ctx.destination);

  if (instrument === "guitar") {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    osc1.type = "triangle"; osc1.frequency.setValueAtTime(freq, now);
    osc2.type = "sawtooth"; osc2.frequency.setValueAtTime(freq * 2, now);
    const g2 = ctx.createGain(); g2.gain.setValueAtTime(0.16, now);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(2800, freq * 6.5), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(320, freq * 1.6), now + 0.9);
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(0.32, now + 0.012);
    master.gain.exponentialRampToValueAtTime(0.0008, now + 1.55);
    osc1.connect(filter); osc2.connect(g2); g2.connect(filter); filter.connect(master);
    osc1.start(now); osc2.start(now); osc1.stop(now + 1.6); osc2.stop(now + 1.6);
  } else {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    osc1.type = "sine"; osc1.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle"; osc2.frequency.setValueAtTime(freq * 2, now);
    osc3.type = "sine"; osc3.frequency.setValueAtTime(freq * 3, now);
    const g2 = ctx.createGain(); g2.gain.setValueAtTime(0.24, now);
    const g3 = ctx.createGain(); g3.gain.setValueAtTime(0.08, now);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(3400, now);
    filter.frequency.exponentialRampToValueAtTime(750, now + 1.3);
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(0.34, now + 0.008);
    master.gain.exponentialRampToValueAtTime(0.0008, now + 1.85);
    osc1.connect(filter); osc2.connect(g2); g2.connect(filter); osc3.connect(g3); g3.connect(filter); filter.connect(master);
    osc1.start(now); osc2.start(now); osc3.start(now); osc1.stop(now + 1.9); osc2.stop(now + 1.9); osc3.stop(now + 1.9);
  }
}
