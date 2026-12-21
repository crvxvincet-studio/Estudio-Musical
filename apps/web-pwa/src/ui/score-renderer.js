function escapeXml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

// apps/web-pwa/src/ui/score-renderer.js
const NOTE_Y = {
  A3: 122, B3: 115, C4: 108, D4: 101, E4: 94, F4: 87, G4: 80, "G#4": 80,
  A4: 73, B4: 66, C5: 59, D5: 52, E5: 45, F5: 38, G5: 31
};

export function renderScoreSvg(svgEl, piece, opts, onNoteSelect) {
  const { showTab, loopEnabled, loopStart, loopEnd } = opts;
  const showTabNow = piece.hasTab && showTab;
  const yOff = 22;
  const svgHeight = showTabNow ? 292 : 200;
  svgEl.setAttribute("viewBox", `0 0 820 ${svgHeight}`);

  const startX = 82, totalW = 708, measureW = totalW / piece.measures;
  const parts = [];

  parts.push(`<text x="28" y="18" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#5A544B">${piece.bpm <= 80 ? "Andante" : "Moderato"} · ♩ = ${piece.bpm}</text>`);
  parts.push(`<text x="792" y="18" text-anchor="end" font-family="Georgia, serif" font-size="10.5" fill="#8A8275">${piece.instrumentLabel}</text>`);

  for (let m = 0; m < piece.measures; m++) {
    const mx = startX + m * measureW;
    const isInLoop = loopEnabled && m >= loopStart && m <= loopEnd;
    parts.push(`<rect x="${mx}" y="${26 + yOff}" width="${measureW}" height="${showTabNow ? 222 : 122}" rx="6" class="measure-highlight" style="opacity:${isInLoop ? 1 : 0}" />`);
  }

  parts.push(`<line x1="28" y1="${38 + yOff}" x2="28" y2="${showTabNow ? 236 + yOff : 94 + yOff}" stroke="#2A2724" stroke-width="2" />`);
  for (let i = 0; i < 5; i++) {
    const y = 38 + yOff + i * 14;
    parts.push(`<line x1="28" y1="${y}" x2="790" y2="${y}" stroke="#C5BBAA" stroke-width="1.15" />`);
  }
  parts.push(`<text x="35" y="${88 + yOff}" font-family="Georgia, serif" font-size="62" fill="#1F1D1A">𝄞</text>`);
  parts.push(`<text x="65" y="${64 + yOff}" font-family="Georgia, serif" font-size="18" font-weight="700" fill="#1F1D1A">${piece.timeSig.split("/")[0]}</text>`);
  parts.push(`<text x="65" y="${88 + yOff}" font-family="Georgia, serif" font-size="18" font-weight="700" fill="#1F1D1A">${piece.timeSig.split("/")[1]}</text>`);

  if (showTabNow) {
    parts.push(`<text x="35" y="${206 + yOff}" font-family="Georgia, serif" font-size="11.5" font-weight="700" letter-spacing="1.6" fill="#6D665A">TAB</text>`);
    for (let s = 0; s < 6; s++) {
      const sy = 166 + yOff + s * 14;
      parts.push(`<line x1="28" y1="${sy}" x2="790" y2="${sy}" stroke="#D3CABB" stroke-width="1" />`);
    }
  }

  const dynamics = ["p", "mp", "mf", "p"];
  for (let m = 0; m <= piece.measures; m++) {
    const bx = startX + m * measureW;
    const isEnd = m === piece.measures;
    parts.push(`<line x1="${bx}" y1="${38 + yOff}" x2="${bx}" y2="${94 + yOff}" stroke="${isEnd ? "#2A2724" : "#AEA494"}" stroke-width="${isEnd ? 2.6 : 1.1}" />`);
    if (isEnd) parts.push(`<line x1="${bx - 5}" y1="${38 + yOff}" x2="${bx - 5}" y2="${94 + yOff}" stroke="#2A2724" stroke-width="1" />`);
    if (showTabNow) parts.push(`<line x1="${bx}" y1="${166 + yOff}" x2="${bx}" y2="${236 + yOff}" stroke="${isEnd ? "#2A2724" : "#AEA494"}" stroke-width="${isEnd ? 2.6 : 1.1}" />`);
    if (m < piece.measures) {
      const fn = piece.notes.find((x) => x.m === m);
      parts.push(`<text x="${bx + 6}" y="${28 + yOff}" font-size="10.5" fill="#8C8476" font-weight="600">${m + 1}</text>`);
      if (fn?.chord) parts.push(`<text x="${bx + 28}" y="${26 + yOff}" font-family="Georgia, serif" font-size="12.5" font-weight="600" fill="#B87333">${fn.chord}</text>`);
      parts.push(`<text x="${bx + 6}" y="${152 + yOff}" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#6F675A">${dynamics[m % dynamics.length]}</text>`);
    }
  }

  parts.push(`<line id="scoreCursor" x1="0" y1="${32 + yOff}" x2="0" y2="${showTabNow ? 242 + yOff : 114 + yOff}" class="cursor-line" />`);

  piece.notes.forEach((n, idx) => {
    const mx = startX + n.m * measureW;
    const nx = mx + 26 + n.b * ((measureW - 44) / 3.4);
    const ny = (NOTE_Y[n.note] !== undefined ? NOTE_Y[n.note] : 66) + yOff;
    const stemUp = ny >= 66 + yOff;
    const stemX = stemUp ? nx + 6.5 : nx - 6.5;
    const stemY2 = stemUp ? ny - 34 : ny + 34;

    let ledger = "";
    if (ny >= 108 + yOff) ledger += `<line x1="${nx - 12}" y1="${108 + yOff}" x2="${nx + 12}" y2="${108 + yOff}" stroke="#B7AEA0" stroke-width="1.2" />`;
    if (ny >= 122 + yOff) ledger += `<line x1="${nx - 12}" y1="${122 + yOff}" x2="${nx + 12}" y2="${122 + yOff}" stroke="#B7AEA0" stroke-width="1.2" />`;

    let tabSvg = "";
    if (showTabNow && n.tab) {
      const [strNum, fret] = n.tab.split(":").map(Number);
      const ty = 166 + yOff + (strNum - 1) * 14;
      tabSvg = `<circle cx="${nx}" cy="${ty}" r="11.5" class="note-halo" /><rect x="${nx - 7.5}" y="${ty - 7.5}" width="15" height="15" rx="4" fill="#FFFDF9" /><text x="${nx}" y="${ty + 4}" text-anchor="middle" font-size="12" fill="#2A2724" class="tab-text">${escapeXml(fret)}</text>`;
    }

    parts.push(`<g class="note-group" data-idx="${idx}" data-x="${nx}" tabindex="0" role="button" aria-label="Nota ${escapeXml(n.note)}, compás ${n.m + 1}">
      ${ledger}<circle cx="${nx}" cy="${ny}" r="16" class="note-halo" />
      ${n.note.includes("#") ? `<text x="${nx - 16}" y="${ny + 5}" font-size="15" fill="#4B4740">♯</text>` : ""}
      <line x1="${stemX}" y1="${ny}" x2="${stemX}" y2="${stemY2}" stroke="#2B2926" stroke-width="1.5" class="note-stem" />
      <ellipse cx="${nx}" cy="${ny}" rx="7.2" ry="5.2" transform="rotate(-18 ${nx} ${ny})" fill="#242220" class="note-head" />
      <text x="${nx}" y="${152 + yOff}" text-anchor="middle" font-size="10.5" fill="#7D766A">${n.note.replace(/\d/, "")}</text>
      ${tabSvg}
    </g>`);
  });

  svgEl.innerHTML = parts.join("");
  svgEl.querySelectorAll(".note-group").forEach((g) => {
    const pick = () => onNoteSelect(Number(g.dataset.idx));
    g.addEventListener("click", pick);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
  });
}

export function followCursorSafeZone(viewportEl, svgEl, cursorX) {
  const cursorEl = document.getElementById("scoreCursor");
  if (cursorEl) cursorEl.style.transform = `translateX(${cursorX}px)`;
  if (!viewportEl || !svgEl || !svgEl.viewBox?.baseVal) return;

  const vbW = svgEl.viewBox.baseVal.width || 820;
  const renderedW = svgEl.getBoundingClientRect().width || viewportEl.clientWidth;
  const notePxX = (cursorX / vbW) * renderedW;
  const viewW = viewportEl.clientWidth;
  const safeLeft = viewW * 0.22;
  const safeRight = viewW * 0.62;
  const relX = notePxX - viewportEl.scrollLeft;

  if (relX > safeRight || relX < safeLeft) {
    const targetScroll = Math.max(0, Math.min(viewportEl.scrollWidth - viewW, notePxX - viewW * 0.32));
    viewportEl.scrollTo({ left: targetScroll, behavior: "smooth" });
  }
}
