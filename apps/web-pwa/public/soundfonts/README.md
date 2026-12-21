# SoundFonts locales (.sf2 / .sf3) para Estudio Musical

Esta carpeta permite usar muestras grabadas reales con **$0 de costo** en Cloudflare Workers Static Assets (límite: **25 MiB por archivo**).

## SoundFonts gratuitos recomendados (caben en Cloudflare)
1. **Guitarra clásica (`guitar.sf2`):** FreePats *Spanish Classical Guitar* (licencia **CC0**, ~9.5 MB).
   - Renombra el archivo a **`guitar.sf2`** y colócalo en esta carpeta: `apps/web-pwa/public/soundfonts/guitar.sf2`.
2. **Piano (`piano.sf2`):** FreePats *Upright Piano KW* (licencia **CC0**, ~5.8 MB).
   - Renombra el archivo a **`piano.sf2`** y colócalo en esta carpeta: `apps/web-pwa/public/soundfonts/piano.sf2`.

## Conexión en `live-suite.js`
Cuando `guitar.sf2` o `piano.sf2` están subidos, el botón **Detectar .sf2** dentro de **Ajustes** los reconoce automáticamente.
Para reproducir sus muestras reales en el navegador, carga un reproductor open-source auto-hospedado (como **SpessaSynth** o **alphaTab**) y registra:

```js
window.EM_SOUNDFONT_ADAPTER = {
  playNote(midi, durationSec) {
    // Reenvía (midi, durationSec) a tu instancia de SpessaSynth / alphaTab
  }
};
```

Mientras no haya un `.sf2` + adapter cargado, la app usa automáticamente la síntesis acústica integrada (**Guitarra Karplus-Strong + resonancia de caja + sala** o **Piano cálido**).
