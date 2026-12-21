// packages/audio-engine/detector.js
// Captura de micrófono mono limpia (sin DSP de voz) + YIN en AudioWorklet o respaldo en hilo principal.
import { ensureAudio } from "./synth.js";

export function detectPitchYIN(buf, sampleRate, gateDb = -55) {
  let rms = 0;
  for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / buf.length);
  const db = 20 * Math.log10(rms + 0.0001);
  if (db < gateDb) return { freq: -1, rms, db };

  const half = Math.floor(buf.length / 2);
  const yin = new Float32Array(half);
  for (let t = 1; t < half; t++) {
    for (let i = 0; i < half; i++) {
      const d = buf[i] - buf[i + t];
      yin[t] += d * d;
    }
  }
  yin[0] = 1; yin[1] = 1;
  let runSum = 0;
  for (let t = 1; t < half; t++) {
    runSum += yin[t];
    yin[t] *= t / (runSum || 1);
  }
  let tau = -1;
  for (let t = 2; t < half; t++) {
    if (yin[t] < 0.15) {
      while (t + 1 < half && yin[t + 1] < yin[t]) t++;
      tau = t; break;
    }
  }
  if (tau === -1) {
    let minVal = Infinity;
    for (let t = 2; t < half; t++) {
      if (yin[t] < minVal) { minVal = yin[t]; tau = t; }
    }
  }
  if (tau <= 0 || tau >= half - 1) return { freq: -1, rms, db };
  const s0 = yin[tau - 1], s1 = yin[tau], s2 = yin[tau + 1];
  const denom = 2 * s1 - s2 - s0;
  const shift = denom !== 0 ? 0.5 * (s2 - s0) / denom : 0;
  return { freq: sampleRate / (tau + shift), rms, db };
}

export async function startMicCapture({ workletUrl = "/public/pitchProcessor.js", onWorkletPitch }) {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: {
      echoCancellation: false,
      noiseSuppression: false,
      autoGainControl: false,
      channelCount: 1
    }
  });
  const ctx = ensureAudio();
  if (ctx.state === "suspended") await ctx.resume();

  const src = ctx.createMediaStreamSource(stream);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 2048;
  analyser.smoothingTimeConstant = 0.6;
  const silentSink = ctx.createGain();
  silentSink.gain.value = 0;
  src.connect(analyser);
  analyser.connect(silentSink);
  silentSink.connect(ctx.destination);

  let workletNode = null;
  if (ctx.audioWorklet && onWorkletPitch) {
    try {
      await ctx.audioWorklet.addModule(workletUrl);
      workletNode = new AudioWorkletNode(ctx, "pitch-processor");
      workletNode.port.onmessage = (e) => onWorkletPitch(e.data);
      src.connect(workletNode);
    } catch (_) {
      /* Fallback transparente al analizador YIN de respaldo */
    }
  }
  return { stream, ctx, analyser, workletNode };
}
