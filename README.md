# Espacio Musical — Alpha v1 (Superrepo PWA)

Primera versión pública **alpha v1** de la PWA modular gratuita para enseñanza musical (**guitarra y piano**), con clase en vivo en pentagrama clásico de 5 líneas, tablatura opcional (`Mostrar TAB`), catálogo navegable **Z₁₂** (8 categorías generables en vivo), metrónomo de alta precisión por `AudioContext` (lookahead), seguimiento de audio **YIN en AudioWorklet** con filtrado anti-falsos-positivos y compatibilidad prioritaria **Apple / iOS Safari**.

> **Estado:** `alpha v1` (primera versión publicada).  
> **Audio en esta versión:** síntesis ligera Web Audio integrada para cero dependencias binarias en el arranque. Para sonido realista de guitarra y piano en producción, coloca un SoundFont `.sf2`/`.sf3` gratuito (ej. *FreePats CC0 Spanish Classical Guitar* ~9.5 MB, *Upright Piano KW* ~5.8 MB, o *MuseScore General MIT* ~38 MB) en `apps/web-pwa/public/soundfonts/` y conéctalo con *SpessaSynth* o *alphaTab* dentro de `packages/audio-engine/synth.js`.

## Qué incluye Alpha v1
- **Clase en vivo (`apps/web-pwa/live-suite.html`):**
  - Pentagrama clásico en clave de sol a ancho completo (sin fractal) con líneas adicionales, alteraciones, figuras vacías/rellenas, puntillos, barras de corchea/semicorchea, silencios (`𝄼/𝄻/𝄾/𝄽`), acordes apilados, ligaduras, tresillos, cambios de compás (`4/4 → 3/4`), anacrusa (*pickup*), marcas de ensayo (`[A]/[B]`), dinámicas (`mp/mf/f`) y toggle **Mostrar TAB**.
  - Cabecera directa con **Seleccionar clase** (cambio rápido entre clases preparadas) y **Recursos didácticos** (8 categorías Z₁₂: Escalas, Tríadas, Arpegios, Armónicos, Intervalos, Técnicas, Progresiones y Riffs).
  - **Metrónomo lookahead (`AudioContext`):** 40 ms de intervalo / 150 ms de lookahead, nodos en `Set`, adaptación en vivo de BPM/velocidad, compensación de fase en anacrusa (`measureContentBeats`), puntos de pulso acordes al contenido real en *pickup* y resincronización al cambiar política estricta o reiniciar el bucle.
  - **Modos de seguimiento:** `timer`, `flexible` y `strict` (`click-keeps`, `pause-all`, `resync-downbeat`), con **loop completo en modo strict** (sin doble avance en `resync-downbeat`, reseteo limpio en `markHit()` y protección contra re-hits duplicados).
  - **Pipeline de micrófono endurecido:** filtro notch 60 Hz, compuerta de ruido adaptativa, submuestreo ×4, *peak-ratio* ≥ 0.50, verificación de octava, confianza ≥ 0.80, debounce ≥ 2 cuadros / 100 ms y cooldown dinámico según BPM.
- **Arquitectura modular del Superrepo:**

```text
espacio-musical/
├── apps/web-pwa/                    # Frontend PWA + Cloudflare Pages (_headers, _redirects)
│   ├── live-suite.html              # Suite de clase en vivo (alpha v1, verificada)
│   ├── index.html                   # Entrada modular PWA
│   ├── public/biblioteca_z12.json   # Datos Z₁₂ v4.5
│   ├── public/pitchProcessor.js     # AudioWorklet YIN
│   ├── public/icons/                # Iconos Apple/PWA y icons.svg
│   ├── src/styles/theme.css         # Orientación adaptativa y tema editorial
│   ├── src/ui/score-renderer.js     # Grabado SVG con escape XML y TAB
│   ├── src/data/pieces.js           # Obras base de guitarra y piano
│   ├── src/main.js                  # Orquestación ES Modules
│   ├── manifest.webmanifest         # start_url/scope absolutos
│   ├── service-worker.js            # Precache, cache-first, fallback offline
│   └── offline.html                 # Pantalla offline
├── packages/z12-core/               # Motor armónico desacoplado (Modulo12)
│   ├── data/biblioteca_z12.json     # Escalas, acordes, armónicos y colorimetría HSL v4.5
│   ├── theory.js                    # Máscaras Z₁₂, Hamming pathfinding, tensión
│   ├── generator.js                 # Generadores paramétricos (escala, tríada, arpegio, etc.)
│   ├── detect.js                    # Detección y transformaciones (transponer, invertir, espejo)
│   ├── score-model.js               # Modelo temporal measures[].events[]
│   └── fractal-renderer.js          # Renderizador auxiliar Z₁₂ (reservado para módulo externo)
├── packages/audio-engine/           # AudioWorklet YIN, detector mono y síntesis
├── packages/storage/                # IndexedDB, localStorage seguro, OPFS y estimate()
├── packages/broadcast/              # BroadcastChannel + polling + postMessage
└── packages/ui-icons/icons.svg      # Iconos SVG de interfaz a 2px
```

## Cómo ejecutar en local (HTTPS / localhost)
Requiere servidor HTTP local (los módulos ES y `AudioWorklet` no corren desde `file://`):
```bash
npx serve apps/web-pwa
```
Abre `/live-suite.html` para la suite de clase en vivo o `/` para la entrada modular PWA.

> **Nota para despliegue en Cloudflare Pages:** configura el *Build output directory* en `apps/web-pwa` y copia `packages/` al directorio de salida (o empaqueta con Vite) para que los imports `../../../packages/...` resuelvan correctamente sobre HTTPS.

## Seguridad y offline
- `apps/web-pwa/_headers` incluye `Content-Security-Policy` y `Strict-Transport-Security`.
- `apps/web-pwa/src/ui/score-renderer.js` aplica `escapeXml()` en todo el contenido renderizado en SVG.
- `service-worker.js` cachea los módulos `packages/*` y `/public/icons/icons.svg` (versión de caché `espacio-musical-alpha-v1`).

## Instalación
- **Android / Chrome:** menú `☰` → **Instalar Espacio Musical** (`beforeinstallprompt`).
- **Escritorio (Chrome / Edge):** icono de instalación en la barra de direcciones.
- **Apple / iOS Safari:** **Compartir → Agregar a pantalla de inicio**.

## Limitaciones conocidas en Apple (iOS / Safari) y contenedores de vista previa
- **HTTPS obligatorio** para Service Worker, `AudioWorklet` y micrófono.
- **Contenedores de vista previa embebidos:** algunos visores móviles entregan silencio (PCM en ceros) a `getUserMedia`; la detección real funciona sobre HTTPS directo en navegador (por ejemplo Cloudflare Pages).
- **Contenedor aislado en iOS:** una PWA instalada en pantalla de inicio no comparte almacenamiento con la pestaña normal de Safari.
- **Limpieza ITP (7 días):** en pestañas web Safari puede purgar datos script-writable sin interacción tras 7 días; usa `navigator.storage.estimate()`.

## Licencia
MIT — ver archivo `LICENSE`.
