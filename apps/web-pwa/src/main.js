import { BUILTIN_PIECES } from "./data/pieces.js";
import { renderScoreSvg, followCursorSafeZone } from "./ui/score-renderer.js";
import { NOTE_FREQS, Z12_SHARPS, pitchFromNote, approxRational, nearestNoteName } from "../../../packages/z12-core/theory.js";
import { drawSolarSystemZ12, drawWaveform } from "../../../packages/z12-core/fractal-renderer.js";
import { ensureAudio, playInstrumentNote } from "../../../packages/audio-engine/synth.js";
import { detectPitchYIN, startMicCapture } from "../../../packages/audio-engine/detector.js";
import { safeLoadPref, safeSavePref, getStorageEstimate, saveScore } from "../../../packages/storage/storage.js";
import { createSyncBus } from "../../../packages/broadcast/bus.js";

const el = Object.fromEntries([
  "pieceTitle","pieceMeta","scoreSvg","scoreViewport","pieceSelect","scoreFileInput",
  "settingsToggle","settingsPanel","drawerBackdrop","drawerCloseBtn","speedRange","speedValue",
  "tempoCalc","tabToggle","broadcastBtn","storageInfo","prevBtn","playBtn","playIcon","playLabel",
  "nextBtn","micBtn","loopStart","loopEnd","loopToggle","statusDot","statusText","fractalCanvas",
  "intervalBadge","chordName","ratioReadout","fractalEq","detectedNoteLabel","meterFill",
  "waveCanvas","waveDbBadge","simSignalBtn","gateSlider","gateValue","z12RootSelect","z12ScaleSelect",
  "pipBtn","pipFloat","pipDragHandle","pipCloseBtn","pipNote","pipChord","pipWaveCanvas",
  "pipPrevBtn","pipPlayBtn","pipNextBtn","installBtn","toast"
].map((id) => [id, document.getElementById(id)]));

const state = {
  pieces: BUILTIN_PIECES.slice(),
  pieceIndex: 0,
  activeIndex: 0,
  playing: false,
  speed: safeLoadPref("speed", 1.0),
  showTab: safeLoadPref("showTab", true),
  gateDb: safeLoadPref("gateDb", -55),
  loopEnabled: false,
  loopStart: 0,
  loopEnd: 3,
  micActive: false,
  simActive: false,
  timerId: null,
  simTimer: null,
  micResources: null,
  micRaf: null,
  lastMicMatchAt: 0,
  z12Library: null,
  z12Root: 9,
  z12CustomScale: null,
  phase: 0,
  liveAmp: 0,
  waveSamples: new Float32Array(128),
  syncBus: null
};

let toastTimer = null;
function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2800);
}

const currentPiece = () => state.pieces[state.pieceIndex];

function getLoopIndices() {
  const idx = [];
  currentPiece().notes.forEach((n, i) => {
    if (!state.loopEnabled || (n.m >= state.loopStart && n.m <= state.loopEnd)) idx.push(i);
  });
  return idx.length ? idx : currentPiece().notes.map((_, i) => i);
}

function updateTempoText() {
  el.speedValue.textContent = `${state.speed.toFixed(2)}×`;
  el.tempoCalc.textContent = `Tempo efectivo: ${Math.round(currentPiece().bpm * state.speed)} BPM`;
}

function updateStatusChip() {
  el.statusDot.classList.remove("active", "playing");
  if (state.playing) { el.statusDot.classList.add("playing"); el.statusText.textContent = "Reproduciendo"; }
  else if (state.micActive) { el.statusDot.classList.add("active"); el.statusText.textContent = "Escuchando"; }
  else { el.statusText.textContent = "Listo"; }
}

function setActiveNote(idx, playSound = false, sync = false) {
  const piece = currentPiece();
  const clamped = ((idx % piece.notes.length) + piece.notes.length) % piece.notes.length;
  state.activeIndex = clamped;
  const noteObj = piece.notes[clamped];

  let cursorX = 110;
  el.scoreSvg.querySelectorAll(".note-group").forEach((g) => {
    const i = Number(g.dataset.idx);
    const n = piece.notes[i];
    const isAct = i === clamped;
    g.classList.toggle("is-active", isAct);
    if (isAct && g.dataset.x) cursorX = Number(g.dataset.x);
    const outside = state.loopEnabled && (n.m < state.loopStart || n.m > state.loopEnd);
    g.classList.toggle("is-dim", outside);
  });
  followCursorSafeZone(el.scoreViewport, el.scoreSvg, cursorX);

  const freq = NOTE_FREQS[noteObj.note] || 440;
  const { p, q } = approxRational(freq / (noteObj.rootHz || freq), 12);
  el.chordName.textContent = `${noteObj.chord} · ${noteObj.note}`;
  el.ratioReadout.textContent = `${p}:${q} (${freq.toFixed(0)} Hz)`;
  el.pipNote.textContent = noteObj.note;
  el.pipChord.textContent = `${noteObj.chord} · Compás ${noteObj.m + 1}`;
  el.pipPlayBtn.textContent = state.playing ? "❚❚ Pausa" : "▶ Play";

  if (playSound) {
    playInstrumentNote(noteObj.note, piece.instrument);
    for (let i = 0; i < state.waveSamples.length; i++) {
      state.waveSamples[i] = Math.sin((i / state.waveSamples.length) * Math.PI * 2 * Math.max(2, p)) * Math.exp((-i / state.waveSamples.length) * 1.4) * 0.72;
    }
    state.liveAmp = 0.65;
  }
  if (sync && state.syncBus) state.syncBus.send({ pieceIndex: state.pieceIndex, activeIndex: state.activeIndex });
}

function renderPiece() {
  const piece = currentPiece();
  el.pieceTitle.textContent = piece.title;
  el.pieceMeta.textContent = `${piece.instrumentLabel} · ${piece.timeSig} · ${piece.bpm} BPM`;
  el.tabToggle.style.display = piece.hasTab ? "inline-flex" : "none";
  el.tabToggle.textContent = `Tablatura: ${state.showTab ? "Visible" : "Oculta"}`;
  el.loopStart.innerHTML = ""; el.loopEnd.innerHTML = "";
  for (let m = 0; m < piece.measures; m++) {
    const o1 = new Option(`Compás ${m + 1}`, String(m));
    const o2 = new Option(`Compás ${m + 1}`, String(m));
    el.loopStart.add(o1); el.loopEnd.add(o2);
  }
  state.loopStart = Math.min(state.loopStart, piece.measures - 1);
  state.loopEnd = Math.min(Math.max(state.loopStart, state.loopEnd), piece.measures - 1);
  el.loopStart.value = String(state.loopStart); el.loopEnd.value = String(state.loopEnd);

  renderScoreSvg(el.scoreSvg, piece, state, (idx) => setActiveNote(idx, true, true));
  updateTempoText();
  setActiveNote(Math.min(state.activeIndex, piece.notes.length - 1), false, false);
}

function stopPlayback() {
  state.playing = false;
  if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
  el.playBtn.classList.remove("playing"); el.playIcon.textContent = "▶"; el.playLabel.textContent = "Play";
  updateStatusChip();
}

function startPlayback() {
  stopPlayback(); ensureAudio();
  state.playing = true;
  el.playBtn.classList.add("playing"); el.playIcon.textContent = "❚❚"; el.playLabel.textContent = "Pausa";
  updateStatusChip();
  const valid = getLoopIndices();
  setActiveNote(valid.includes(state.activeIndex) ? state.activeIndex : valid[0], true, true);
  state.timerId = setInterval(() => {
    const v = getLoopIndices();
    setActiveNote(v[(v.indexOf(state.activeIndex) + 1) % v.length], true, true);
  }, Math.max(220, Math.round((60000 / currentPiece().bpm) / state.speed)));
}

function stopMic() {
  state.micActive = false;
  if (state.micRaf) cancelAnimationFrame(state.micRaf);
  if (state.micResources?.stream) state.micResources.stream.getTracks().forEach((t) => t.stop());
  state.micResources = null;
  el.micBtn.classList.remove("active-mic"); el.micBtn.setAttribute("aria-pressed", "false");
  el.meterFill.style.width = "0%"; el.detectedNoteLabel.textContent = "—";
  updateStatusChip();
}

async function toggleMic() {
  if (state.micActive) { stopMic(); return; }
  try {
    state.micResources = await startMicCapture({
      workletUrl: "/public/pitchProcessor.js",
      onWorkletPitch: ({ pitch, db }) => {
        if (!state.micActive || db < state.gateDb || pitch <= 0) return;
        handleDetectedPitch(pitch, db);
      }
    });
    state.micActive = true;
    el.micBtn.classList.add("active-mic"); el.micBtn.setAttribute("aria-pressed", "true");
    updateStatusChip();

    const buf = new Float32Array(state.micResources.analyser.fftSize);
    const tick = () => {
      if (!state.micActive) return;
      state.micResources.analyser.getFloatTimeDomainData(buf);
      const step = Math.max(1, Math.floor(buf.length / state.waveSamples.length));
      for (let i = 0; i < state.waveSamples.length; i++) state.waveSamples[i] = buf[i * step] * 2.4;
      const { freq, rms, db } = detectPitchYIN(buf, state.micResources.ctx.sampleRate, state.gateDb);
      state.liveAmp = Math.min(1, rms * 8);
      el.waveDbBadge.textContent = `${Math.max(-60, Math.round(db))} dB`;
      el.meterFill.style.width = `${Math.min(100, Math.round(rms * 580))}%`;
      if (freq > 0) handleDetectedPitch(freq, db);
      state.micRaf = requestAnimationFrame(tick);
    };
    tick();
  } catch (_) {
    showToast("No se otorgó permiso de micrófono.");
  }
}

function handleDetectedPitch(freq) {
  const piece = currentPiece();
  if (freq < piece.filterMin || freq > piece.filterMax) return;
  const { name, cents } = nearestNoteName(freq);
  el.detectedNoteLabel.textContent = `${name} (${Math.round(freq)} Hz)`;
  const now = performance.now();
  if (cents < 45 && now - state.lastMicMatchAt > 280) {
    const valid = getLoopIndices();
    const curPos = valid.indexOf(state.activeIndex);
    const match = valid.find((i, pos) => pos >= curPos && pos <= curPos + 2 && piece.notes[i].note === name);
    if (match !== undefined) {
      state.lastMicMatchAt = now;
      setActiveNote(match, false, true);
    }
  }
}

function loopRender() {
  state.phase += 0.008;
  if (state.z12Library) {
    const piece = currentPiece();
    const activeNote = piece.notes[state.activeIndex] || piece.notes[0];
    const uniquePitches = Array.from(new Set(piece.notes.filter((n) => n.m === activeNote.m).map((n) => pitchFromNote(n.note))));
    const scaleRoot = typeof state.z12Root === "number" ? state.z12Root : (piece.id === "piano-c" ? 0 : 9);
    const scaleDef = state.z12CustomScale || (piece.id === "piano-c"
      ? state.z12Library.escalas.diatonicas["Mayor (Jónica)"].mask
      : state.z12Library.escalas.diatonicas["Menor Natural (Eólica)"].mask);
    const { tension, suggestion } = drawSolarSystemZ12(el.fractalCanvas, {
      z12Library: state.z12Library, uniquePitches, activeRootPitch: pitchFromNote(activeNote.note),
      scaleRoot, scaleDef, phase: state.phase, liveAmp: state.liveAmp
    });
    el.intervalBadge.textContent = tension.label;
    el.fractalEq.textContent = `Z₁₂ · φ=0.618 · Tensión ${tension.level.toFixed(1)}${suggestion ? ` → ${suggestion.name}` : ""}`;
  }
  if (!state.micActive && !state.simActive) {
    for (let i = 0; i < state.waveSamples.length; i++) state.waveSamples[i] *= 0.92;
    state.liveAmp *= 0.92;
  }
  const waveColor = state.micActive || state.simActive ? "#00E5C3" : "#D49B54";
  drawWaveform(el.waveCanvas, state.waveSamples, waveColor);
  if (el.pipFloat.classList.contains("open")) drawWaveform(el.pipWaveCanvas, state.waveSamples, waveColor);
  requestAnimationFrame(loopRender);
}

async function refreshStorage() {
  const est = await getStorageEstimate();
  el.storageInfo.textContent = est ? `Uso local: ${est.usageMB} MB de ~${est.quotaMB} MB` : "Cuota no disponible.";
}

function populateSelects() {
  el.pieceSelect.innerHTML = "";
  state.pieces.forEach((p, idx) => el.pieceSelect.add(new Option(`${p.title} (${p.instrumentLabel})`, String(idx))));
  el.z12RootSelect.innerHTML = "";
  Z12_SHARPS.forEach((n, i) => el.z12RootSelect.add(new Option(n, String(i))));
  el.z12RootSelect.value = String(state.z12Root);
  el.z12ScaleSelect.innerHTML = "";
  Object.entries(state.z12Library.escalas).forEach(([group, scales]) => {
    const og = document.createElement("optgroup");
    og.label = group.replace(/_/g, " ");
    Object.keys(scales).forEach((sName) => og.appendChild(new Option(sName, `${group}::${sName}`)));
    el.z12ScaleSelect.appendChild(og);
  });
  el.z12ScaleSelect.value = "diatonicas::Menor Natural (Eólica)";
}

// Eventos
const setDrawer = (open) => { el.settingsPanel.classList.toggle("open", open); el.drawerBackdrop.classList.toggle("open", open); el.settingsToggle.setAttribute("aria-expanded", String(open)); if (open) refreshStorage(); };
el.settingsToggle.addEventListener("click", () => setDrawer(!el.settingsPanel.classList.contains("open")));
el.drawerCloseBtn.addEventListener("click", () => setDrawer(false));
el.drawerBackdrop.addEventListener("click", () => setDrawer(false));
el.playBtn.addEventListener("click", () => state.playing ? stopPlayback() : startPlayback());
el.prevBtn.addEventListener("click", () => { const v = getLoopIndices(); setActiveNote(v[(v.indexOf(state.activeIndex) - 1 + v.length) % v.length], true, true); });
el.nextBtn.addEventListener("click", () => { const v = getLoopIndices(); setActiveNote(v[(v.indexOf(state.activeIndex) + 1) % v.length], true, true); });
el.micBtn.addEventListener("click", toggleMic);
el.pieceSelect.addEventListener("change", () => { stopPlayback(); state.pieceIndex = Number(el.pieceSelect.value); state.activeIndex = 0; renderPiece(); });
el.tabToggle.addEventListener("click", () => { state.showTab = !state.showTab; safeSavePref("showTab", state.showTab); renderPiece(); });
el.speedRange.addEventListener("input", () => { state.speed = Number(el.speedRange.value); safeSavePref("speed", state.speed); updateTempoText(); if (state.playing) startPlayback(); });
el.gateSlider.addEventListener("input", () => { state.gateDb = Number(el.gateSlider.value); el.gateValue.textContent = `${state.gateDb} dB`; safeSavePref("gateDb", state.gateDb); });
el.z12RootSelect.addEventListener("change", () => { state.z12Root = Number(el.z12RootSelect.value); });
el.z12ScaleSelect.addEventListener("change", () => { const [g, n] = el.z12ScaleSelect.value.split("::"); state.z12CustomScale = state.z12Library.escalas[g][n].mask; });
el.loopStart.addEventListener("change", () => { state.loopStart = Number(el.loopStart.value); if (state.loopEnd < state.loopStart) state.loopEnd = state.loopStart; renderPiece(); });
el.loopEnd.addEventListener("change", () => { state.loopEnd = Number(el.loopEnd.value); if (state.loopStart > state.loopEnd) state.loopStart = state.loopEnd; renderPiece(); });
el.loopToggle.addEventListener("click", () => { state.loopEnabled = !state.loopEnabled; el.loopToggle.classList.toggle("active-mic", state.loopEnabled); el.loopToggle.textContent = `Bucle: ${state.loopEnabled ? "On" : "Off"}`; renderPiece(); });
el.pipBtn.addEventListener("click", () => el.pipFloat.classList.toggle("open"));
el.pipCloseBtn.addEventListener("click", () => el.pipFloat.classList.remove("open"));
el.pipPlayBtn.addEventListener("click", () => el.playBtn.click());
el.pipPrevBtn.addEventListener("click", () => el.prevBtn.click());
el.pipNextBtn.addEventListener("click", () => el.nextBtn.click());
el.broadcastBtn.addEventListener("click", () => {
  if (state.syncBus) { state.syncBus.close(); state.syncBus = null; el.broadcastBtn.textContent = "Sincronizar pestañas"; return; }
  state.syncBus = createSyncBus("espacio-musical-sync", (data) => {
    if (typeof data.activeIndex === "number") setActiveNote(data.activeIndex, false, false);
  });
  el.broadcastBtn.textContent = `Activo (${state.syncBus.mode})`;
  showToast(`Sincronización vía ${state.syncBus.mode}`);
});
el.simSignalBtn.addEventListener("click", () => {
  if (state.simActive) { state.simActive = false; clearInterval(state.simTimer); el.simSignalBtn.textContent = "Probar onda"; return; }
  state.simActive = true; el.simSignalBtn.textContent = "Detener prueba";
  state.simTimer = setInterval(() => { const v = getLoopIndices(); setActiveNote(v[(v.indexOf(state.activeIndex) + 1) % v.length], true, true); el.waveDbBadge.textContent = "-24 dB"; }, 760);
});

// MusicXML import + persistence in IndexedDB
el.scoreFileInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0]; if (!file) return;
  try {
    const text = await file.text();
    const xml = new DOMParser().parseFromString(text, "application/xml");
    const title = xml.querySelector("work-title")?.textContent?.trim() || file.name.replace(/\.(musicxml|xml)$/i, "");
    const notes = [];
    xml.querySelectorAll("measure").forEach((mEl, mIdx) => {
      if (mIdx >= 4) return;
      let b = 0;
      mEl.querySelectorAll("note").forEach((nEl) => {
        if (b >= 4) return;
        const step = nEl.querySelector("pitch > step")?.textContent;
        const oct = nEl.querySelector("pitch > octave")?.textContent;
        if (step && oct && NOTE_FREQS[`${step}${oct}`]) { notes.push({ m: mIdx, b, note: `${step}${oct}`, chord: step, rootHz: NOTE_FREQS[`${step}${oct}`], dur: 1 }); b++; }
      });
    });
    if (notes.length) {
      const pObj = { id: "imp-" + Date.now(), title, instrument: "guitar", instrumentLabel: "MusicXML", bpm: 80, timeSig: "4/4", hasTab: false, filterMin: 75, filterMax: 2100, measures: Math.max(...notes.map((x) => x.m)) + 1, notes };
      state.pieces.push(pObj); await saveScore(pObj).catch(() => {}); populateSelects();
      state.pieceIndex = state.pieces.length - 1; el.pieceSelect.value = String(state.pieceIndex); renderPiece();
      showToast(`Guardada localmente: ${title}`);
    }
  } catch (_) { showToast("Error leyendo MusicXML."); }
  e.target.value = "";
});

// Instalación beforeinstallprompt (Chromium)
let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredPrompt = e; el.installBtn.style.display = "inline-flex"; });
el.installBtn.addEventListener("click", async () => { if (!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; el.installBtn.style.display = "none"; });

// Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/service-worker.js").catch(() => {}));
}

// Init
(async () => {
  el.speedRange.value = String(state.speed);
  el.gateSlider.value = String(state.gateDb);
  el.gateValue.textContent = `${state.gateDb} dB`;
  state.z12Library = await (await fetch("/public/biblioteca_z12.json")).json();
  populateSelects();
  renderPiece();
  refreshStorage();
  loopRender();
})();
