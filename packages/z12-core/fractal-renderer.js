// packages/z12-core/fractal-renderer.js
// Renderizado del Sistema Solar Z12 con ramas fractales áureas (φ=0.618, hue+137.5°·depth) y osciloscopio.
import { getNoteName, evaluateTension, suggestPath, arrayToMask } from "./theory.js";

function drawNode(ctx, label, x, y, radius, fillColor, glow, strokeColor, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(x, y, Math.max(1.5, radius), 0, Math.PI * 2);
  if (fillColor && fillColor !== "transparent") {
    if (glow) { ctx.shadowColor = fillColor; ctx.shadowBlur = 12; }
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
  if (strokeColor) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  if (label) {
    ctx.fillStyle = glow ? "#041a24" : "#E8F1F5";
    ctx.font = `600 ${Math.max(8, Math.round(radius * 0.72))}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x, y);
  }
  ctx.restore();
}

export function drawFractalBranch(ctx, x, y, angle, radius, depth, maxDepth, decayR, decayA, baseColorStr, hslObj) {
  if (depth >= maxDepth) return;
  const nextRadius = radius * decayR;
  const a1 = angle + Math.PI / 4;
  const a2 = angle - Math.PI / 4;
  const alpha = Math.pow(decayA, depth);
  const strokeWidth = 1.5 / depth;

  let color = baseColorStr;
  if (hslObj) {
    const newHue = (hslObj.h + depth * 137.5) % 360;
    color = `hsl(${newHue}, ${hslObj.s}%, ${hslObj.l}%)`;
  }

  const nx1 = x + Math.cos(a1) * radius * 1.5;
  const ny1 = y + Math.sin(a1) * radius * 1.5;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx1, ny1);
  ctx.strokeStyle = color; ctx.globalAlpha = alpha; ctx.lineWidth = strokeWidth; ctx.stroke(); ctx.globalAlpha = 1;
  drawNode(ctx, "", nx1, ny1, nextRadius, "transparent", false, color, alpha);

  const nx2 = x + Math.cos(a2) * radius * 1.5;
  const ny2 = y + Math.sin(a2) * radius * 1.5;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx2, ny2);
  ctx.strokeStyle = color; ctx.globalAlpha = alpha; ctx.lineWidth = strokeWidth; ctx.stroke(); ctx.globalAlpha = 1;
  drawNode(ctx, "", nx2, ny2, nextRadius, "transparent", false, color, alpha);

  drawFractalBranch(ctx, nx1, ny1, a1 - 0.2, nextRadius, depth + 1, maxDepth, decayR, decayA, baseColorStr, hslObj);
  drawFractalBranch(ctx, nx2, ny2, a2 + 0.2, nextRadius, depth + 1, maxDepth, decayR, decayA, baseColorStr, hslObj);
}

export function drawSolarSystemZ12(canvas, opts) {
  const { z12Library, uniquePitches, activeRootPitch, scaleRoot, scaleDef, phase, liveAmp } = opts;
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  const cx = w / 2, cy = h / 2, dim = Math.min(w, h);
  const r1 = dim * 0.22, r2 = dim * 0.31, r3 = dim * 0.42;

  ctx.fillStyle = "#041a24";
  ctx.fillRect(0, 0, w, h);

  const scaleMask = arrayToMask(scaleDef, scaleRoot);
  const activeMask = uniquePitches.reduce((acc, p) => acc | (1 << p), 0);
  const tension = evaluateTension(uniquePitches);
  const suggestion = suggestPath(activeMask, scaleMask, z12Library);

  if (tension.level > 0.6) {
    ctx.fillStyle = "rgba(255, 51, 51, 0.14)";
    ctx.fillRect(0, 0, w, h);
  }

  const scaleNodes = [];
  for (let i = 0; i < 12; i++) {
    if ((scaleMask & (1 << i)) !== 0) {
      const ang = (i * Math.PI * 2) / 12 - Math.PI / 2;
      scaleNodes.push({ x: cx + Math.cos(ang) * r3, y: cy + Math.sin(ang) * r3 });
    }
  }
  if (scaleNodes.length > 1) {
    ctx.beginPath();
    ctx.moveTo(scaleNodes[0].x, scaleNodes[0].y);
    for (let i = 1; i < scaleNodes.length; i++) ctx.lineTo(scaleNodes[i].x, scaleNodes[i].y);
    ctx.closePath();
    ctx.strokeStyle = "rgba(0, 170, 255, 0.28)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const ang = (i * Math.PI * 2) / 12 - Math.PI / 2;
    const nx = cx + Math.cos(ang) * r3, ny = cy + Math.sin(ang) * r3;
    const inScale = (scaleMask & (1 << i)) !== 0;
    drawNode(ctx, getNoteName(i, scaleRoot), nx, ny, 9.5, "transparent", false, inScale ? "rgba(0,170,255,0.45)" : "rgba(255,255,255,0.08)", inScale ? 1 : 0.45);
  }

  const rules = z12Library.geometria_fractal.reglas_iteracion;
  const maxD = Math.min(4, rules.profundidad_maxima || 4);
  const decR = rules.decaimiento_radio || 0.618;
  const decA = rules.decaimiento_opacidad || 0.4;
  const colorMap = z12Library.geometria_fractal.colorimetria_intervalica.mapeo;

  const isRootErr = (scaleMask & (1 << activeRootPitch)) === 0;
  const cHsl = colorMap["0"];
  const centerColor = isRootErr ? "#ff3333" : `hsl(${cHsl.h}, ${cHsl.s}%, ${cHsl.l}%)`;
  if (!isRootErr) {
    drawFractalBranch(ctx, cx, cy, -Math.PI / 2 + Math.sin(phase) * 0.08, 22 + liveAmp * 6, 1, maxD, decR, decA, centerColor, cHsl);
  }
  drawNode(ctx, getNoteName(activeRootPitch, scaleRoot), cx, cy, 19 + liveAmp * 3, isRootErr ? "transparent" : centerColor, !isRootErr, centerColor);

  const planets = uniquePitches.filter((p) => p !== activeRootPitch);
  if (planets.length > 0) {
    ctx.beginPath();
    const rAng = (activeRootPitch * Math.PI * 2) / 12 - Math.PI / 2;
    ctx.moveTo(cx + Math.cos(rAng) * r1, cy + Math.sin(rAng) * r1);
    planets.forEach((p) => {
      const ang = (p * Math.PI * 2) / 12 - Math.PI / 2;
      ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
    });
    ctx.closePath();
    ctx.strokeStyle = "rgba(255,255,255,0.42)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  planets.forEach((p) => {
    const ang = (p * Math.PI * 2) / 12 - Math.PI / 2;
    const nx = cx + Math.cos(ang) * r1, ny = cy + Math.sin(ang) * r1;
    const pErr = (scaleMask & (1 << p)) === 0;
    const pHsl = colorMap[String((p - activeRootPitch + 12) % 12)];
    const pColor = pErr ? "#ff3333" : `hsl(${pHsl.h}, ${pHsl.s}%, ${pHsl.l}%)`;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(nx, ny);
    ctx.strokeStyle = pColor; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.1; ctx.stroke(); ctx.globalAlpha = 1;
    drawNode(ctx, getNoteName(p, scaleRoot), nx, ny, 12, pErr ? "transparent" : pColor, !pErr, pColor);
    if (!pErr) drawFractalBranch(ctx, nx, ny, ang, 12, 2, maxD, decR, decA, pColor, pHsl);
  });

  if (suggestion) {
    for (let i = 0; i < 12; i++) {
      if ((suggestion.mask & (1 << i)) !== 0 && (activeMask & (1 << i)) === 0) {
        const ang = (i * Math.PI * 2) / 12 - Math.PI / 2;
        const mx = cx + Math.cos(ang) * r2, my = cy + Math.sin(ang) * r2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(mx, my);
        ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.setLineDash([3, 5]); ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
        drawNode(ctx, getNoteName(i, scaleRoot), mx, my, 8.5, "transparent", false, "rgba(255,255,255,0.58)", 0.85);
      }
    }
  }
  return { tension, suggestion };
}

export function drawWaveform(canvas, samples, strokeColor) {
  if (!canvas) return;
  const wctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  wctx.fillStyle = "#081C26";
  wctx.fillRect(0, 0, w, h);
  wctx.strokeStyle = "rgba(255,255,255,0.08)";
  wctx.lineWidth = 1;
  wctx.beginPath(); wctx.moveTo(0, h / 2); wctx.lineTo(w, h / 2); wctx.stroke();

  wctx.strokeStyle = strokeColor;
  wctx.lineWidth = 1.8;
  wctx.beginPath();
  const slice = w / (samples.length - 1);
  for (let i = 0; i < samples.length; i++) {
    const x = i * slice;
    const y = h / 2 - Math.max(-0.92, Math.min(0.92, samples[i])) * (h * 0.42);
    if (i === 0) wctx.moveTo(x, y); else wctx.lineTo(x, y);
  }
  wctx.stroke();
}
