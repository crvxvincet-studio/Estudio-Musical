const Z12_LIB = {"metadata": {"version": "4.5", "tipo": "Catálogo Transmodal Z12 Fractal y Colorimétrico", "descripcion": "Librería estática avanzada: Modos, Campos Armónicos, Semillas Fractales, Mapeo HSL Interválico y Enrutamiento Improvisacional."}, "geometria_fractal": {"constantes": {"phi": 1.6180339887, "crecimiento_octava": 2.0, "base_logaritmica": 2.7182818284}, "reglas_iteracion": {"profundidad_maxima": 4, "decaimiento_opacidad": 0.4, "decaimiento_radio": 0.618}, "colorimetria_intervalica": {"modelo": "HSL", "explicacion": "Mapeo de tonos (H) basado en la consonancia acústica. Tónica = Cian, Quintas = Azules fríos, Terceras Mayores = Cálidos/Amarillo, Terceras Menores = Púrpura, Tritono = Rojo.", "mapeo": {"0": {"h": 180, "s": 100, "l": 50}, "1": {"h": 330, "s": 80, "l": 50}, "2": {"h": 200, "s": 70, "l": 60}, "3": {"h": 280, "s": 90, "l": 55}, "4": {"h": 50, "s": 100, "l": 50}, "5": {"h": 160, "s": 80, "l": 60}, "6": {"h": 0, "s": 100, "l": 50}, "7": {"h": 220, "s": 100, "l": 55}, "8": {"h": 300, "s": 80, "l": 45}, "9": {"h": 40, "s": 90, "l": 55}, "10": {"h": 260, "s": 80, "l": 60}, "11": {"h": 20, "s": 90, "l": 50}}}}, "escalas": {"diatonicas": {"Mayor (Jónica)": {"mask": [0, 2, 4, 5, 7, 9, 11], "gravedad_base": 0.0, "luminosidad": "brillante", "acordes_grado": ["Maj7", "min7", "min7", "Maj7", "7", "min7", "m7b5"]}, "Dórica": {"mask": [0, 2, 3, 5, 7, 9, 10], "gravedad_base": 0.3, "luminosidad": "neutra oscura", "acordes_grado": ["min7", "min7", "Maj7", "7", "min7", "m7b5", "Maj7"]}, "Frigia": {"mask": [0, 1, 3, 5, 7, 8, 10], "gravedad_base": 0.5, "luminosidad": "oscura", "acordes_grado": ["min7", "Maj7", "7", "min7", "m7b5", "Maj7", "min7"]}, "Lidia": {"mask": [0, 2, 4, 6, 7, 9, 11], "gravedad_base": 0.1, "luminosidad": "muy brillante", "acordes_grado": ["Maj7", "7", "min7", "m7b5", "Maj7", "min7", "min7"]}, "Mixolidia": {"mask": [0, 2, 4, 5, 7, 9, 10], "gravedad_base": 0.2, "luminosidad": "brillante tensa", "acordes_grado": ["7", "min7", "m7b5", "Maj7", "min7", "min7", "Maj7"]}, "Menor Natural (Eólica)": {"mask": [0, 2, 3, 5, 7, 8, 10], "gravedad_base": 0.2, "luminosidad": "oscura", "acordes_grado": ["min7", "m7b5", "Maj7", "min7", "min7", "Maj7", "7"]}, "Locria": {"mask": [0, 1, 3, 5, 6, 8, 10], "gravedad_base": 0.9, "luminosidad": "muy oscura inestable", "acordes_grado": ["m7b5", "Maj7", "min7", "min7", "Maj7", "7", "min7"]}}, "pentatonicas_y_blues": {"Pentatónica Mayor": {"mask": [0, 2, 4, 7, 9], "gravedad_base": 0.0, "luminosidad": "brillante"}, "Pentatónica Menor": {"mask": [0, 3, 5, 7, 10], "gravedad_base": 0.1, "luminosidad": "oscura"}, "Blues": {"mask": [0, 3, 5, 6, 7, 10], "gravedad_base": 0.4, "luminosidad": "tensa blues"}}, "menor_armonica_y_modos": {"Menor Armónica": {"mask": [0, 2, 3, 5, 7, 8, 11], "gravedad_base": 0.6, "acordes_grado": ["mMaj7", "m7b5", "augMaj7", "min7", "7", "Maj7", "dim7"]}, "Frigia Mayor (Mixolidia b9 b13)": {"mask": [0, 1, 4, 5, 7, 8, 10], "gravedad_base": 0.8}}, "menor_melodica_y_modos": {"Menor Melódica": {"mask": [0, 2, 3, 5, 7, 9, 11], "gravedad_base": 0.4, "acordes_grado": ["mMaj7", "min7", "augMaj7", "7", "7", "m7b5", "m7b5"]}, "Lidia Aumentada": {"mask": [0, 2, 4, 6, 8, 9, 11], "gravedad_base": 0.7}, "Alterada (Super Locria)": {"mask": [0, 1, 3, 4, 6, 8, 10], "gravedad_base": 1.0, "luminosidad": "muy oscura"}}, "bebop": {"Bebop Mayor": {"mask": [0, 2, 4, 5, 7, 8, 9, 11], "gravedad_base": 0.2}, "Bebop Dominante": {"mask": [0, 2, 4, 5, 7, 8, 10, 11], "gravedad_base": 0.5}, "Bebop Menor": {"mask": [0, 2, 3, 5, 7, 8, 9, 10], "gravedad_base": 0.3}}, "simetricas_exoticas": {"Disminuida (T-ST)": {"mask": [0, 2, 3, 5, 6, 8, 9, 11], "gravedad_base": 0.85}, "Disminuida (ST-T)": {"mask": [0, 1, 3, 4, 6, 7, 9, 10], "gravedad_base": 0.9}, "Tonos Enteros": {"mask": [0, 2, 4, 6, 8, 10], "gravedad_base": 0.8}}}, "diccionario_acordes": {"May": {"mask": [0, 4, 7], "tension": 0.0, "extensiones": [9], "alteraciones": []}, "min": {"mask": [0, 3, 7], "tension": 0.05, "extensiones": [9, 11], "alteraciones": []}, "dim": {"mask": [0, 3, 6], "tension": 0.7, "extensiones": [], "alteraciones": []}, "aug": {"mask": [0, 4, 8], "tension": 0.6, "extensiones": [9], "alteraciones": []}, "sus2": {"mask": [0, 2, 7], "tension": 0.2, "extensiones": [], "alteraciones": []}, "sus4": {"mask": [0, 5, 7], "tension": 0.3, "extensiones": [], "alteraciones": []}, "Maj7": {"mask": [0, 4, 7, 11], "tension": 0.0, "extensiones": [9, 13], "alteraciones": ["#11"]}, "min7": {"mask": [0, 3, 7, 10], "tension": 0.1, "extensiones": [9, 11, 13], "alteraciones": []}, "7": {"mask": [0, 4, 7, 10], "tension": 0.5, "extensiones": [9, 13], "alteraciones": ["b9", "#9", "#11", "b13"]}, "mMaj7": {"mask": [0, 3, 7, 11], "tension": 0.4, "extensiones": [9, 11], "alteraciones": []}, "m7b5": {"mask": [0, 3, 6, 10], "tension": 0.75, "extensiones": [11], "alteraciones": []}, "dim7": {"mask": [0, 3, 6, 9], "tension": 0.9, "extensiones": [], "alteraciones": []}, "7sus4": {"mask": [0, 5, 7, 10], "tension": 0.35, "extensiones": [9, 13], "alteraciones": ["b9"]}}, "reglas_movimiento": {"May": ["min", "7", "Maj7"], "min": ["dim", "7", "min7"], "dim": ["May", "min"], "aug": ["min", "May"], "sus4": ["May", "7"], "Maj7": ["min7", "7", "dim7"], "min7": ["7", "m7b5", "Maj7", "min7"], "7": ["May", "min", "Maj7", "mMaj7"], "m7b5": ["7", "dim7"], "dim7": ["May", "min", "m7b5"], "mMaj7": ["min7", "7"]}, "escalas_por_acorde": {"May": ["Mayor (Jónica)", "Lidia", "Pentatónica Mayor"], "min": ["Dórica", "Menor Natural (Eólica)", "Pentatónica Menor"], "Maj7": ["Mayor (Jónica)", "Lidia"], "min7": ["Dórica", "Frigia", "Menor Natural (Eólica)"], "7": ["Mixolidia", "Alterada (Super Locria)", "Lidia Aumentada", "Disminuida (ST-T)", "Bebop Dominante"], "m7b5": ["Locria", "Menor Melódica"], "dim7": ["Disminuida (T-ST)", "Menor Armónica"], "mMaj7": ["Menor Melódica", "Menor Armónica"]}, "armonicos_fisicos": {"Serie Natural": {"semilla_base": [0], "nodos_recursivos": [0, 12, 19, 24, 28, 31, 34, 36], "descripcion": "El vector de crecimiento fractal puro basado en la vibración acústica."}}};
    const NOTE_NAMES = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
    const DIATONIC_STEP = { C:0, D:1, E:2, F:3, G:4, A:5, B:6 };
    const TUNINGS = {
      standard: [64, 59, 55, 50, 45, 40],
      dropD:    [64, 59, 55, 50, 45, 38],
      dadgad:   [62, 57, 55, 50, 45, 38],
      halfDown: [63, 58, 54, 49, 44, 39]
    };

    // Showcase lessons using the NEW measures[].events[] model!
    const LESSONS = [
      {
        id: "ritmo-mixto",
        title: "Estudio Rítmico (Anacrusa · 4/4 → 3/4)",
        bpm: 76,
        measures: [
          {
            timeSig: "4/4", pickup: true, rehearsalMark: "A", dynamic: "mp",
            events: [
              { beat: 0, dur: 1, notes: [{ s: 3, fret: 0, midi: 55, articulations: ["i"] }] }
            ]
          },
          {
            timeSig: "4/4", pickup: false, dynamic: "mf",
            events: [
              { beat: 0, dur: 1, notes: [
                { s: 5, fret: 0, midi: 45, articulations: ["p"] },
                { s: 3, fret: 2, midi: 57, articulations: ["i"] },
                { s: 2, fret: 1, midi: 60, articulations: ["m"] }
              ]},
              { beat: 1, dur: 0.5, notes: [{ s: 1, fret: 0, midi: 64, articulations: ["a"] }] },
              { beat: 1.5, dur: 0.5, notes: [{ s: 2, fret: 3, midi: 62, articulations: ["m"] }] },
              { beat: 2, dur: 1, rest: true, notes: [] },
              { beat: 3, dur: 1, tie: true, notes: [{ s: 2, fret: 1, midi: 60, articulations: ["i"] }] }
            ]
          },
          {
            timeSig: "3/4", pickup: false, rehearsalMark: "B", dynamic: "f",
            events: [
              { beat: 0, dur: 1, notes: [{ s: 2, fret: 1, midi: 60, articulations: ["PM"] }] },
              { beat: 1, dur: 1, tuplet: { actual: 3, normal: 2 }, notes: [{ s: 1, fret: 0, midi: 64, articulations: ["H"] }] },
              { beat: 1.66, dur: 1, tuplet: { actual: 3, normal: 2 }, notes: [{ s: 1, fret: 1, midi: 65 }] },
              { beat: 2.33, dur: 1, tuplet: { actual: 3, normal: 2 }, notes: [{ s: 1, fret: 3, midi: 67 }] }
            ]
          },
          {
            timeSig: "3/4", pickup: false,
            events: [
              { beat: 0, dur: 3, notes: [
                { s: 5, fret: 0, midi: 45, articulations: ["p"] },
                { s: 4, fret: 2, midi: 52 },
                { s: 3, fret: 2, midi: 57 }
              ]}
            ]
          }
        ]
      },
      {
        id: "acordes-arpegio",
        title: "Acordes y Arpegio en Am (4/4)",
        bpm: 84,
        measures: [
          {
            timeSig: "4/4", rehearsalMark: "A", dynamic: "mf",
            events: [
              { beat: 0, dur: 1.5, notes: [{ s: 5, fret: 0, midi: 45, articulations: ["p"] }, { s: 2, fret: 1, midi: 60, articulations: ["m"] }] },
              { beat: 1.5, dur: 0.5, notes: [{ s: 3, fret: 2, midi: 57, articulations: ["i"] }] },
              { beat: 2, dur: 2, notes: [{ s: 4, fret: 2, midi: 52, articulations: ["p"] }, { s: 1, fret: 0, midi: 64, articulations: ["a"] }] }
            ]
          },
          {
            timeSig: "4/4",
            events: [
              { beat: 0, dur: 0.5, notes: [{ s: 4, fret: 0, midi: 50, articulations: ["PM"] }] },
              { beat: 0.5, dur: 0.5, notes: [{ s: 3, fret: 2, midi: 57, articulations: ["H"] }] },
              { beat: 1, dur: 1, rest: true, notes: [] },
              { beat: 2, dur: 2, notes: [{ s: 5, fret: 0, midi: 45 }, { s: 3, fret: 2, midi: 57 }, { s: 1, fret: 0, midi: 64 }] }
            ]
          }
        ]
      }
    ];

    const state = {
      lessons: LESSONS,
      activeLessonId: "ritmo-mixto",
      measures: LESSONS[0].measures,
      rangeStart: 0,
      rangeEnd: LESSONS[0].measures.length - 1,
      playScope: "full", // "range" | "full" 
      bpm: 76,
      speed: 1,
      metroOn: true,
      countInBeats: 4,
      loopOn: false,
      strictPolicy: "click-keeps", // click-keeps | pause-all | resync-downbeat
      genCat: "scale",
      followMode: "timer",         // timer | flexible | strict
      tolerance: 1,
      tuning: "standard",
      capo: 0,
      a4Hz: 440,
      showTab: true,
      zoom: 1,
      // Temporal cursor { measureIdx, eventIdx }
      cursor: { m: 0, e: 0 },
      playState: "idle", // idle | countin | playing | paused
      _strictPlayedKey: "",
      playTimer: null,
      eventStates: {}, // "m:e" -> correct | wrong | skipped
      hits: 0, misses: 0,
      // Anti-false-positive audio state
      micActive: false, micStream: null, rafMic: null,
      noiseFloor: 0.012,
      stableMidi: null, stableFrames: 0, stableSince: 0, lastAcceptedTs: 0
    };

    const el = {
      toggleCatalogBtn: document.getElementById("toggleCatalogBtn"),
      catalogDrawer: document.getElementById("catalogDrawer"),
      genRootSel: document.getElementById("genRootSel"),
      genPosSel: document.getElementById("genPosSel"),
      genDirSel: document.getElementById("genDirSel"),
      quickCatalogChips: document.getElementById("quickCatalogChips"),
      boardBtn: document.getElementById("boardBtn"),
      darkModeBtn: document.getElementById("darkModeBtn"),
      printBtn: document.getElementById("printBtn"),
      lessonSelect: document.getElementById("lessonSelect"),
      rangeStartSel: document.getElementById("rangeStartSel"),
      rangeEndSel: document.getElementById("rangeEndSel"),
      metroToggleBtn: document.getElementById("metroToggleBtn"),
      beatDots: document.getElementById("beatDots"),
      bpmInput: document.getElementById("bpmInput"),
      speedSelect: document.getElementById("speedSelect"),
      countInSelect: document.getElementById("countInSelect"),
      loopToggleBtn: document.getElementById("loopToggleBtn"),
      strictPolicySelect: document.getElementById("strictPolicySelect"),
      toleranceSelect: document.getElementById("toleranceSelect"),
      tuningSelect: document.getElementById("tuningSelect"),
      capoSelect: document.getElementById("capoSelect"),
      a4Select: document.getElementById("a4Select"),
      refToneBtn: document.getElementById("refToneBtn"),
      aulaTitle: document.getElementById("aulaTitle"),
      aulaSub: document.getElementById("aulaSub"),
      followModeSelect: document.getElementById("followModeSelect"),
      zoomSelect: document.getElementById("zoomSelect"),
      tabToggleChk: document.getElementById("tabToggleChk"),
      countInBanner: document.getElementById("countInBanner"),
      scoreScroll: document.getElementById("scoreScroll"),
      scoreSvg: document.getElementById("scoreSvg"),
      followStatus: document.getElementById("followStatus"),
      timeCounter: document.getElementById("timeCounter"),
      simHitBtn: document.getElementById("simHitBtn"),
      skipNoteBtn: document.getElementById("skipNoteBtn"),
      waveCanvas: document.getElementById("waveCanvas"),
      dbLabel: document.getElementById("dbLabel"),
      rewindBtn: document.getElementById("rewindBtn"),
      playBtn: document.getElementById("playBtn"),
      stopBtn: document.getElementById("stopBtn"),
      micBtn: document.getElementById("micBtn"),
      boardOverlay: document.getElementById("boardOverlay"),
      boardCanvas: document.getElementById("boardCanvas"),
      boardClearBtn: document.getElementById("boardClearBtn"),
      boardCloseBtn: document.getElementById("boardCloseBtn"),
      toast: document.getElementById("toast")
    };

    function tuningMidis() { return TUNINGS[state.tuning] || TUNINGS.standard; }
    function stringLabels() { return tuningMidis().map((m, i) => (i === 0 && m === 64 ? "e" : NOTE_NAMES[((m % 12) + 12) % 12])); }
    function beatsFromTimeSig(ts = "4/4") { const [n, d] = String(ts).split("/").map(Number); return d === 8 ? (n || 6) : (n || 4); }
    function midiToName(m) { return NOTE_NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1); }
    function midiToHz(m) { return Number((state.a4Hz * Math.pow(2, (m - 69) / 12)).toFixed(2)); }
    function midiToStaffY(midi, bottomY = 132, step = 7) {
      const pc = ((midi % 12) + 12) % 12, oct = Math.floor(midi / 12) - 1;
      const abs = oct * 7 + DIATONIC_STEP[NOTE_NAMES[pc][0]];
      return bottomY - (abs - 30) * step;
    }
    function evKey(m, e) { return `${m}:${e}`; }

    // ── Ported from Partitura Viva (grok-workspace): Guitar fundamental check + PitchStabilizer + listening profiles ──
    const LISTENING_PROFILES = {
      guitar: {
        name: "guitar", minFreq: 70, maxFreq: 1200, clarityThreshold: 0.36,
        stabilityMs: 40, octaveShifts: [-24, -12, 12, 24], rmsNoiseFloor: 0.0035,
        fftSize: 4096, highpassHz: 30, dropoutMs: 240, outlierFrames: 4, bias: "guitar"
      },
      melody: {
        name: "melody", minFreq: 80, maxFreq: 1800, clarityThreshold: 0.70,
        stabilityMs: 80, octaveShifts: [-12, 12], rmsNoiseFloor: 0.009,
        fftSize: 4096, highpassHz: 55, dropoutMs: 100, outlierFrames: 1, bias: "strict"
      }
    };
    function getListeningProfile() {
      return state.audioEngine === "piano-warm" ? LISTENING_PROFILES.melody : LISTENING_PROFILES.guitar;
    }

    function normCorrAt(buf, lag) {
      const n = buf.length - lag;
      if (lag < 2 || n < 32) return 0;
      let sum = 0, e1 = 0, e2 = 0;
      const step = n > 2048 ? 2 : 1;
      for (let i = 0; i < n; i += step) {
        const a = buf[i] || 0, b = buf[i + lag] || 0;
        sum += a * b; e1 += a * a; e2 += b * b;
      }
      const den = Math.sqrt(e1 * e2);
      return den > 1e-9 ? sum / den : 0;
    }

    function preferFundamental(buf, sampleRate, freq, minFreq, maxDivisor = 4, bias = "guitar") {
      if (!freq || freq < 1) return freq;
      let best = freq;
      let bestScore = normCorrAt(buf, Math.round(sampleRate / freq));
      for (let d = 2; d <= Math.min(4, maxDivisor); d++) {
        const lower = freq / d;
        if (lower < minFreq) continue;
        const score = normCorrAt(buf, Math.round(sampleRate / lower));
        const ok = bias === "guitar"
          ? (score >= 0.28 && score >= bestScore - 0.1)
          : (score >= 0.40 && score > bestScore + 0.06);
        if (ok) { best = lower; bestScore = score; }
      }
      return best;
    }

    class PitchStabilizer {
      constructor(windowSize = 4, dropoutMs = 240) {
        this.windowSize = windowSize;
        this.dropoutMs = dropoutMs;
        this.recent = []; this.held = null; this.lastLoudAt = 0; this.misses = 0;
      }
      reset() { this.recent = []; this.held = null; this.lastLoudAt = 0; this.misses = 0; }
      setDropout(ms) { this.dropoutMs = ms; }
      snapOctave(evt) {
        if (!this.held) return evt;
        const diff = Math.abs(evt.midi - this.held.midi);
        if (diff === 12 || diff === 24) {
          return { ...evt, midi: this.held.midi };
        }
        return evt;
      }
      majority() {
        if (!this.recent.length) return null;
        const counts = new Map();
        let best = null, bestC = 0;
        for (const m of this.recent) {
          const c = (counts.get(m) || 0) + 1; counts.set(m, c);
          if (c > bestC) { bestC = c; best = m; }
        }
        return best;
      }
      push(evt) {
        if (!evt || evt.silent) {
          if (this.held && evt && evt.timestamp - this.lastLoudAt < this.dropoutMs) {
            return { ...this.held, timestamp: evt.timestamp, rms: evt.rms };
          }
          this.recent = []; this.misses = 0; return evt;
        }
        this.lastLoudAt = evt.timestamp;
        const snapped = this.snapOctave(evt);
        this.recent.push(snapped.midi);
        if (this.recent.length > this.windowSize) this.recent.shift();
        const mode = this.majority();
        if (mode === null) { this.held = snapped; return snapped; }
        if (snapped.midi !== mode && this.misses < 2 && this.held) {
          this.misses++;
          return { ...this.held, timestamp: evt.timestamp, rms: evt.rms, confidence: evt.confidence };
        }
        this.misses = 0;
        const stable = { ...snapped, midi: mode };
        this.held = stable;
        return stable;
      }
    }
    const _pitchStabilizer = new PitchStabilizer(4, 240);

    // ── Reference Audio Track + IndexedDB + Waveform Editor + Tap-to-Sync + RMS Onsets ──
    const AUDIO_DB_NAME = "em_audio_db_v1";
    const AUDIO_STORE = "tracks";
    const _refAudio = {
      el: new Audio(),
      lessonId: null,
      blob: null,
      url: null,
      name: "",
      duration: 0,
      buffer: null,
      markers: [], // [{ m: measureIndex, t: seconds }]
      tapNextMeasure: 0,
      rafId: null,
      draggingIdx: -1,
      mediaRecorder: null,
      recChunks: [],
      recStream: null
    };
    _refAudio.el.preload = "auto";
    _refAudio.el.preservesPitch = true;

    function openAudioDb() {
      return new Promise((resolve, reject) => {
        if (!window.indexedDB) { reject(new Error("no-idb")); return; }
        const req = indexedDB.open(AUDIO_DB_NAME, 1);
        req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(AUDIO_STORE)) req.result.createObjectStore(AUDIO_STORE); };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }
    async function idbSaveTrack(lessonId, record) {
      try {
        const db = await openAudioDb();
        await new Promise((res, rej) => {
          const tx = db.transaction(AUDIO_STORE, "readwrite");
          tx.objectStore(AUDIO_STORE).put(record, lessonId);
          tx.oncomplete = res; tx.onerror = () => rej(tx.error);
        });
      } catch (_) {}
    }
    async function idbLoadTrack(lessonId) {
      try {
        const db = await openAudioDb();
        return await new Promise((res) => {
          const tx = db.transaction(AUDIO_STORE, "readonly");
          const rq = tx.objectStore(AUDIO_STORE).get(lessonId);
          rq.onsuccess = () => res(rq.result || null);
          rq.onerror = () => res(null);
        });
      } catch (_) { return null; }
    }
    async function idbDeleteTrack(lessonId) {
      try {
        const db = await openAudioDb();
        await new Promise((res) => {
          const tx = db.transaction(AUDIO_STORE, "readwrite");
          tx.objectStore(AUDIO_STORE).delete(lessonId);
          tx.oncomplete = res; tx.onerror = res;
        });
      } catch (_) {}
    }

    function updateAudioBadge() {
      const b = document.getElementById("refAudioBadge");
      const st = document.getElementById("syncAudioStatus");
      const hasTrack = Boolean(_refAudio.url && _refAudio.lessonId === state.activeLessonId);
      if (b) b.style.display = hasTrack ? "inline-flex" : "none";
      if (st) st.textContent = hasTrack
        ? `${_refAudio.name || "Pista adjunta"} · ${_refAudio.duration ? _refAudio.duration.toFixed(1) + " s" : ""} · ${_refAudio.markers.length} marca(s)`
        : "Sin pista adjunta";
      renderSyncMarkersSummary();
    }

    function renderSyncMarkersSummary() {
      const box = document.getElementById("syncMarkersSummary");
      const lbl = document.getElementById("syncTimeLabel");
      if (lbl) lbl.textContent = `${(_refAudio.el.currentTime || 0).toFixed(2)} s · ${_refAudio.markers.length} marcas`;
      if (!box) return;
      box.innerHTML = "";
      _refAudio.markers.sort((a, b) => a.m - b.m).forEach((mk) => {
        const sp = document.createElement("span");
        sp.className = "measure-pill in-range";
        sp.textContent = `C${mk.m + 1}: ${mk.t.toFixed(2)}s`;
        sp.style.cursor = "pointer";
        sp.title = "Saltar a esta marca";
        sp.addEventListener("click", () => {
          if (_refAudio.url) { _refAudio.el.currentTime = mk.t; drawSyncWaveform(); }
        });
        box.appendChild(sp);
      });
    }

    function drawSyncWaveform() {
      const canvas = document.getElementById("syncWaveCanvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const rect = canvas.getBoundingClientRect();
      const W = Math.max(300, Math.round(rect.width || canvas.width));
      const H = Math.max(80, Math.round(rect.height || 112));
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#0B1B22"; ctx.fillRect(0, 0, W, H);

      // Center baseline
      ctx.strokeStyle = "rgba(126,224,199,0.2)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke();

      if (!_refAudio.buffer) {
        ctx.fillStyle = "#9BA8B4"; ctx.font = "600 12px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Sube un archivo de audio o pulsa «Grabar pista» para ver la onda", W / 2, H / 2 + 4);
        return;
      }

      const data = _refAudio.buffer.getChannelData(0);
      const step = Math.max(1, Math.floor(data.length / W));
      ctx.fillStyle = "#4DA087";
      for (let x = 0; x < W; x++) {
        let min = 1, max = -1;
        const base = x * step;
        for (let i = 0; i < step && base + i < data.length; i++) {
          const v = data[base + i];
          if (v < min) min = v;
          if (v > max) max = v;
        }
        const y1 = ((1 - max) * 0.5) * (H - 18) + 14;
        const y2 = ((1 - min) * 0.5) * (H - 18) + 14;
        ctx.fillRect(x, y1, 1, Math.max(1, y2 - y1));
      }

      const dur = Math.max(0.01, _refAudio.duration || _refAudio.buffer.duration);
      // Draw measure markers (draggable!)
      _refAudio.markers.forEach((mk) => {
        const mx = Math.max(6, Math.min(W - 6, (mk.t / dur) * W));
        ctx.strokeStyle = "#E0915C"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(mx, 0); ctx.lineTo(mx, H); ctx.stroke();
        ctx.fillStyle = "#E0915C";
        ctx.fillRect(mx - 12, 2, 24, 15);
        ctx.fillStyle = "#0F1419"; ctx.font = "700 10px Inter, system-ui, sans-serif";
        ctx.textAlign = "center"; ctx.fillText(`C${mk.m + 1}`, mx, 13);
      });

      // Draw current playhead
      const px = Math.max(0, Math.min(W, ((_refAudio.el.currentTime || 0) / dur) * W));
      ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, H); ctx.stroke();
    }

    function detectOnsetsDraft() {
      if (!_refAudio.buffer) { showToast("Primero sube o graba una pista de audio"); return; }
      const buf = _refAudio.buffer;
      const sr = buf.sampleRate;
      const data = buf.getChannelData(0);
      const win = Math.floor(sr * 0.04); // 40ms RMS window
      const energies = [];
      for (let i = 0; i + win < data.length; i += win) {
        let s = 0;
        for (let j = 0; j < win; j++) { const v = data[i + j]; s += v * v; }
        energies.push({ t: i / sr, rms: Math.sqrt(s / win) });
      }
      if (energies.length < 4) return;
      const meanRms = energies.reduce((a, b) => a + b.rms, 0) / energies.length;
      const thresh = Math.max(0.025, meanRms * 1.45);
      const numM = Math.max(1, state.measures.length);
      const estBarSec = Math.max(0.8, buf.duration / numM);
      const minGap = estBarSec * 0.55;

      const peaks = [];
      for (let i = 1; i < energies.length - 1; i++) {
        const cur = energies[i];
        if (cur.rms > thresh && cur.rms >= energies[i - 1].rms && cur.rms > energies[i + 1].rms) {
          if (!peaks.length || cur.t - peaks[peaks.length - 1] >= minGap) peaks.push(cur.t);
        }
      }
      // Build markers matching measures (start at first peak or 0s)
      const markers = [];
      for (let m = 0; m < numM; m++) {
        const t = m < peaks.length ? peaks[m] : Math.min(buf.duration - 0.1, m * estBarSec);
        markers.push({ m, t: Number(Math.max(0, t).toFixed(2)) });
      }
      _refAudio.markers = markers;
      _refAudio.tapNextMeasure = numM;
      saveCurrentTrackMeta();
      drawSyncWaveform();
      updateAudioBadge();
      showToast(`Borrador: ${markers.length} marcas propuestas. Arrástralas sobre la onda para afinar.`);
    }

    async function loadAudioBlobIntoEditor(blob, name = "Pista grabada", savedMarkers = null) {
      if (_refAudio.url) URL.revokeObjectURL(_refAudio.url);
      _refAudio.blob = blob;
      _refAudio.name = name;
      _refAudio.lessonId = state.activeLessonId;
      _refAudio.url = URL.createObjectURL(blob);
      _refAudio.el.src = _refAudio.url;
      _refAudio.el.playbackRate = state.speed || 1;
      try {
        const ab = await blob.arrayBuffer();
        const ctx = ensureAudio();
        _refAudio.buffer = await ctx.decodeAudioData(ab.slice(0));
        _refAudio.duration = _refAudio.buffer.duration;
      } catch (_) {
        _refAudio.buffer = null;
        _refAudio.duration = 0;
      }
      if (Array.isArray(savedMarkers) && savedMarkers.length) {
        _refAudio.markers = savedMarkers;
        _refAudio.tapNextMeasure = savedMarkers.length;
      } else {
        // Default even markers across measures so playback syncs immediately
        const dur = _refAudio.duration || Math.max(2, state.measures.length * 2.5);
        _refAudio.markers = state.measures.map((_, m) => ({ m, t: Number(((m / Math.max(1, state.measures.length)) * dur).toFixed(2)) }));
        _refAudio.tapNextMeasure = 0;
      }
      await idbSaveTrack(state.activeLessonId, { blob, name, markers: _refAudio.markers });
      drawSyncWaveform();
      updateAudioBadge();
    }

    async function saveCurrentTrackMeta() {
      if (_refAudio.blob && _refAudio.lessonId === state.activeLessonId) {
        await idbSaveTrack(state.activeLessonId, { blob: _refAudio.blob, name: _refAudio.name, markers: _refAudio.markers });
      }
    }

    async function restoreTrackForLesson(lessonId) {
      const rec = await idbLoadTrack(lessonId);
      if (rec && rec.blob) {
        await loadAudioBlobIntoEditor(rec.blob, rec.name || "Pista guardada", rec.markers || []);
      } else {
        if (_refAudio.url) { URL.revokeObjectURL(_refAudio.url); }
        _refAudio.url = null; _refAudio.blob = null; _refAudio.buffer = null;
        _refAudio.duration = 0; _refAudio.markers = []; _refAudio.lessonId = lessonId;
        _refAudio.el.removeAttribute("src");
        drawSyncWaveform();
        updateAudioBadge();
      }
    }

    function syncCursorToAudioTime(tSec) {
      if (!_refAudio.markers.length) return;
      const sorted = [..._refAudio.markers].sort((a, b) => a.t - b.t);
      let activeM = sorted[0].m;
      for (const mk of sorted) {
        if (tSec >= mk.t - 0.03) activeM = mk.m;
        else break;
      }
      if (activeM !== state.cursor.m) {
        state.cursor = { m: Math.min(activeM, state.measures.length - 1), e: 0 };
        updatePlayheadVisual();
      }
    }

    function startAudioSyncLoop() {
      cancelAnimationFrame(_refAudio.rafId);
      const tick = () => {
        if (_refAudio.el.paused || _refAudio.el.ended) {
          if (_refAudio.el.ended) {
            if (state.loopOn) {
              const b = getEffectiveBounds();
              const startMk = _refAudio.markers.find((x) => x.m === b.start);
              _refAudio.el.currentTime = startMk ? startMk.t : 0;
              _refAudio.el.play().catch(() => {});
            } else {
              state.playState = "idle";
              el.playBtn.textContent = "▶";
              updatePlayheadVisual();
              return;
            }
          } else {
            drawSyncWaveform(); renderSyncMarkersSummary(); return;
          }
        }
        const t = _refAudio.el.currentTime || 0;
        const b = getEffectiveBounds();
        if (state.playScope === "range") {
          const endNext = _refAudio.markers.find((x) => x.m === b.end + 1);
          if (endNext && t >= endNext.t) {
            if (state.loopOn) {
              const startMk = _refAudio.markers.find((x) => x.m === b.start);
              _refAudio.el.currentTime = startMk ? startMk.t : 0;
            } else {
              _refAudio.el.pause();
              state.playState = "idle";
              el.playBtn.textContent = "▶";
              return;
            }
          }
        }
        syncCursorToAudioTime(t);
        drawSyncWaveform();
        renderSyncMarkersSummary();
        _refAudio.rafId = requestAnimationFrame(tick);
      };
      _refAudio.rafId = requestAnimationFrame(tick);
    }

    function setGlobalSpeed(spd) {
      state.speed = Number(spd) || 1;
      const v = String(state.speed);
      const s1 = document.getElementById("liveSpeedSel");
      const s2 = document.getElementById("syncSpeedSel");
      if (s1 && s1.value !== v) s1.value = v;
      if (s2 && s2.value !== v) s2.value = v;
      if (el.speedSelect && el.speedSelect.value !== v) el.speedSelect.value = v;
      _refAudio.el.playbackRate = state.speed;
      _refAudio.el.preservesPitch = true;
      updatePlayheadVisual();
    }


    let toastT = null;
    function showToast(msg) { el.toast.textContent = msg; el.toast.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.toast.classList.remove("show"), 2200); }

    // Audio synth
    let audioCtx = null;
    function ensureAudio() {
      if (!audioCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) audioCtx = new AC(); }
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }
    // Real SoundFont (.sf2/.sf3) hook + Karplus-Strong plucked acoustic guitar + warm piano
    let _masterBus = null, _reverbNode = null, _sfAvailable = { guitar: false, piano: false };
    state.audioEngine = "guitar-ks"; // "guitar-ks" | "piano-warm" | "soundfont"

    function ensureAudioBus() {
      const ctx = ensureAudio(); if (!ctx) return null;
      if (_masterBus) return { ctx, out: _masterBus };
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 18; comp.ratio.value = 3;
      comp.attack.value = 0.008; comp.release.value = 0.16;

      // Subtle room impulse response for natural acoustic tail
      const irLen = Math.floor(ctx.sampleRate * 0.9);
      const irBuf = ctx.createBuffer(2, irLen, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = irBuf.getChannelData(ch);
        for (let i = 0; i < irLen; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / irLen, 3.2) * 0.25;
        }
      }
      _reverbNode = ctx.createConvolver();
      _reverbNode.buffer = irBuf;
      const wet = ctx.createGain(); wet.gain.value = 0.18;
      const dry = ctx.createGain(); dry.gain.value = 0.92;

      const bus = ctx.createGain(); bus.gain.value = 0.85;
      bus.connect(dry); dry.connect(comp);
      bus.connect(_reverbNode); _reverbNode.connect(wet); wet.connect(comp);
      comp.connect(ctx.destination);
      _masterBus = bus;
      return { ctx, out: _masterBus };
    }

    function playKarplusStrong(ctx, out, freq, dur) {
      const totalDur = Math.max(0.45, Math.min(3.5, dur + 0.75));
      const sr = ctx.sampleRate;
      const N = Math.max(2, Math.round(sr / freq));
      const totalSamples = Math.floor(sr * totalDur);
      const buf = ctx.createBuffer(1, totalSamples, sr);
      const outData = buf.getChannelData(0);
      const ring = new Float32Array(N);

      // Warm plucked excitation (filtered noise burst)
      let prevN = 0;
      for (let i = 0; i < N; i++) {
        const white = Math.random() * 2 - 1;
        prevN = 0.6 * prevN + 0.4 * white;
        ring[i] = prevN;
      }
      const damp = freq < 160 ? 0.9965 : (freq < 330 ? 0.9945 : 0.9915);
      let idx = 0;
      for (let i = 0; i < totalSamples; i++) {
        const cur = ring[idx];
        const nextIdx = (idx + 1) % N;
        ring[idx] = (cur + ring[nextIdx]) * 0.5 * damp;
        outData[i] = cur;
        idx = nextIdx;
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;

      // Guitar body resonance EQ (wooden low-mid warmth + gentle string brightness)
      const bodyLow = ctx.createBiquadFilter();
      bodyLow.type = "peaking"; bodyLow.frequency.value = 190; bodyLow.Q.value = 1.4; bodyLow.gain.value = 4.5;
      const bodyAir = ctx.createBiquadFilter();
      bodyAir.type = "lowpass"; bodyAir.frequency.value = Math.min(4200, freq * 7.5);
      const g = ctx.createGain();
      const now = ctx.currentTime;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.32, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0008, now + totalDur);

      src.connect(bodyLow); bodyLow.connect(bodyAir); bodyAir.connect(g); g.connect(out);
      src.start(now); src.stop(now + totalDur + 0.02);
    }

    function playWarmPiano(ctx, out, freq, dur) {
      const now = ctx.currentTime;
      const totalDur = Math.max(0.4, Math.min(3.2, dur + 0.65));
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.24, now + 0.009);
      g.gain.exponentialRampToValueAtTime(0.08, now + 0.14);
      g.gain.exponentialRampToValueAtTime(0.0008, now + totalDur);

      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(Math.min(5200, freq * 8), now);
      lp.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 2.2), now + totalDur);

      const harmonics = [
        { mult: 1, type: "triangle", gain: 0.72, detune: 0 },
        { mult: 2, type: "sine", gain: 0.28, detune: 2 },
        { mult: 3, type: "sine", gain: 0.11, detune: -2 },
        { mult: 1, type: "sine", gain: 0.18, detune: 3.5 }
      ];
      harmonics.forEach((h) => {
        const osc = ctx.createOscillator();
        const og = ctx.createGain();
        osc.type = h.type;
        osc.frequency.value = freq * h.mult;
        osc.detune.value = h.detune;
        og.gain.value = h.gain;
        osc.connect(og); og.connect(lp);
        osc.start(now); osc.stop(now + totalDur + 0.03);
      });
      lp.connect(g); g.connect(out);
    }

    async function checkLocalSoundFonts(notify = false) {
      const checkUrl = async (u) => {
        try { const r = await fetch(u, { method: "HEAD" }); return r.ok; } catch (_) { return false; }
      };
      _sfAvailable.guitar = await checkUrl("/public/soundfonts/guitar.sf2");
      _sfAvailable.piano = await checkUrl("/public/soundfonts/piano.sf2");
      const statusEl = document.getElementById("sfStatusText");
      if (statusEl) {
        if (_sfAvailable.guitar || _sfAvailable.piano) {
          const found = [_sfAvailable.guitar ? "guitar.sf2" : null, _sfAvailable.piano ? "piano.sf2" : null].filter(Boolean).join(", ");
          statusEl.textContent = `SoundFont detectado: ${found}. Listo para conectar SpessaSynth/alphaTab en window.EM_SOUNDFONT_ADAPTER.`;
        } else {
          statusEl.textContent = "Sin .sf2 local en /public/soundfonts/. Usando motor acústico integrado (Karplus-Strong / Piano cálido).";
        }
      }
      if (notify) showToast(_sfAvailable.guitar || _sfAvailable.piano ? "SoundFont .sf2 detectado" : "Sin .sf2 local; usando Karplus-Strong");
    }

    function playTone(midi, dur = 0.5) {
      const adjMidi = midi + state.capo;
      // Optional real SoundFont adapter hook (SpessaSynth / alphaTab)
      if (state.audioEngine === "soundfont" && window.EM_SOUNDFONT_ADAPTER && typeof window.EM_SOUNDFONT_ADAPTER.playNote === "function") {
        try { window.EM_SOUNDFONT_ADAPTER.playNote(adjMidi, dur); return; } catch (_) {}
      }
      const bus = ensureAudioBus(); if (!bus) return;
      const freq = midiToHz(adjMidi);
      if (state.audioEngine === "piano-warm") playWarmPiano(bus.ctx, bus.out, freq, dur);
      else playKarplusStrong(bus.ctx, bus.out, freq, dur);
    }
    function playClick(accent = false) {
      if (!state.metroOn) return;
      const ctx = ensureAudio(); if (!ctx) return;
      const now = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = accent ? 1180 : 860;
      g.gain.setValueAtTime(accent ? 0.22 : 0.12, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now + 0.05);
    }
    const _activeMetroNodes = new Set();
    let _lookaheadId = null;
    let _nextClickTime = 0;
    let _clickBeat = 0;

    function measureContentBeats(mObj) {
      return (mObj?.events || []).reduce((sum, ev) => {
        const dur = ev.tuplet ? ev.dur * (ev.tuplet.normal / ev.tuplet.actual) : ev.dur;
        return sum + dur;
      }, 0);
    }

    function cancelScheduledClicks() {
      if (_lookaheadId) { clearInterval(_lookaheadId); _lookaheadId = null; }
      _activeMetroNodes.forEach((o) => { try { o.stop(); } catch (_) {} });
      _activeMetroNodes.clear();
    }

    function scheduleClickAt(t, accent) {
      const ctx = ensureAudio(); if (!ctx) return;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = accent ? 1180 : 860;
      g.gain.setValueAtTime(accent ? 0.22 : 0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.05);
      _activeMetroNodes.add(o);
      o.onended = () => _activeMetroNodes.delete(o);
    }

    // Lookahead AudioContext metronome with pickup delay compensation
    function startMetronome(startBeat = 0) {
      cancelScheduledClicks();
      if (!state.metroOn) return;
      const ctx = ensureAudio(); if (!ctx) return;
      const curM = state.measures[state.cursor.m];
      if (curM?.pickup) {
        const remainingPickupBeats = Math.max(0, measureContentBeats(curM) - startBeat);
        const beatSec = 60 / Math.max(35, state.bpm * state.speed);
        _nextClickTime = ctx.currentTime + remainingPickupBeats * beatSec + 0.03;
        _clickBeat = 0;
      } else {
        _nextClickTime = ctx.currentTime + 0.03;
        _clickBeat = Math.max(0, startBeat);
      }

      const tick = () => {
        if (state.playState !== "playing") return;
        if (!state.metroOn) return;
        if (state.followMode === "strict" && state.strictPolicy === "pause-all") return;
        const lookahead = 0.15;
        while (_nextClickTime < ctx.currentTime + lookahead) {
          const mObj = state.measures[state.cursor.m] || { timeSig: "4/4" };
          const beats = mObj.pickup
            ? Math.max(1, Math.ceil(measureContentBeats(mObj)))
            : beatsFromTimeSig(mObj.timeSig);
          const beatSec = 60 / Math.max(35, state.bpm * state.speed);
          const accentBeats = beats === 6 ? [0, 3] : [0];
          const b = _clickBeat % beats;
          scheduleClickAt(_nextClickTime, accentBeats.includes(b));
          _nextClickTime += beatSec;
          _clickBeat = (b + 1) % beats;
        }
      };
      tick();
      _lookaheadId = setInterval(tick, 40);
    }

    // Dynamic beat dots derived from current measure's timeSig!
    function renderBeatDots(totalBeats = 4, activeBeat = -1) {
      el.beatDots.innerHTML = "";
      for (let i = 0; i < totalBeats; i++) {
        const d = document.createElement("span");
        d.className = "beat-dot" + (i === 0 ? " accent" : "") + (i === activeBeat ? " on" : "");
        el.beatDots.appendChild(d);
      }
    }

    // SVG renderer supporting dur, dots, beams, rests, stacked chords, ties, tuplets, timeSig changes, pickup, dynamics, articulations
    const _evPositions = new Map();
    function renderScore() {
      const dark = document.body.classList.contains("dark-mode");
      const lineCol = dark ? "#E8EEF2" : "#1C232A";
      const mutedCol = dark ? "#9BA8B4" : "#626C76";
      const bottomY = 132, tabTopY = 204, showTab = state.showTab;
      const h = showTab ? 344 : 210;
      const labels = stringLabels();
      const parts = [];
      _evPositions.clear();

      let x = 80;
      let prevTs = "";
      const bounds = getEffectiveBounds();
      const visible = state.measures.slice(bounds.start, bounds.end + 1);
      const startOffset = bounds.start;

      // Measure layout
      const measureLayout = visible.map((mObj, relM) => {
        const absM = startOffset + relM;
        const startX = x;
        const showTs = mObj.timeSig !== prevTs;
        prevTs = mObj.timeSig;
        if (showTs) x += 28;
        const evCoords = (mObj.events || []).map((ev, eIdx) => {
          const stepW = Math.max(46, Math.round(ev.dur * 64));
          const ex = x + 18;
          _evPositions.set(evKey(absM, eIdx), ex);
          x += stepW;
          return { ev, eIdx, x: ex };
        });
        x += 18;
        return { mObj, absM, startX, endX: x, showTs, evCoords };
      });
      const totalW = Math.max(820, x + 36);
      el.scoreSvg.setAttribute("viewBox", `0 0 ${totalW} ${h}`);
      el.scoreSvg.style.width = `${Math.round(state.zoom * 100)}%`;

      // Staff + Clef
      for (let i = 0; i < 5; i++) parts.push(`<line x1="20" y1="${76 + i * 14}" x2="${totalW - 20}" y2="${76 + i * 14}" stroke="${lineCol}" stroke-opacity="0.32" stroke-width="1.3" />`);
      parts.push(`<text x="22" y="130" font-size="62" font-family="Georgia, serif" fill="${lineCol}" opacity="0.9">𝄞</text>`);
      if (showTab) {
        ["T","A","B"].forEach((ch, i) => parts.push(`<text x="26" y="${tabTopY + 28 + i * 28}" font-size="13" font-weight="800" fill="${mutedCol}">${ch}</text>`));
        for (let i = 0; i < 6; i++) {
          const y = tabTopY + i * 22;
          parts.push(`<line x1="48" y1="${y}" x2="${totalW - 20}" y2="${y}" stroke="${mutedCol}" stroke-opacity="0.55" stroke-width="${i >= 3 ? 2 : 1.3}" />`);
          parts.push(`<text x="52" y="${y - 4}" font-size="9.5" font-weight="700" fill="${mutedCol}">${labels[i]}</text>`);
        }
      }

      // Draw each measure
      measureLayout.forEach(({ mObj, absM, startX, endX, showTs, evCoords }, mArrIdx) => {
        // Rehearsal mark & dynamic
        if (mObj.rehearsalMark) {
          parts.push(`<rect x="${startX}" y="20" width="22" height="20" rx="4" fill="none" stroke="${lineCol}" stroke-width="1.5" />`);
          parts.push(`<text x="${startX + 11}" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="${lineCol}">${mObj.rehearsalMark}</text>`);
        }
        if (mObj.pickup) {
          parts.push(`<text x="${startX + 28}" y="34" font-size="10" font-weight="600" fill="${mutedCol}">anacrusa</text>`);
        }
        if (mObj.dynamic) {
          parts.push(`<text x="${startX + 10}" y="172" font-size="13" font-style="italic" font-weight="700" fill="${mutedCol}">${mObj.dynamic}</text>`);
        }
        // Time signature change
        if (showTs) {
          const [num, den] = mObj.timeSig.split("/");
          parts.push(`<text x="${startX + 14}" y="99" text-anchor="middle" font-size="22" font-weight="800" fill="${lineCol}">${num}</text>`);
          parts.push(`<text x="${startX + 14}" y="124" text-anchor="middle" font-size="22" font-weight="800" fill="${lineCol}">${den}</text>`);
        }

        // Eighth-note beams (pairs of consecutive dur <= 0.5)
        for (let i = 0; i < evCoords.length - 1; i++) {
          const a = evCoords[i], b = evCoords[i + 1];
          if (!a.ev.rest && !b.ev.rest && a.ev.dur <= 0.5 && b.ev.dur <= 0.5 && a.ev.notes.length && b.ev.notes.length) {
            const ya = midiToStaffY(a.ev.notes[0].midi, bottomY) - 34;
            const yb = midiToStaffY(b.ev.notes[0].midi, bottomY) - 34;
            parts.push(`<line x1="${a.x + 8.5}" y1="${ya}" x2="${b.x + 8.5}" y2="${yb}" stroke="${lineCol}" stroke-width="4" stroke-linecap="butt" />`);
            if (a.ev.dur <= 0.25 && b.ev.dur <= 0.25) {
              parts.push(`<line x1="${a.x + 8.5}" y1="${ya + 7}" x2="${b.x + 8.5}" y2="${yb + 7}" stroke="${lineCol}" stroke-width="3.5" />`);
            }
          }
        }

        // Tuplet brackets (3)
        const tupGroup = evCoords.filter((c) => c.ev.tuplet?.actual === 3);
        if (tupGroup.length >= 2) {
          const x1 = tupGroup[0].x - 6, x2 = tupGroup[tupGroup.length - 1].x + 6, xm = (x1 + x2) / 2;
          parts.push(`<path d="M ${x1} 58 L ${x1} 50 L ${xm - 10} 50 M ${xm + 10} 50 L ${x2} 50 L ${x2} 58" stroke="${mutedCol}" stroke-width="1.3" fill="none" />`);
          parts.push(`<text x="${xm}" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="${mutedCol}">3</text>`);
        }

        // Events
        evCoords.forEach(({ ev, eIdx, x: ex }, cIdx) => {
          const key = evKey(absM, eIdx);
          parts.push(`<g class="em-ev" data-key="${key}">`);
          parts.push(`<rect class="em-glow-col" x="${ex - 20}" y="42" width="40" height="${h - 52}" rx="10" fill="transparent" />`);

          if (ev.rest) {
            const sym = ev.dur >= 4 ? "𝄼" : ev.dur >= 2 ? "𝄻" : ev.dur === 0.5 ? "𝄾" : "𝄽";
            parts.push(`<text class="em-head" x="${ex}" y="114" text-anchor="middle" font-size="34" fill="${mutedCol}">${sym}</text>`);
            if (ev.dur === 1.5 || ev.dur === 3) {
              parts.push(`<circle cx="${ex + 18}" cy="112" r="2.6" fill="${mutedCol}" />`);
            }
            parts.push(`<text x="${ex}" y="156" text-anchor="middle" font-size="9.5" fill="${mutedCol}">sil.</text>`);
          } else {
            const isHollow = ev.dur >= 2;
            const isDotted = ev.dur === 1.5 || ev.dur === 3 || ev.dur === 0.75;
            let topY = 999, botY = -999;
            ev.notes.forEach((n) => {
              const ny = midiToStaffY(n.midi, bottomY);
              topY = Math.min(topY, ny); botY = Math.max(botY, ny);
              // Ledger lines
              for (let ly = bottomY + 14; ly <= ny; ly += 14) parts.push(`<line x1="${ex - 14}" y1="${ly}" x2="${ex + 14}" y2="${ly}" stroke="${lineCol}" stroke-opacity="0.45" stroke-width="1.3" />`);
              for (let ly = 62; ly >= ny; ly -= 14) parts.push(`<line x1="${ex - 14}" y1="${ly}" x2="${ex + 14}" y2="${ly}" stroke="${lineCol}" stroke-opacity="0.45" stroke-width="1.3" />`);
              // Head
              parts.push(`<ellipse class="em-head" cx="${ex}" cy="${ny}" rx="9" ry="6.5" transform="rotate(-18 ${ex} ${ny})" fill="${isHollow ? (dark ? "#171E26" : "#FFFFFF") : lineCol}" stroke="${lineCol}" stroke-width="${isHollow ? 2.4 : 1.5}" />`);
              if (isDotted) parts.push(`<circle class="em-dot" cx="${ex + 14}" cy="${ny - 1}" r="2.6" fill="${lineCol}" />`);
              // Articulations / fingerings
              if (n.articulations?.length) {
                parts.push(`<text x="${ex}" y="${Math.max(46, ny - 14)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${mutedCol}">${n.articulations.join(" ")}</text>`);
              }
              // TAB aligned fret
              if (showTab) {
                const ty = tabTopY + (n.s - 1) * 22;
                parts.push(`<rect class="em-tab-bg" x="${ex - 12}" y="${ty - 10}" width="24" height="20" rx="5" fill="${lineCol}" />`);
                parts.push(`<text x="${ex}" y="${ty + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">${n.fret}</text>`);
              }
            });
            // Single shared stem for stacked chord / note
            if (ev.dur < 4) {
              const stemY2 = topY - 34;
              parts.push(`<line class="em-stem" x1="${ex + 8.5}" y1="${botY}" x2="${ex + 8.5}" y2="${stemY2}" stroke="${lineCol}" stroke-width="2" stroke-linecap="round" />`);
            }
            // Tie curve to next event
            if (ev.tie && ev.notes.length) {
              const nextCoord = evCoords[cIdx + 1] || measureLayout[mArrIdx + 1]?.evCoords?.[0];
              if (nextCoord) {
                const ty = midiToStaffY(ev.notes[0].midi, bottomY) + 12;
                const mx = (ex + nextCoord.x) / 2;
                parts.push(`<path d="M ${ex + 4} ${ty} Q ${mx} ${ty + 18} ${nextCoord.x - 4} ${ty}" stroke="${lineCol}" stroke-width="1.8" fill="none" />`);
              }
            }
          }
          parts.push(`</g>`);
        });

        // Measure end barline
        parts.push(`<line x1="${endX}" y1="76" x2="${endX}" y2="${bottomY}" stroke="${mutedCol}" stroke-opacity="0.6" stroke-width="${mArrIdx === measureLayout.length - 1 ? 2.6 : 1.4}" />`);
        if (showTab) parts.push(`<line x1="${endX}" y1="${tabTopY}" x2="${endX}" y2="${tabTopY + 110}" stroke="${mutedCol}" stroke-opacity="0.6" stroke-width="${mArrIdx === measureLayout.length - 1 ? 2.6 : 1.4}" />`);
      });

      el.scoreSvg.innerHTML = parts.join("");
      updatePlayheadVisual();
    }

    // Surgical playhead updater (ZERO SVG rebuild per beat!)
    function updatePlayheadVisual() {
      const dark = document.body.classList.contains("dark-mode");
      const baseCol = dark ? "#E8EEF2" : "#1C232A";
      const activeCol = dark ? "#E0915C" : "#B86B3A";
      const curKey = evKey(state.cursor.m, state.cursor.e);

      el.scoreSvg.querySelectorAll(".em-ev").forEach((g) => {
        const key = g.dataset.key;
        const st = state.eventStates[key];
        const isActive = key === curKey && state.playState !== "idle";
        let color = baseCol;
        if (st === "correct") color = "#2D7D4E";
        else if (st === "wrong") color = "#B83B35";
        else if (st === "skipped") color = "#88939E";
        else if (isActive) color = activeCol;

        const glow = st === "correct" ? "rgba(45,125,78,0.16)" : isActive ? "rgba(184,107,58,0.18)" : "transparent";
        g.querySelector(".em-glow-col")?.setAttribute("fill", glow);
        g.querySelectorAll(".em-stem").forEach((n) => n.setAttribute("stroke", color));
        g.querySelectorAll(".em-tab-bg").forEach((n) => n.setAttribute("fill", color));
        g.querySelectorAll(".em-dot").forEach((n) => n.setAttribute("fill", color));
        g.querySelectorAll(".em-head").forEach((n) => {
          n.setAttribute("stroke", color);
          const isHollow = n.getAttribute("stroke-width") === "2.4";
          if (!isHollow) n.setAttribute("fill", color);
        });
      });

      const curM = state.measures[state.cursor.m] || { timeSig: "4/4" };
      const curEv = curM.events?.[state.cursor.e];
      const beats = curM.pickup
        ? Math.max(1, Math.ceil(measureContentBeats(curM)))
        : beatsFromTimeSig(curM.timeSig);
      renderBeatDots(beats, Math.floor(curEv?.beat ?? 0) % beats);

      const lesson = state.lessons.find((l) => l.id === state.activeLessonId);
      el.aulaTitle.textContent = lesson?.title || "Clase en vivo";
      el.aulaSub.textContent = `${Math.round(state.bpm * state.speed)} BPM · Capo ${state.capo} · A4=${state.a4Hz} Hz · Compás ${state.cursor.m + 1}/${state.measures.length} (${curM.timeSig})`;
      el.timeCounter.textContent = `C${state.cursor.m + 1} · ${curM.timeSig}`;
      const micHint = state.followMode !== "timer" && !state.micActive ? " (sin mic)" : "";
      updateScopeUI();
      el.followStatus.textContent = `${state.playState === "paused" ? "En pausa" : state.followMode === "timer" ? "Timer" : state.followMode === "strict" ? "Estricto" : "Flexible"}${micHint} · ${state.hits} aciertos` + (state.misses ? ` · ${state.misses} fallos` : "");

      const tx = (_evPositions.get(curKey) || 80) * state.zoom;
      const vw = el.scoreScroll.clientWidth;
      if (tx > el.scoreScroll.scrollLeft + vw * 0.72 || tx < el.scoreScroll.scrollLeft + 40) {
        el.scoreScroll.scrollLeft = Math.max(0, tx - vw * 0.35);
      }
    }

    // Temporal cursor advancement by dur!
    function getEffectiveBounds() {
      const last = Math.max(0, state.measures.length - 1);
      if (state.playScope === "full") return { start: 0, end: last };
      const start = Math.max(0, Math.min(state.rangeStart, last));
      const end = Math.max(start, Math.min(state.rangeEnd, last));
      return { start, end };
    }
    function updateScopeUI() {
      const rb = document.getElementById("scopeRangeBtn");
      const fb = document.getElementById("scopeFullBtn");
      if (!rb || !fb) return;
      const last = Math.max(0, state.measures.length - 1);
      const isFull = state.playScope === "full";
      rb.classList.toggle("active", !isFull);
      fb.classList.toggle("active", isFull);
      rb.textContent = `Tramo C${state.rangeStart + 1}–C${state.rangeEnd + 1}`;
      fb.textContent = `Completa (C1–C${last + 1})`;
    }
        function advanceCursor() {
      let { m, e } = state.cursor;
      const curM = state.measures[m];
      if (curM && e + 1 < curM.events.length) { state.cursor = { m, e: e + 1 }; return true; }
      const { end } = getEffectiveBounds();
      if (m + 1 <= end) { state.cursor = { m: m + 1, e: 0 }; return true; }
      return false;
    }

    function clearTimers() { clearTimeout(state.playTimer); state.playTimer = null; cancelScheduledClicks(); }
    function stopTransport(reset = true) {
      clearTimers();
      cancelAnimationFrame(_refAudio.rafId);
      if (!_refAudio.el.paused) { _refAudio.el.pause(); }
      if (reset && _refAudio.url) {
        const startMk = _refAudio.markers.find((x) => x.m === getEffectiveBounds().start);
        _refAudio.el.currentTime = startMk ? startMk.t : 0;
        drawSyncWaveform();
      }
      state.playState = "idle"; state._strictPlayedKey = "";
      el.countInBanner.classList.remove("show"); el.playBtn.textContent = "▶";
      if (reset) { state.cursor = { m: getEffectiveBounds().start, e: 0 }; state.eventStates = {}; state.hits = 0; state.misses = 0; }
      updatePlayheadVisual();
    }

    function beginLoop() {
      clearTimers(); state.playState = "playing"; state._strictPlayedKey = "";
      el.countInBanner.classList.remove("show"); el.playBtn.textContent = "⏸";
      const initEv = state.measures[state.cursor.m]?.events?.[state.cursor.e];
      const fromBeat = state.cursor.e > 0 ? Math.ceil(initEv?.beat ?? 0) : 0;
      if (!(state.followMode === "strict" && state.strictPolicy === "pause-all")) {
        startMetronome(fromBeat);
      }

      const step = () => {
        if (state.playState !== "playing") return;
        const mObj = state.measures[state.cursor.m];
        const ev = mObj?.events?.[state.cursor.e];
        if (!ev) { stopTransport(true); return; }

        const effBpm = Math.max(35, state.bpm * state.speed);
        const beatMs = Math.round(60000 / effBpm);
        const durBeats = ev.tuplet ? ev.dur * (ev.tuplet.normal / ev.tuplet.actual) : ev.dur;
        const stepMs = Math.max(120, Math.round(beatMs * durBeats));
        const key = evKey(state.cursor.m, state.cursor.e);

        if (state.followMode === "strict" && !ev.rest) {
          if (state._strictPlayedKey !== key) {
            ev.notes.forEach((n) => playTone(n.midi, Math.min(1.8, stepMs / 650)));
            state._strictPlayedKey = key;
          }
          updatePlayheadVisual();
          if (state.strictPolicy === "resync-downbeat") {
            state.playTimer = setTimeout(() => {
              if (state._strictPlayedKey === key) {
                state._strictPlayedKey = "";
                const hasNext = advanceCursor();
                if (!hasNext && state.loopOn) {
                  state.cursor = { m: getEffectiveBounds().start, e: 0 };
                  state.eventStates = {};
                  startMetronome(0);
                }
              }
              step();
            }, stepMs);
          } else {
            state.playTimer = setTimeout(step, beatMs);
          }
          return;
        }

        // Timer / Flexible (click scheduled once per measure, never on rests/sub-beats!)
        if (!ev.rest) ev.notes.forEach((n) => playTone(n.midi, Math.min(1.8, stepMs / 650)));
        updatePlayheadVisual();

        const hasNext = advanceCursor();
        if (!hasNext) {
          if (state.loopOn) { state.cursor = { m: getEffectiveBounds().start, e: 0 }; state._strictPlayedKey = ""; state.eventStates = {}; startMetronome(0); }
          else { stopTransport(true); return; }
        }
        state.playTimer = setTimeout(step, stepMs);
      };
      step();
    }

    function togglePlayPause() {
      ensureAudio();
      if (state.playState === "countin") { stopTransport(false); return; }
      if (_refAudio.url && _refAudio.lessonId === state.activeLessonId) {
        if (state.playState === "playing") {
          _refAudio.el.pause(); cancelAnimationFrame(_refAudio.rafId);
          state.playState = "paused"; el.playBtn.textContent = "▶"; updatePlayheadVisual(); return;
        }
        _refAudio.el.playbackRate = state.speed || 1;
        _refAudio.el.preservesPitch = true;
        if (state.playState === "idle") {
          const startMk = _refAudio.markers.find((x) => x.m === getEffectiveBounds().start);
          _refAudio.el.currentTime = startMk ? startMk.t : 0;
        }
        state.playState = "playing"; el.playBtn.textContent = "⏸";
        _refAudio.el.play().then(() => startAudioSyncLoop()).catch(() => showToast("Pulsa de nuevo para reproducir audio"));
        updatePlayheadVisual(); return;
      }
      if (state.playState === "playing") { clearTimers(); state.playState = "paused"; el.playBtn.textContent = "▶"; updatePlayheadVisual(); return; }
      if (state.playState === "paused") { beginLoop(); return; }
      state.cursor = { m: getEffectiveBounds().start, e: 0 }; state.eventStates = {}; state.hits = 0; state.misses = 0;
      if (state.countInBeats > 0) {
        state.playState = "countin"; el.playBtn.textContent = "⏸";
        let c = 1; el.countInBanner.classList.add("show");
        const tickCount = () => {
          if (state.playState !== "countin") return;
          const bms = Math.round(60000 / Math.max(35, state.bpm * state.speed));
          el.countInBanner.textContent = `Count-in: ${c}`; playClick(c === 1);
          if (c >= state.countInBeats) state.playTimer = setTimeout(() => { if (state.playState === "countin") beginLoop(); }, bms);
          else { c++; state.playTimer = setTimeout(tickCount, bms); }
        };
        tickCount();
      } else beginLoop();
    }

    function markHit() {
      const ev = state.measures[state.cursor.m]?.events?.[state.cursor.e];
      if (!ev || ev.rest) return;
      const key = evKey(state.cursor.m, state.cursor.e);
      if (state.eventStates[key] === "correct") return;
      state.eventStates[key] = "correct"; state.hits++;
      ev.notes.forEach((n) => playTone(n.midi, 0.3));
      if (state.followMode === "strict") {
        state._strictPlayedKey = "";
        const hasNext = advanceCursor();
        if (!hasNext) {
          if (state.loopOn) {
            state.cursor = { m: getEffectiveBounds().start, e: 0 };
            state.eventStates = {};
            startMetronome(0);
          } else {
            showToast("¡Clase completada!");
          }
        }
      }
      updatePlayheadVisual();
    }

    // Hardened anti-false-positive detection pipeline (noise gate + ×4 downsample + peak-ratio ≥ 0.50 + ≥2-frame debounce)
    window.__EM_DETECT__ = (midi, conf = 0.85, ts = Date.now()) => {
      if (state.followMode === "timer" || state.playState !== "playing") return;
      const ev = state.measures[state.cursor.m]?.events?.[state.cursor.e];
      if (!ev || ev.rest || !ev.notes.length) return;
      if (conf < 0.8) return;
      if (state.stableMidi === midi) state.stableFrames++;
      else { state.stableMidi = midi; state.stableFrames = 1; state.stableSince = ts; return; }
      const cooldown = Math.max(110, Math.min(240, (60000 / Math.max(35, state.bpm * state.speed)) * 0.4));
      if (state.stableFrames < 2 || ts - state.stableSince < 100 || ts - state.lastAcceptedTs < cooldown) return;

      const match = ev.notes.some((n) => Math.abs(midi - (n.midi + state.capo)) <= state.tolerance);
      if (match) { state.lastAcceptedTs = ts; markHit(); }
      else if (state.followMode === "strict") {
        state.lastAcceptedTs = ts;
        state.eventStates[evKey(state.cursor.m, state.cursor.e)] = "wrong";
        state.misses++; updatePlayheadVisual();
      }
    };

    function detectDownsampled(buf, sr) {
      let sum = 0; for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
      const rms = Math.sqrt(sum / buf.length);
      if (rms < state.noiseFloor + 0.015) { state.noiseFloor = state.noiseFloor * 0.96 + rms * 0.04; return null; }
      const factor = 4, dsLen = Math.floor(buf.length / factor), ds = new Float32Array(dsLen);
      for (let i = 0; i < dsLen; i++) ds[i] = buf[i * factor];
      const dsr = sr / factor;
      const minLag = Math.max(2, Math.floor(dsr / 1100)), maxLag = Math.min(dsLen - 2, Math.floor(dsr / 75));
      let r0 = 0; for (let i = 0; i < dsLen; i++) r0 += ds[i] * ds[i];
      let bestLag = -1, bestCorr = 0;
      for (let lag = minLag; lag <= maxLag; lag++) {
        let corr = 0; for (let i = 0; i < dsLen - lag; i++) corr += ds[i] * ds[i + lag];
        if (corr > bestCorr) { bestCorr = corr; bestLag = lag; }
      }
      if (bestLag * 2 <= maxLag) {
        let corr2 = 0;
        for (let i = 0; i < dsLen - bestLag * 2; i++) corr2 += ds[i] * ds[i + bestLag * 2];
        if (corr2 > 0.85 * bestCorr) bestLag *= 2;
      }
      const peakRatio = bestCorr / (r0 + 1e-6);
      if (bestLag < 0 || peakRatio < 0.5) return null; // peak-amplitude threshold >= 50%
      const freq = dsr / bestLag;
      return { midi: Math.round(69 + 12 * Math.log2(freq / state.a4Hz)), conf: Math.min(1, peakRatio) };
    }

    async function toggleMic() {
      if (state.micActive) {
        cancelAnimationFrame(state.rafMic);
        if (state.micStream) state.micStream.getTracks().forEach((t) => t.stop());
        state.micActive = false; el.micBtn.classList.remove("mic-on"); el.dbLabel.textContent = "-60 dB · Gate";
        updatePlayheadVisual(); return;
      }
      try {
        const ctx = ensureAudio();
        const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
        const src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser();
        const notch = ctx.createBiquadFilter();
        notch.type = "notch"; notch.frequency.value = 60; notch.Q.value = 12;
        const prof = getListeningProfile();
        _pitchStabilizer.setDropout(prof.dropoutMs);
        _pitchStabilizer.reset();
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass"; hp.frequency.value = prof.highpassHz;
        an.fftSize = prof.fftSize || 4096;
        src.connect(hp); hp.connect(notch); notch.connect(an);
        state.micStream = stream; state.micActive = true; el.micBtn.classList.add("mic-on");
        const buf = new Float32Array(an.fftSize);
        const draw = () => {
          if (!state.micActive) return;
          an.getFloatTimeDomainData(buf);
          let sum = 0; for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
          const db = Math.max(-60, Math.round(20 * Math.log10(Math.sqrt(sum / buf.length) + 1e-6)));
          const profNow = getListeningProfile();
          _pitchStabilizer.setDropout(profNow.dropoutMs);
          let rawDet = detectDownsampled(buf, ctx.sampleRate);
          if (rawDet) {
            const rawFreq = midiToHz(rawDet.midi);
            const fundFreq = preferFundamental(buf, ctx.sampleRate, rawFreq, profNow.minFreq, 4, profNow.bias);
            const adjMidi = Math.round(69 + 12 * Math.log2(fundFreq / state.a4Hz));
            rawDet = { midi: adjMidi, conf: rawDet.conf };
          }
          const stab = _pitchStabilizer.push(rawDet
            ? { silent: false, midi: rawDet.midi, confidence: rawDet.conf, rms: Math.sqrt(sum / buf.length), timestamp: Date.now() }
            : { silent: true, rms: Math.sqrt(sum / buf.length), timestamp: Date.now() });
          const useDet = stab && !stab.silent ? { midi: stab.midi, conf: stab.confidence } : null;
          el.dbLabel.textContent = useDet ? `${db} dB · ${midiToName(useDet.midi)}` : `${db} dB · Gate`;
          if (useDet) window.__EM_DETECT__(useDet.midi, useDet.conf, Date.now());
          const wc = el.waveCanvas.getContext("2d"), W = el.waveCanvas.width, H = el.waveCanvas.height;
          wc.clearRect(0, 0, W, H); wc.strokeStyle = "#7EE0C7"; wc.lineWidth = 2; wc.beginPath();
          for (let i = 0; i < buf.length; i++) { const px = (i / buf.length) * W, py = (buf[i] * 0.45 + 0.5) * H; if (i === 0) wc.moveTo(px, py); else wc.lineTo(px, py); }
          wc.stroke(); state.rafMic = requestAnimationFrame(draw);
        };
        draw(); updatePlayheadVisual();
      } catch (_) {
        showToast("Micrófono bloqueado en vista previa; usa «Simular acierto ✓» o despliega en HTTPS.");
      }
    }

    // Live FULL 8-category Z12 catalog directly inside class (generates real measures[].events[]!)
    const STRING_SETS_GEN = { EAD: [6,5,4], ADG: [5,4,3], DGB: [4,3,2], GBE: [3,2,1] };
    const INTERVAL_GEN = [["2m",1],["2M",2],["3m",3],["3M",4],["4J",5],["4#/5d",6],["5J",7],["6m",8],["6M",9],["7m",10],["7M",11],["8J",12]];
    const PROG_GEN = [["Auténtica V–I",[7,0]],["Plagal IV–I",[5,0]],["ii–V–I (Jazz)",[2,7,0]],["I–vi–IV–V",[0,9,5,7]],["I–V–vi–IV",[0,7,9,5]],["12-bar Blues",[0,5,0,7,5,0]]];
    const RIFF_GEN = [
      ["Blues Shuffle", [[0,7,0.5],[0,9,0.5],[0,7,0.5],[0,9,0.5],[0,7,0.5],[0,10,0.5],[0,9,0.5],[0,7,0.5]]],
      ["Rock Power Chord", [[0,7,1],[0,7,0.5],[0,7,0.5],[3,10,1],[5,12,1]]],
      ["Metal Gallop (PM)", [[0,0.5],[0,0.25],[0,0.25],[0,0.5],[0,0.25],[0,0.25],[3,0.5],[5,0.5]]],
      ["Arpegio Balada", [[0,0.5],[7,0.5],[12,0.5],[15,0.5],[12,0.5],[7,0.5],[3,0.5],[7,0.5]]],
      ["Reggae Skank", [["rest",1],[0,4,7,1],["rest",1],[0,4,7,1]]]
    ];

    function posForMidi(midi, pos, tm) {
      for (let i = 5; i >= 0; i--) { const f = midi - tm[i]; if (f >= pos && f <= pos + 5) return { s: i + 1, fret: f, midi }; }
      for (let i = 5; i >= 0; i--) { const f = midi - tm[i]; if (f >= 0 && f <= 24) return { s: i + 1, fret: f, midi }; }
      return { s: 6, fret: Math.max(0, Math.min(24, midi - tm[5])), midi };
    }

    function loadGeneratedLesson(title, measures) {
      const newId = "gen-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
      state.lessons.push({ id: newId, title, bpm: state.bpm, measures });
      state.activeLessonId = newId; state.measures = measures;
      state.rangeStart = 0; state.rangeEnd = measures.length - 1;
      populateLessonSelectors(); stopTransport(true); renderScore();
      showToast(`Cargado en clase: ${title}`);
    }

    function renderQuickCatalogChips() {
      const box = el.quickCatalogChips;
      box.innerHTML = "";
      const makeBtn = (label, onClick) => {
        const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = label;
        b.addEventListener("click", onClick); box.appendChild(b);
      };
      const getRoot = () => Number(el.genRootSel.value);
      const getPos = () => Number(el.genPosSel.value);
      const getDir = () => el.genDirSel.value;
      const getSet = () => document.getElementById("genSetSel").value;
      const getInv = () => Number(document.getElementById("genInvSel").value);

      if (state.genCat === "scale") {
        Object.values(Z12_LIB.escalas || {}).forEach((grp) => {
          Object.entries(grp).forEach(([name, mask]) => {
            if (!Array.isArray(mask)) return;
            makeBtn(name, () => {
              const root = getRoot(), pos = getPos(), dir = getDir(), tm = tuningMidis();
              const base = 40 + ((root - 4 + 12) % 12) + (pos >= 5 ? 12 : 0);
              let seq = [...mask, 12].map((s) => base + s);
              if (dir === "down") seq.reverse(); else if (dir === "up-down") seq = [...seq, ...seq.slice(0, -1).reverse()];
              const measures = [];
              for (let i = 0; i < seq.length; i += 8) {
                const events = seq.slice(i, i + 8).map((m, bi) => ({ beat: bi * 0.5, dur: 0.5, notes: [posForMidi(m, pos, tm)] }));
                measures.push({ timeSig: "4/4", rehearsalMark: i === 0 ? "A" : null, events });
              }
              loadGeneratedLesson(`${name} (${NOTE_NAMES[root]}, pos. ${pos})`, measures);
            });
          });
        });
      } else if (state.genCat === "triad") {
        Object.entries(Z12_LIB.diccionario_acordes || {}).forEach(([name, ivs]) => {
          if (!Array.isArray(ivs)) return;
          makeBtn(`Tríada ${name}`, () => {
            const root = getRoot(), set = getSet(), inv = getInv(), tm = tuningMidis();
            let degs = ivs.slice(0, 3);
            for (let i = 0; i < inv % degs.length; i++) degs.push(degs.shift() + 12);
            const strings = STRING_SETS_GEN[set] || STRING_SETS_GEN.DGB;
            const base = 40 + ((root - 4 + 12) % 12) + 12;
            const chordNotes = degs.map((semi, idx) => {
              const s = strings[idx % strings.length];
              let fret = base + semi - tm[s - 1];
              while (fret < 0) fret += 12; while (fret > 15) fret -= 12;
              return { s, fret, midi: tm[s - 1] + fret };
            });
            const measures = [{
              timeSig: "4/4", rehearsalMark: "A",
              events: [
                { beat: 0, dur: 2, notes: chordNotes },
                ...chordNotes.map((n, bi) => ({ beat: 2 + bi * 0.5, dur: bi === chordNotes.length - 1 ? 1 : 0.5, notes: [n] }))
              ]
            }];
            loadGeneratedLesson(`Tríada ${NOTE_NAMES[root]}${name === "May" ? "" : name} (${set}, inv. ${inv})`, measures);
          });
        });
      } else if (state.genCat === "arpeggio") {
        Object.entries(Z12_LIB.diccionario_acordes || {}).forEach(([name, ivs]) => {
          if (!Array.isArray(ivs)) return;
          makeBtn(`Arp. ${name}`, () => {
            const root = getRoot(), pos = getPos(), dir = getDir(), tm = tuningMidis();
            const base = 40 + ((root - 4 + 12) % 12) + (pos >= 5 ? 12 : 0);
            let seq = [...ivs, 12].map((s) => base + s);
            if (dir === "down") seq.reverse(); else if (dir === "up-down") seq = [...seq, ...seq.slice(0, -1).reverse()];
            const measures = [];
            for (let i = 0; i < seq.length; i += 8) {
              const events = seq.slice(i, i + 8).map((m, bi) => ({ beat: bi * 0.5, dur: 0.5, notes: [posForMidi(m, pos, tm)] }));
              measures.push({ timeSig: "4/4", rehearsalMark: i === 0 ? "A" : null, events });
            }
            loadGeneratedLesson(`Arpegio ${NOTE_NAMES[root]}${name} (pos. ${pos})`, measures);
          });
        });
      } else if (state.genCat === "harmonic") {
        [["Naturales (5,7,12,19)", "natural"], ["Artificiales (+12)", "artificial"], ["Harp Harmonics", "harp"]].forEach(([lbl, kind]) => {
          makeBtn(lbl, () => {
            const tm = tuningMidis(), s = 3;
            const events = kind === "natural"
              ? [12, 7, 5, 19].map((node, bi) => ({ beat: bi, dur: 1, notes: [{ s, fret: node, midi: tm[s - 1] + (node === 5 ? 24 : node === 7 ? 19 : node), articulations: ["arm."] }] }))
              : [3, 5, 7, 5].map((bf, bi) => ({ beat: bi, dur: 1, notes: [{ s, fret: bf + 12, midi: tm[s - 1] + bf + 12, articulations: [kind] }] }));
            loadGeneratedLesson(`Armónicos ${lbl}`, [{ timeSig: "4/4", rehearsalMark: "A", events }]);
          });
        });
      } else if (state.genCat === "interval") {
        INTERVAL_GEN.forEach(([name, st]) => {
          makeBtn(name, () => {
            const root = getRoot(), pos = getPos(), dir = getDir(), tm = tuningMidis();
            const base = 40 + ((root - 4 + 12) % 12) + (pos >= 5 ? 12 : 0);
            const pair = dir === "down" ? [base + st, base] : [base, base + st];
            const events = [
              { beat: 0, dur: 1, notes: [posForMidi(pair[0], pos, tm)] },
              { beat: 1, dur: 1, notes: [posForMidi(pair[1], pos, tm)] },
              { beat: 2, dur: 2, notes: pair.map((m) => posForMidi(m, pos, tm)) }
            ];
            loadGeneratedLesson(`Intervalo ${name} (${NOTE_NAMES[root]})`, [{ timeSig: "4/4", events }]);
          });
        });
      } else if (state.genCat === "technique") {
        [["Cromático 1-2-3-4", "1-2-3-4"], ["Cromático 1-3-2-4", "1-3-2-4"], ["Spider 1-2-4-3", "1-2-4-3"], ["Legato H/P", "H-P"], ["Palm Mute 8vos", "PM"]].forEach(([lbl, pat]) => {
          makeBtn(lbl, () => {
            const pos = getPos(), tm = tuningMidis();
            let events = [];
            if (pat === "H-P") {
              events = [0,2,0,3,0,2,0,3].map((off, i) => ({ beat: i * 0.5, dur: 0.5, notes: [{ s: 1, fret: pos + off, midi: tm[0] + pos + off, articulations: [i % 2 === 1 ? "H" : "P"] }] }));
            } else if (pat === "PM") {
              events = [0,0,0,0,0,0,0,0].map((off, i) => ({ beat: i * 0.5, dur: 0.5, notes: [{ s: 6, fret: pos + off, midi: tm[5] + pos + off, articulations: ["PM"] }] }));
            } else {
              const pArr = pat.split("-");
              events = [...pArr, ...pArr].map((n, i) => ({ beat: i * 0.5, dur: 0.5, notes: [{ s: 6, fret: pos + Number(n) - 1, midi: tm[5] + pos + Number(n) - 1 }] }));
            }
            loadGeneratedLesson(`${lbl} (traste ${pos})`, [{ timeSig: "4/4", events }]);
          });
        });
      } else if (state.genCat === "progression") {
        PROG_GEN.forEach(([lbl, degs]) => {
          makeBtn(lbl, () => {
            const root = getRoot(), tm = tuningMidis(), base = 40 + ((root - 4 + 12) % 12) + 12;
            const measures = degs.map((deg, mi) => ({
              timeSig: "4/4", rehearsalMark: mi === 0 ? "A" : null,
              events: [{ beat: 0, dur: 4, notes: [0, 4, 7].map((iv) => posForMidi(base + deg + iv, 0, tm)) }]
            }));
            loadGeneratedLesson(`${lbl} (${NOTE_NAMES[root]})`, measures);
          });
        });
      } else if (state.genCat === "riff") {
        RIFF_GEN.forEach(([lbl, steps]) => {
          makeBtn(lbl, () => {
            const root = getRoot(), pos = getPos(), tm = tuningMidis(), base = 40 + ((root - 4 + 12) % 12);
            const events = [];
            let beat = 0;
            steps.forEach((st) => {
              if (st[0] === "rest") { events.push({ beat, dur: st[1], rest: true, notes: [] }); beat += st[1]; }
              else if (st.length === 2) { events.push({ beat, dur: st[1], notes: [posForMidi(base + st[0], pos, tm)] }); beat += st[1]; }
              else if (st.length === 3) { events.push({ beat, dur: st[2], notes: [posForMidi(base + st[0], pos, tm), posForMidi(base + st[1], pos, tm)] }); beat += st[2]; }
              else { events.push({ beat, dur: st[3], notes: [posForMidi(base + st[0], pos, tm), posForMidi(base + st[1], pos, tm), posForMidi(base + st[2], pos, tm)] }); beat += st[3]; }
            });
            loadGeneratedLesson(`Riff: ${lbl} (${NOTE_NAMES[root]})`, [{ timeSig: "4/4", rehearsalMark: "A", events }]);
          });
        });
      }
    }

    function populateCatalog() {
      NOTE_NAMES.forEach((n, i) => {
        const o = document.createElement("option"); o.value = String(i); o.textContent = n;
        if (i === 9) o.selected = true; el.genRootSel.appendChild(o);
      });
      document.getElementById("genCatTabs").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cat]"); if (!btn) return;
        document.querySelectorAll("#genCatTabs .chip").forEach((c) => c.classList.remove("selected"));
        btn.classList.add("selected");
        state.genCat = btn.dataset.cat;
        renderQuickCatalogChips();
      });
      renderQuickCatalogChips();
    }

    function populateLessonSelectors() {
      el.lessonSelect.innerHTML = "";
      state.lessons.forEach((l) => {
        const o = document.createElement("option"); o.value = l.id; o.textContent = l.title;
        if (l.id === state.activeLessonId) o.selected = true; el.lessonSelect.appendChild(o);
      });
      el.rangeStartSel.innerHTML = ""; el.rangeEndSel.innerHTML = "";
      state.measures.forEach((_, i) => {
        const a = document.createElement("option"); a.value = String(i); a.textContent = `C${i + 1}`; if (i === state.rangeStart) a.selected = true;
        const b = document.createElement("option"); b.value = String(i); b.textContent = `C${i + 1}`; if (i === state.rangeEnd) b.selected = true;
        el.rangeStartSel.appendChild(a); el.rangeEndSel.appendChild(b);
      });
    }

    // Helpers for saved classes & modal/view navigation
    const SAVED_KEY = "em_saved_lessons_v1";
    const BUILTIN_IDS = new Set(state.lessons.map((l) => l.id));

    function loadSavedLessons() {
      try {
        const raw = localStorage.getItem(SAVED_KEY);
        if (!raw) return;
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          arr.forEach((l) => {
            if (l && l.id && Array.isArray(l.measures) && !state.lessons.some((x) => x.id === l.id)) {
              state.lessons.push({ ...l, _saved: true });
            }
          });
        }
      } catch (_) {}
    }
    function persistSavedLessons() {
      try {
        const saved = state.lessons.filter((l) => l._saved);
        localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
      } catch (_) {}
    }

    function openModal(id) {
      const m = document.getElementById(id);
      if (m) { m.classList.add("open"); document.body.classList.add("modal-open"); }
    }
    function closeModal(id) {
      const m = document.getElementById(id);
      if (m) m.classList.remove("open");
      if (!document.querySelector(".modal-backdrop.open")) document.body.classList.remove("modal-open");
    }
    function closeAllModals() {
      document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
      document.body.classList.remove("modal-open");
    }

    function switchView(view) {
      const isLive = view === "live";
      document.getElementById("liveView").classList.toggle("active", isLive);
      document.getElementById("prepView").classList.toggle("active", !isLive);
      document.getElementById("tabLiveBtn").classList.toggle("active", isLive);
      document.getElementById("tabLiveBtn").setAttribute("aria-selected", String(isLive));
      document.getElementById("tabPrepBtn").classList.toggle("active", !isLive);
      document.getElementById("tabPrepBtn").setAttribute("aria-selected", String(!isLive));
      if (!isLive) renderPrepView();
    }

    function activateLesson(id) {
      const l = state.lessons.find((x) => x.id === id);
      if (!l) return;
      state.activeLessonId = l.id;
      state.measures = l.measures;
      state.bpm = l.bpm || 80;
      el.bpmInput.value = String(state.bpm);
      state.rangeStart = 0;
      state.rangeEnd = Math.max(0, l.measures.length - 1);
      populateLessonSelectors();
      stopTransport(true);
      renderScore();
      renderPrepView();
      restoreTrackForLesson(l.id);
    }

    function parseNoteTokenToMidi(tok) {
      const m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(tok.trim());
      if (!m) return null;
      const base = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 }[m[1].toUpperCase()];
      const acc = m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0;
      const oct = Number(m[3]);
      return (oct + 1) * 12 + base + acc;
    }

    function parseScoreJson(raw) {
      const obj = JSON.parse(raw);
      const ms = Array.isArray(obj) ? obj : (Array.isArray(obj.measures) ? obj.measures : null);
      if (!ms || !ms.length) return null;
      return {
        format: "JSON measures[]",
        title: obj.title || null,
        bpm: obj.bpm || null,
        measures: ms.map((m) => ({
          timeSig: m.timeSig || "4/4",
          pickup: Boolean(m.pickup),
          rehearsal: m.rehearsal || null,
          dynamics: m.dynamics || null,
          events: Array.isArray(m.events) ? m.events : []
        })).filter((m) => m.events.length > 0)
      };
    }

    function parseMusicXml(raw) {
      const doc = new DOMParser().parseFromString(raw, "application/xml");
      if (doc.querySelector("parsererror")) return null;
      const part = doc.querySelector("part");
      if (!part) return null;
      const title = doc.querySelector("work-title")?.textContent?.trim() || doc.querySelector("movement-title")?.textContent?.trim() || null;
      let divisions = 1;
      let currentTimeSig = "4/4";
      const measures = [];
      part.querySelectorAll("measure").forEach((mEl) => {
        const divEl = mEl.querySelector("attributes > divisions");
        if (divEl) divisions = Math.max(1, Number(divEl.textContent) || 1);
        const beatsEl = mEl.querySelector("attributes > time > beats");
        const btEl = mEl.querySelector("attributes > time > beat-type");
        if (beatsEl && btEl) currentTimeSig = `${beatsEl.textContent.trim()}/${btEl.textContent.trim()}`;
        const events = [];
        let cursorBeat = 0;
        mEl.querySelectorAll("note").forEach((nEl) => {
          const isChord = Boolean(nEl.querySelector("chord"));
          const isRest = Boolean(nEl.querySelector("rest"));
          const durRaw = Number(nEl.querySelector("duration")?.textContent || divisions);
          const dur = Math.max(0.25, durRaw / divisions);
          const tiedStart = Array.from(nEl.querySelectorAll("tied")).some((t) => t.getAttribute("type") === "start");
          if (isRest) {
            events.push({ beat: cursorBeat, dur, notes: [], rest: true });
            cursorBeat += dur;
            return;
          }
          const step = nEl.querySelector("pitch > step")?.textContent?.trim() || "C";
          const alter = Number(nEl.querySelector("pitch > alter")?.textContent || 0);
          const octave = Number(nEl.querySelector("pitch > octave")?.textContent || 4);
          const baseMap = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };
          const midi = (octave + 1) * 12 + (baseMap[step] ?? 0) + alter;
          const sIdx = Math.max(0, Math.min(5, 5 - Math.floor((midi - 40) / 5)));
          const fret = Math.max(0, midi - (TUNINGS[state.tuning]?.[sIdx] ?? 40));
          const noteObj = { s: sIdx, fret, midi, articulations: [] };
          if (isChord && events.length) {
            events[events.length - 1].notes.push(noteObj);
            if (tiedStart) events[events.length - 1].tie = true;
          } else {
            events.push({ beat: cursorBeat, dur, notes: [noteObj], rest: false, tie: tiedStart });
            cursorBeat += dur;
          }
        });
        if (events.length) measures.push({ timeSig: currentTimeSig, pickup: false, events });
      });
      return measures.length ? { format: "MusicXML", title, bpm: null, measures } : null;
    }

    function parseAsciiTab(raw, timeSig = "4/4") {
      const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter((l) => /^[eBGDAEebgdae][#b]?\s*\|/.test(l));
      if (lines.length < 4) return null;
      const tuning = TUNINGS[state.tuning] || TUNINGS.standard;
      const maxStrings = Math.min(6, lines.length);
      const bodies = lines.slice(0, maxStrings).map((l) => l.replace(/^[eBGDAEebgdae][#b]?\s*\|/, ""));
      // Split each string line into bar segments by |
      const barArrays = bodies.map((b) => b.split("|").map((seg) => seg.trimEnd()).filter((seg) => seg.length > 0));
      const numBars = Math.max(...barArrays.map((a) => a.length));
      const beatsPerBar = beatsFromTimeSig(timeSig);
      const measures = [];

      for (let bi = 0; bi < numBars; bi++) {
        const segs = barArrays.map((a) => a[bi] || "");
        const maxLen = Math.max(...segs.map((s) => s.length));
        const colNotes = [];
        for (let col = 0; col < maxLen; col++) {
          const notes = [];
          for (let si = 0; si < maxStrings; si++) {
            const ch = segs[si][col] || "-";
            if (/\d/.test(ch)) {
              const prev = segs[si][col - 1] || "-";
              if (/\d/.test(prev)) continue; // already consumed as 2-digit fret
              const next = segs[si][col + 1] || "-";
              const fret = /\d/.test(next) ? Number(ch + next) : Number(ch);
              const midi = (tuning[si] ?? 40) + fret;
              notes.push({ s: si, fret, midi, articulations: [] });
            }
          }
          if (notes.length) colNotes.push({ col, notes });
        }
        if (colNotes.length) {
          const step = Math.max(0.25, Math.min(1, beatsPerBar / colNotes.length));
          const events = colNotes.map((cn, idx) => ({
            beat: Number((idx * step).toFixed(2)),
            dur: Number(step.toFixed(2)),
            notes: cn.notes,
            rest: false
          }));
          measures.push({ timeSig, pickup: false, events });
        }
      }
      return measures.length ? { format: "Tablatura ASCII (6 cuerdas)", title: null, bpm: null, measures } : null;
    }

    function parseAdvancedText(raw, timeSig = "4/4") {
      const chunks = raw.split("|").map((c) => c.trim()).filter(Boolean);
      const measures = [];
      chunks.forEach((ch) => {
        const tokens = ch.split(/\s+/).filter(Boolean);
        const events = [];
        let beat = 0;
        tokens.forEach((tok) => {
          const [body, durStr] = tok.split(":");
          const dur = durStr ? Math.max(0.25, Number(durStr) || 1) : 1;
          const tie = tok.endsWith("~");
          const cleanBody = body.replace(/~$/, "");
          if (/^(r|sil)$/i.test(cleanBody)) {
            events.push({ beat, dur, notes: [], rest: true });
          } else {
            const inner = cleanBody.replace(/^\[|\]$/g, "");
            const parts = inner.split("+").filter(Boolean);
            const notes = [];
            parts.forEach((p) => {
              const midi = parseNoteTokenToMidi(p);
              if (midi !== null) {
                const sIdx = Math.max(0, Math.min(5, 5 - Math.floor((midi - 40) / 5)));
                const fret = Math.max(0, midi - (TUNINGS[state.tuning]?.[sIdx] ?? 40));
                notes.push({ s: sIdx, fret, midi, articulations: [] });
              }
            });
            if (notes.length) events.push({ beat, dur, notes, rest: false, tie });
          }
          beat += dur;
        });
        if (events.length) measures.push({ timeSig, pickup: false, events });
      });
      return measures.length ? { format: "Notación avanzada", title: null, bpm: null, measures } : null;
    }

    function autoImportScore(raw, timeSig = "4/4") {
      const trimmed = (raw || "").trim();
      if (!trimmed) return null;
      if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
        try { const res = parseScoreJson(trimmed); if (res) return res; } catch (_) {}
      }
      if (trimmed.includes("<score-partwise") || trimmed.includes("<measure")) {
        const res = parseMusicXml(trimmed);
        if (res) return res;
      }
      const tabRes = parseAsciiTab(trimmed, timeSig);
      if (tabRes) return tabRes;
      return parseAdvancedText(trimmed, timeSig);
    }

    function buildMeasuresFromText(text, timeSig = "4/4") {
      const res = autoImportScore(text, timeSig);
      return res ? res.measures : [];
    }

    function renderLessonListInto(containerId, list, allowDelete) {
      const box = document.getElementById(containerId);
      if (!box) return;
      box.innerHTML = "";
      if (!list.length) {
        const empty = document.createElement("div");
        empty.className = "lesson-meta";
        empty.textContent = "Aún no hay clases guardadas. Crea o clona una arriba.";
        box.appendChild(empty);
        return;
      }
      list.forEach((l) => {
        const row = document.createElement("div");
        row.className = "lesson-item" + (l.id === state.activeLessonId ? " active" : "");
        const info = document.createElement("div");
        const title = document.createElement("div");
        title.style.fontWeight = "600";
        title.style.fontSize = "13px";
        title.textContent = l.title;
        const meta = document.createElement("div");
        meta.className = "lesson-meta";
        meta.textContent = `${l._saved ? "Guardada" : "Preparada"} · ${l.measures.length} compás(es) · ${l.bpm || 80} BPM`;
        info.appendChild(title);
        info.appendChild(meta);

        const actions = document.createElement("div");
        actions.style.display = "flex";
        actions.style.gap = "5px";
        const openBtn = document.createElement("button");
        openBtn.type = "button";
        openBtn.className = l.id === state.activeLessonId ? "btn-primary" : "";
        openBtn.textContent = "Abrir en vivo";
        openBtn.addEventListener("click", () => {
          activateLesson(l.id);
          closeAllModals();
          switchView("live");
        });
        actions.appendChild(openBtn);
        if (allowDelete && l._saved) {
          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.textContent = "Eliminar";
          delBtn.addEventListener("click", () => {
            state.lessons = state.lessons.filter((x) => x.id !== l.id);
            persistSavedLessons();
            if (state.activeLessonId === l.id && state.lessons[0]) activateLesson(state.lessons[0].id);
            else { populateLessonSelectors(); renderPrepView(); }
            showToast("Clase guardada eliminada");
          });
          actions.appendChild(delBtn);
        }
        row.appendChild(info);
        row.appendChild(actions);
        box.appendChild(row);
      });
    }

    function renderPrepView() {
      const pStart = document.getElementById("prepRangeStartSel");
      const pEnd = document.getElementById("prepRangeEndSel");
      if (pStart && pEnd) {
        pStart.innerHTML = ""; pEnd.innerHTML = "";
        state.measures.forEach((_, i) => {
          const a = document.createElement("option"); a.value = String(i); a.textContent = `C${i + 1}`; if (i === state.rangeStart) a.selected = true;
          const b = document.createElement("option"); b.value = String(i); b.textContent = `C${i + 1}`; if (i === state.rangeEnd) b.selected = true;
          pStart.appendChild(a); pEnd.appendChild(b);
        });
      }
      const mp = document.getElementById("prepMeasurePreview");
      if (mp) {
        mp.innerHTML = "";
        state.measures.forEach((m, i) => {
          const pill = document.createElement("span");
          const inRange = i >= state.rangeStart && i <= state.rangeEnd;
          pill.className = "measure-pill" + (inRange ? " in-range" : "");
          pill.textContent = `C${i + 1} · ${m.timeSig || "4/4"}${m.pickup ? " (anacrusa)" : ""} · ${(m.events || []).length} ev`;
          mp.appendChild(pill);
        });
      }
      renderLessonListInto("savedLessonsList", state.lessons.filter((l) => l._saved), true);
      renderLessonListInto("preparedLessonsList", state.lessons.filter((l) => !l._saved), false);
      renderLessonListInto("modalLessonsList", state.lessons, true);
    }

    // Event listeners
    document.getElementById("tabLiveBtn").addEventListener("click", () => switchView("live"));
    document.getElementById("tabPrepBtn").addEventListener("click", () => switchView("prep"));
    document.getElementById("goLiveFromPrepBtn").addEventListener("click", () => switchView("live"));
    document.getElementById("openPrepFromModalBtn").addEventListener("click", () => { closeAllModals(); switchView("prep"); });

    el.toggleCatalogBtn.addEventListener("click", () => openModal("catalogModal"));
    document.getElementById("selectClassBtn").addEventListener("click", () => { renderPrepView(); openModal("classesModal"); });
    document.getElementById("openOpsBtn").addEventListener("click", () => openModal("opsModal"));

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => { if (e.target === bd) closeModal(bd.id); });
    });
    document.getElementById("quickCatalogChips").addEventListener("click", (e) => {
      if (e.target.closest(".chip")) {
        setTimeout(() => { closeModal("catalogModal"); switchView("live"); }, 60);
      }
    });

    document.getElementById("prepRangeStartSel").addEventListener("change", (e) => {
      state.rangeStart = Number(e.target.value);
      if (state.rangeEnd < state.rangeStart) state.rangeEnd = state.rangeStart;
      state.playScope = "range";
      populateLessonSelectors(); stopTransport(true); updateScopeUI(); renderScore(); renderPrepView();
    });
    document.getElementById("prepRangeEndSel").addEventListener("change", (e) => {
      state.rangeEnd = Math.max(state.rangeStart, Number(e.target.value));
      state.playScope = "range";
      populateLessonSelectors(); stopTransport(true); updateScopeUI(); renderScore(); renderPrepView();
    });

    document.getElementById("cloneLessonBtn").addEventListener("click", () => {
      const cur = state.lessons.find((l) => l.id === state.activeLessonId);
      if (!cur) return;
      document.getElementById("newLessonTitle").value = `${cur.title} (copia)`;
      document.getElementById("newLessonBpm").value = String(state.bpm);
      document.getElementById("newLessonInput").value = "";
      showToast("Lista para guardar como copia");
    });

    function importTextAsStatus(raw, fileName = "") {
      const tsEl = document.getElementById("newLessonTimeSig");
      const statusEl = document.getElementById("fileImportStatus");
      const parsed = autoImportScore(raw, tsEl.value || "4/4");
      if (!parsed || !parsed.measures.length) {
        if (statusEl) statusEl.textContent = "No se pudo detectar el formato (JSON, MusicXML, TAB ASCII o notación con duraciones).";
        return null;
      }
      const totalEv = parsed.measures.reduce((acc, m) => acc + (m.events || []).length, 0);
      if (statusEl) statusEl.textContent = `Detectado: ${parsed.format}${fileName ? " · " + fileName : ""} · ${parsed.measures.length} compás(es) · ${totalEv} eventos.`;
      if (parsed.title && !document.getElementById("newLessonTitle").value.trim()) {
        document.getElementById("newLessonTitle").value = parsed.title;
      }
      if (parsed.bpm) document.getElementById("newLessonBpm").value = String(parsed.bpm);
      return parsed;
    }

    function handleUploadedFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || "");
        document.getElementById("newLessonInput").value = text;
        if (!document.getElementById("newLessonTitle").value.trim()) {
          document.getElementById("newLessonTitle").value = file.name.replace(/\.(json|xml|musicxml|tab|txt)$/i, "");
        }
        importTextAsStatus(text, file.name);
      };
      reader.readAsText(file);
    }

    document.getElementById("scoreFileInput").addEventListener("change", (e) => handleUploadedFile(e.target.files?.[0]));
    const dz = document.getElementById("scoreDropzone");
    dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("dragover"); });
    dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
    dz.addEventListener("drop", (e) => {
      e.preventDefault(); dz.classList.remove("dragover");
      handleUploadedFile(e.dataTransfer?.files?.[0]);
    });

    document.getElementById("loadSampleTabBtn").addEventListener("click", () => {
      const sample = [
        "e|---0---0---1---0---|---0---0---3---1---|",
        "B|---1---1---3---1---|---1---0---0---1---|",
        "G|---2---2---2---2---|---0---0---0---2---|",
        "D|---2---2---0---2---|---2---0---0---3---|",
        "A|---0---0-------0---|---3---2---2---3---|",
        "E|-------------------|-------3---3---1---|"
      ].join("\n");
      document.getElementById("newLessonTitle").value = "Progresión Am–Dm–C–G–F (TAB)";
      document.getElementById("newLessonInput").value = sample;
      importTextAsStatus(sample, "ejemplo.tab");
    });

    document.getElementById("scopeRangeBtn").addEventListener("click", () => {
      state.playScope = "range";
      const { start, end } = getEffectiveBounds();
      if (state.cursor.m < start || state.cursor.m > end) state.cursor = { m: start, e: 0 };
      updateScopeUI(); renderScore();
      showToast(`Modo tramo: C${start + 1}–C${end + 1}`);
    });
    document.getElementById("scopeFullBtn").addEventListener("click", () => {
      state.playScope = "full";
      updateScopeUI(); renderScore();
      showToast(`Partitura completa: C1–C${state.measures.length}`);
    });

    document.getElementById("saveLessonBtn").addEventListener("click", () => {
      const titleEl = document.getElementById("newLessonTitle");
      const bpmEl = document.getElementById("newLessonBpm");
      const tsEl = document.getElementById("newLessonTimeSig");
      const inputEl = document.getElementById("newLessonInput");
      const title = (titleEl.value || "").trim() || `Clase guardada ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
      const bpm = Math.max(40, Math.min(200, Number(bpmEl.value) || state.bpm || 80));
      const raw = (inputEl.value || "").trim();
      let measures;
      if (raw) {
        const parsed = importTextAsStatus(raw);
        if (!parsed || !parsed.measures.length) {
          showToast("No se pudo importar el contenido");
          return;
        }
        measures = parsed.measures;
      } else {
        measures = JSON.parse(JSON.stringify(state.measures));
      }
      const newLesson = { id: `saved-${Date.now()}-${Math.floor(Math.random()*999)}`, title, bpm, measures, _saved: true };
      state.lessons.unshift(newLesson);
      persistSavedLessons();
      titleEl.value = ""; inputEl.value = "";
      activateLesson(newLesson.id);
      showToast(`Importada y guardada: ${title}`);
    });

    el.darkModeBtn.addEventListener("click", () => { document.body.classList.toggle("dark-mode"); renderScore(); });
    el.printBtn.addEventListener("click", () => window.print());
    el.lessonSelect.addEventListener("change", () => activateLesson(el.lessonSelect.value));
    el.rangeStartSel.addEventListener("change", () => { state.rangeStart = Number(el.rangeStartSel.value); if (state.rangeEnd < state.rangeStart) state.rangeEnd = state.rangeStart; state.playScope = "range"; stopTransport(true); updateScopeUI(); renderScore(); renderPrepView(); });
    el.rangeEndSel.addEventListener("change", () => { state.rangeEnd = Math.max(state.rangeStart, Number(el.rangeEndSel.value)); state.playScope = "range"; stopTransport(true); updateScopeUI(); renderScore(); renderPrepView(); });
    el.metroToggleBtn.addEventListener("click", () => {
      state.metroOn = !state.metroOn;
      el.metroToggleBtn.classList.toggle("on", state.metroOn);
      if (state.playState === "playing") {
        if (state.metroOn) {
          const curEv = state.measures[state.cursor.m]?.events?.[state.cursor.e];
          startMetronome(Math.floor(curEv?.beat ?? 0));
        } else cancelScheduledClicks();
      }
    });
    el.bpmInput.addEventListener("change", () => { state.bpm = Math.max(40, Math.min(200, Number(el.bpmInput.value) || 80)); el.bpmInput.value = String(state.bpm); updatePlayheadVisual(); });
    el.speedSelect.addEventListener("change", () => { state.speed = Number(el.speedSelect.value); updatePlayheadVisual(); });
    el.countInSelect.addEventListener("change", () => { state.countInBeats = Number(el.countInSelect.value); });
    el.loopToggleBtn.addEventListener("click", () => { state.loopOn = !state.loopOn; el.loopToggleBtn.classList.toggle("on", state.loopOn); });
    el.strictPolicySelect.addEventListener("change", () => {
      state.strictPolicy = el.strictPolicySelect.value;
      if (state.playState === "playing" && state.followMode === "strict") {
        if (state.strictPolicy === "pause-all") cancelScheduledClicks();
        else if (!_lookaheadId && state.metroOn) { const curEv = state.measures[state.cursor.m]?.events?.[state.cursor.e]; startMetronome(Math.floor(curEv?.beat ?? 0)); }
      }
    });
    el.toleranceSelect.addEventListener("change", () => { state.tolerance = Number(el.toleranceSelect.value); });
    el.followModeSelect.addEventListener("change", () => { state.followMode = el.followModeSelect.value; updatePlayheadVisual(); });
    el.tuningSelect.addEventListener("change", () => { state.tuning = el.tuningSelect.value; renderScore(); });
    el.capoSelect.addEventListener("change", () => { state.capo = Number(el.capoSelect.value); updatePlayheadVisual(); });
    el.a4Select.addEventListener("change", () => { state.a4Hz = Number(el.a4Select.value); updatePlayheadVisual(); });
    el.refToneBtn.addEventListener("click", () => { const prev = state.capo; state.capo = 0; playTone(69, 1.0); state.capo = prev; showToast(`Referencia A4 = ${state.a4Hz} Hz`); });
    el.zoomSelect.addEventListener("change", () => { state.zoom = Number(el.zoomSelect.value); renderScore(); });
    el.tabToggleChk.addEventListener("change", () => { state.showTab = el.tabToggleChk.checked; renderScore(); });
    el.playBtn.addEventListener("click", togglePlayPause);
    el.stopBtn.addEventListener("click", () => stopTransport(true));
    el.rewindBtn.addEventListener("click", () => stopTransport(true));
    el.micBtn.addEventListener("click", toggleMic);
    el.simHitBtn.addEventListener("click", markHit);
    el.skipNoteBtn.addEventListener("click", () => { state.eventStates[evKey(state.cursor.m, state.cursor.e)] = "skipped"; state._strictPlayedKey = ""; advanceCursor(); updatePlayheadVisual(); });

    // Whiteboard
    let drawing = false;
    el.boardBtn.addEventListener("click", () => { el.boardOverlay.classList.add("open"); el.boardCanvas.width = window.innerWidth; el.boardCanvas.height = window.innerHeight - 52; });
    el.boardCloseBtn.addEventListener("click", () => el.boardOverlay.classList.remove("open"));
    el.boardClearBtn.addEventListener("click", () => el.boardCanvas.getContext("2d").clearRect(0, 0, el.boardCanvas.width, el.boardCanvas.height));
    el.boardCanvas.addEventListener("pointerdown", (e) => { drawing = true; const c = el.boardCanvas.getContext("2d"); c.strokeStyle = document.body.classList.contains("dark-mode") ? "#F2F5F7" : "#1C232A"; c.lineWidth = 3; c.lineCap = "round"; c.beginPath(); c.moveTo(e.offsetX, e.offsetY); });
    el.boardCanvas.addEventListener("pointermove", (e) => { if (!drawing) return; const c = el.boardCanvas.getContext("2d"); c.lineTo(e.offsetX, e.offsetY); c.stroke(); });
    window.addEventListener("pointerup", () => { drawing = false; });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (document.querySelector(".modal-backdrop.open")) { closeAllModals(); return; }
        stopTransport(true);
        return;
      }
      if (["INPUT","SELECT","TEXTAREA"].includes(e.target.tagName)) return;
      if (e.key === " ") { e.preventDefault(); togglePlayPause(); }
      else if (e.key.toLowerCase() === "m") el.metroToggleBtn.click();
      else if (e.key.toLowerCase() === "l") el.loopToggleBtn.click();
    });

    function setInstrumentMode(mode, preview = true) {
      const isPiano = mode === "piano-warm";
      state.audioEngine = mode;
      const gBtn = document.getElementById("instGuitarBtn");
      const pBtn = document.getElementById("instPianoBtn");
      if (gBtn) gBtn.classList.toggle("active", !isPiano);
      if (pBtn) pBtn.classList.toggle("active", isPiano);
      const sel = document.getElementById("audioEngineSelect");
      if (sel && sel.value !== mode) sel.value = mode;
      const statusEl = document.getElementById("sfStatusText");
      if (statusEl) {
        if (mode === "soundfont") {
          statusEl.textContent = window.EM_SOUNDFONT_ADAPTER
            ? "Audio activo: SoundFont local (.sf2)."
            : "Modo SoundFont seleccionado (sin adapter cargado; fallback activo a Karplus-Strong).";
        } else {
          statusEl.textContent = isPiano
            ? "Audio activo: Piano cálido (armónicos + envolvente + sala)."
            : "Audio activo: Guitarra acústica Karplus-Strong + resonancia de caja.";
        }
      }
      if (preview) playTone(isPiano ? 60 : 57, 0.65);
    }
    const _igBtn = document.getElementById("instGuitarBtn");
    const _ipBtn = document.getElementById("instPianoBtn");
    if (_igBtn) _igBtn.addEventListener("click", () => { setInstrumentMode("guitar-ks", true); showToast("Sonido: Guitarra acústica"); });
    if (_ipBtn) _ipBtn.addEventListener("click", () => { setInstrumentMode("piano-warm", true); showToast("Sonido: Piano cálido"); });

    const _aeSel = document.getElementById("audioEngineSelect");
    if (_aeSel) _aeSel.addEventListener("change", () => {
      setInstrumentMode(_aeSel.value, true);
      if (_aeSel.value === "soundfont" && !window.EM_SOUNDFONT_ADAPTER) checkLocalSoundFonts(false);
    });
    const _sfBtn = document.getElementById("checkSfBtn");
    if (_sfBtn) _sfBtn.addEventListener("click", () => checkLocalSoundFonts(true));

    loadSavedLessons();
    populateCatalog();
    populateLessonSelectors();
    updateScopeUI();
    renderPrepView();
    renderScore();
    checkLocalSoundFonts(false);
    restoreTrackForLesson(state.activeLessonId);

    // ── Live speed & waveform editor listeners ──
    const _liveSpd = document.getElementById("liveSpeedSel");
    const _syncSpd = document.getElementById("syncSpeedSel");
    if (_liveSpd) _liveSpd.addEventListener("change", () => setGlobalSpeed(_liveSpd.value));
    if (_syncSpd) _syncSpd.addEventListener("change", () => setGlobalSpeed(_syncSpd.value));
    el.speedSelect.addEventListener("change", () => setGlobalSpeed(el.speedSelect.value));

    const _refInput = document.getElementById("refAudioInput");
    if (_refInput) _refInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0]; if (!file) return;
      await loadAudioBlobIntoEditor(file, file.name);
      showToast(`Pista cargada: ${file.name}`);
      e.target.value = "";
    });

    const _recBtn = document.getElementById("recAudioBtn");
    if (_recBtn) _recBtn.addEventListener("click", async () => {
      if (_refAudio.mediaRecorder && _refAudio.mediaRecorder.state === "recording") {
        _refAudio.mediaRecorder.stop();
        _recBtn.classList.remove("rec-on"); _recBtn.textContent = "⏺ Grabar pista";
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        _refAudio.recStream = stream; _refAudio.recChunks = [];
        const mr = new MediaRecorder(stream);
        _refAudio.mediaRecorder = mr;
        mr.ondataavailable = (ev) => { if (ev.data && ev.data.size) _refAudio.recChunks.push(ev.data); };
        mr.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(_refAudio.recChunks, { type: mr.mimeType || "audio/webm" });
          const stamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          await loadAudioBlobIntoEditor(blob, `Grabación ${stamp}`);
          showToast("Pista grabada y lista en la onda");
        };
        mr.start();
        _recBtn.classList.add("rec-on"); _recBtn.textContent = "⏹ Detener grabación";
        showToast("Grabando audio…");
      } catch (_) {
        showToast("No se pudo acceder al micrófono para grabar.");
      }
    });

    const _clrAudio = document.getElementById("clearAudioBtn");
    if (_clrAudio) _clrAudio.addEventListener("click", async () => {
      if (!_refAudio.el.paused) _refAudio.el.pause();
      cancelAnimationFrame(_refAudio.rafId);
      if (_refAudio.url) URL.revokeObjectURL(_refAudio.url);
      _refAudio.url = null; _refAudio.blob = null; _refAudio.buffer = null;
      _refAudio.duration = 0; _refAudio.markers = [];
      _refAudio.el.removeAttribute("src");
      await idbDeleteTrack(state.activeLessonId);
      drawSyncWaveform(); updateAudioBadge();
      showToast("Pista de audio eliminada");
    });

    const _syncPlay = document.getElementById("syncPlayBtn");
    if (_syncPlay) _syncPlay.addEventListener("click", () => {
      if (!_refAudio.url) { showToast("Sube o graba una pista primero"); return; }
      if (_refAudio.el.paused) {
        _refAudio.el.playbackRate = state.speed || 1;
        _refAudio.el.preservesPitch = true;
        _refAudio.el.play().then(() => { _syncPlay.textContent = "⏸ Pausar pista"; startAudioSyncLoop(); });
      } else {
        _refAudio.el.pause(); _syncPlay.textContent = "▶ Escuchar pista"; drawSyncWaveform();
      }
    });
    _refAudio.el.addEventListener("pause", () => { if (_syncPlay) _syncPlay.textContent = "▶ Escuchar pista"; });
    _refAudio.el.addEventListener("ended", () => { if (_syncPlay) _syncPlay.textContent = "▶ Escuchar pista"; });

    const _tapBtn = document.getElementById("syncTapBtn");
    if (_tapBtn) _tapBtn.addEventListener("click", () => {
      if (!_refAudio.url) { showToast("Sube o graba una pista primero"); return; }
      const m = Math.min(_refAudio.tapNextMeasure, state.measures.length - 1);
      const t = Number((_refAudio.el.currentTime || 0).toFixed(2));
      const idx = _refAudio.markers.findIndex((x) => x.m === m);
      if (idx >= 0) _refAudio.markers[idx].t = t;
      else _refAudio.markers.push({ m, t });
      _refAudio.tapNextMeasure = (m + 1) % state.measures.length;
      saveCurrentTrackMeta();
      drawSyncWaveform(); updateAudioBadge();
      showToast(`Marca C${m + 1} fijada en ${t.toFixed(2)} s`);
    });

    const _autoBtn = document.getElementById("autoOnsetsBtn");
    if (_autoBtn) _autoBtn.addEventListener("click", detectOnsetsDraft);

    const _rstMk = document.getElementById("resetMarkersBtn");
    if (_rstMk) _rstMk.addEventListener("click", () => {
      if (!_refAudio.duration) return;
      _refAudio.markers = state.measures.map((_, m) => ({ m, t: Number(((m / Math.max(1, state.measures.length)) * _refAudio.duration).toFixed(2)) }));
      _refAudio.tapNextMeasure = 0;
      saveCurrentTrackMeta(); drawSyncWaveform(); updateAudioBadge();
      showToast("Marcas reiniciadas de forma uniforme");
    });

    // Pointer drag markers on waveform canvas
    const _swCanvas = document.getElementById("syncWaveCanvas");
    if (_swCanvas) {
      const timeAtEvent = (ev) => {
        const rect = _swCanvas.getBoundingClientRect();
        const x = Math.max(0, Math.min(rect.width, ev.clientX - rect.left));
        return (x / Math.max(1, rect.width)) * Math.max(0.01, _refAudio.duration || 1);
      };
      _swCanvas.addEventListener("pointerdown", (ev) => {
        if (!_refAudio.buffer) return;
        const tClick = timeAtEvent(ev);
        const tol = Math.max(0.12, (_refAudio.duration || 1) * 0.03);
        let found = -1, bestD = tol;
        _refAudio.markers.forEach((mk, idx) => {
          const d = Math.abs(mk.t - tClick);
          if (d < bestD) { bestD = d; found = idx; }
        });
        if (found >= 0) {
          _refAudio.draggingIdx = found;
          _swCanvas.setPointerCapture(ev.pointerId);
        } else {
          _refAudio.el.currentTime = tClick;
          syncCursorToAudioTime(tClick);
          drawSyncWaveform(); renderSyncMarkersSummary();
        }
      });
      _swCanvas.addEventListener("pointermove", (ev) => {
        if (_refAudio.draggingIdx < 0 || !_refAudio.buffer) return;
        const tNew = Number(Math.max(0, Math.min(_refAudio.duration, timeAtEvent(ev))).toFixed(2));
        _refAudio.markers[_refAudio.draggingIdx].t = tNew;
        drawSyncWaveform(); renderSyncMarkersSummary();
      });
      const stopDrag = () => {
        if (_refAudio.draggingIdx >= 0) {
          _refAudio.draggingIdx = -1;
          saveCurrentTrackMeta();
          showToast("Marca ajustada");
        }
      };
      _swCanvas.addEventListener("pointerup", stopDrag);
      _swCanvas.addEventListener("pointercancel", stopDrag);
    }
