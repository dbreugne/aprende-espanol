/* ============================================================
   CARTE DU PARCOURS (commune à toutes les langues)
   Une route qui serpente, une étape par jour, un panneau par niveau, un repère dessiné sur le côté.
   steps : [{ day, theme, tense, level, done, score }] · cur : jour en cours (la tête du profil est posée dessus)
   ============================================================ */
const MAP_ROW = 116, MAP_Y = 46, MAP_X = [17, 50, 83, 50];   // hauteur d'une étape, centre de la pastille, zigzag en %
const MAP_ART = [
  // palmier
  `<path d="M45 86c4-20 4-34 1-48l6-1c4 16 4 32 1 49Z" fill="#8a5a3a"/><path d="M48 38C38 24 22 24 12 36c14-4 24-2 36 2Zm0 0C36 32 24 38 20 54c8-10 16-14 28-16Zm1 0c8-16 24-18 36-8-14-1-24 2-36 8Zm0 0c13-4 26 2 30 16-9-9-18-14-30-16Zm-1-1c-2-14 4-25 16-29-6 9-10 18-16 29Z" fill="#4f7a56"/><path d="M22 88h54" stroke="#c9b48f" stroke-width="5" stroke-linecap="round"/>`,
  // maison à arches
  `<path d="M14 40h72v48H14Z" fill="#ecd6b0"/><path d="M10 34h80v8H10Z" fill="#a04a2c"/><path d="M24 88V66a9 9 0 0118 0v22Zm34 0V66a9 9 0 0118 0v22Z" fill="#3a5a6e"/><path d="M42 34V18h16v16Z" fill="#ecd6b0"/><path d="M39 18l11-10 11 10Z" fill="#a04a2c"/><path d="M8 88h84" stroke="#c9b48f" stroke-width="5" stroke-linecap="round"/>`,
  // montagnes
  `<circle cx="74" cy="24" r="11" fill="#d99a3d"/><path d="M4 86l30-52 18 30 10-14 34 36Z" fill="#6f8791"/><path d="M34 34l11 18-7 5-5-5-7 5-3-3Z" fill="#fffaf0"/><path d="M4 88h92" stroke="#c9b48f" stroke-width="5" stroke-linecap="round"/>`,
  // voilier
  `<path d="M48 12v56H18C32 54 44 36 48 12Z" fill="#e3c58f"/><path d="M54 24v44h26C76 50 66 36 54 24Z" fill="#a04a2c"/><path d="M14 72h72l-10 14H26Z" fill="#5b3a28"/><path d="M6 90c7-5 14-5 21 0s14 5 21 0 14-5 21 0 14 5 21 0" fill="none" stroke="#3a7086" stroke-width="5" stroke-linecap="round"/>`,
  // pins
  `<path d="M30 88V74h6v14Zm34 0V74h6v14Z" fill="#8a5a3a"/><path d="M33 18l22 58H11Z" fill="#4f7a56"/><path d="M67 32l20 44H47Z" fill="#3c6245"/><path d="M8 88h84" stroke="#c9b48f" stroke-width="5" stroke-linecap="round"/>`,
];
function courseMap(steps, cur, me){
  const x = i => MAP_X[i % 4];
  let out = "", art = 0;
  for(let a = 0; a < steps.length;){
    let b = a; while(b < steps.length && steps[b].level === steps[a].level) b++;
    const part = steps.slice(a, b), n = part.length, h = n * MAP_ROW;
    // un segment de route par étape : de sa pastille à la suivante
    const road = part.map((s, k) => {
      const i = a + k, y = k * MAP_ROW + MAP_Y, last = k === n - 1;
      const top = k === 0 ? `M${x(i)} 0V${y}` : "";
      const d = last ? `M${x(i)} ${y}V${h}` : `M${x(i)} ${y}C${x(i)} ${y + 62} ${x(i + 1)} ${y + MAP_ROW - 62} ${x(i + 1)} ${y + MAP_ROW}`;
      return { d: top + d, done: s.done };
    });
    const stroke = c => road.map(r => `<path class="${c}${r.done ? " on" : ""}" d="${r.d}" vector-effect="non-scaling-stroke"/>`).join("");
    out += `<div class="mlevel"><b>${t("Niveau {n}", { n: part[0].level })}</b><span>${part.filter(s => s.done).length}/${n}</span></div>
    <div class="mpart" style="height:${h}px"><svg class="mroad" viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true">${stroke("r1")}${stroke("r2")}</svg>` +
    part.map((s, k) => {
      const i = a + k, isCur = s.day === cur, left = i % 4 >= 2, mid = i % 2 === 1;   // left : le texte est à gauche de la pastille
      const pic = mid ? `<svg class="mart" viewBox="0 0 100 96" aria-hidden="true">${MAP_ART[art++ % MAP_ART.length]}</svg>` : "";
      return `<button class="mstep${left ? " left" : ""}${mid ? " mid" : ""}${s.done ? " done" : ""}${isCur ? " cur" : ""}" data-day="${s.day}"${isCur ? ' aria-current="step"' : ""} style="top:${k * MAP_ROW}px;--x:${x(i)}%">
        <span class="node">${isCur ? faceSvg(me) : s.done ? `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4.500 4.500L19 7"/></svg>` : s.day}</span>
        <span class="mtxt"><b>${s.theme}</b><small>${isCur || s.done ? t("Jour {n}", { n: s.day }) + (s.score ? " · " + s.score : "") : s.tense}</small></span>${pic}
      </button>`;
    }).join("") + `</div>`;
    a = b;
  }
  return `<div class="map">${out}</div>`;
}
