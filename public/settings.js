/* ============================================================
   PARAMÈTRES (commun à toutes les langues)
   « Je parle » = langue de base, « J'apprends » = langue apprise. Chaque couple a sa progression.
   Chargé après le script de la page (utilise LANG, BASE, current, PROFILES, pushState…).
   ============================================================ */
const pairUrl = l => ROOT + (LANG_DIR[l] || (ROOT ? "" : "./"));

async function goPair(learn, base){
  if(learn === LANG && base === BASE) return;
  // Hors-ligne, une langue jamais ouverte sur cet appareil n'est pas encore téléchargée
  if(learn !== LANG && !navigator.onLine && "caches" in window && !(await caches.match(new URL(pairUrl(learn), location.href).href, { ignoreSearch:true }))){
    toast(t("Connecte-toi une première fois pour télécharger cette langue")); return;
  }
  if(current && current !== "guest"){ clearTimeout(saveTimer); pushState(); }
  try{
    localStorage.setItem(LANG_KEY, learn); localStorage.setItem(BASE_KEY, base);
    if(current) localStorage.setItem(pairKeys(learn, base).cur, current);
  }catch(e){}
  if(learn === LANG) location.reload(); else location.href = pairUrl(learn);
}
// Parler la langue qu'on apprenait = on inverse les deux, comme dans un traducteur
function goBase(base){ goPair(canLearn(LANG, base) ? LANG : BASE, base); }

function dayText(p){ return p && p.done && Object.keys(p.done).length ? t("Jour {n}", { n:p.day }) : t("Pas encore commencé"); }
async function pairProgress(l){
  if(l === LANG) return dayText(profile());
  const k = pairKeys(l, BASE);
  if(current !== "guest" && API){
    try{
      const r = await fetch(k.api + encodeURIComponent(current), { cache:"no-store" });
      if(r.ok){ const j = await r.json(); return dayText(j.state); }
    }catch(e){}
  }
  try{ return dayText((JSON.parse(localStorage.getItem(k.cache)) || {})[current]); }catch(e){ return ""; }
}

function closeSettings(){
  const s = document.getElementById("settings"); if(!s) return;
  s.remove(); document.removeEventListener("keydown", settingsKeys);
  document.getElementById("whoBtn").focus();
}
function settingsKeys(e){
  if(e.key === "Escape") return closeSettings();
  if(e.key !== "Tab") return;
  const f = [...document.querySelectorAll("#settings button")], i = f.indexOf(document.activeElement);
  e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
}
const learnable = () => ["fr","es","en","zh"].filter(l => canLearn(l, BASE));
function openSettings(){
  const d = document.createElement("div");
  d.id = "settings"; d.className = "sheetback";
  d.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="setTitle">
    <header><h2 id="setTitle">${t("Paramètres")}</h2>
      <button class="close" type="button" aria-label="${t("Fermer")}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button></header>
    <h3 id="setBase">${t("Je parle")}</h3>
    <div role="radiogroup" aria-labelledby="setBase">${Object.keys(LANG_NAMES).map(b =>
      `<button class="srow" type="button" role="radio" aria-checked="${b === BASE}" data-b="${b}"><span class="radio"></span><b>${LANG_NAMES[BASE][b]}</b></button>`).join("")}</div>
    <h3 id="setLang">${t("J'apprends")}</h3>
    <div role="radiogroup" aria-labelledby="setLang">${learnable().map(l =>
      `<button class="srow" type="button" role="radio" aria-checked="${l === LANG}" data-l="${l}"><span class="radio"></span><b>${LANG_NAMES[BASE][l]}</b><small></small></button>`).join("")}</div>
    <p class="foot">${t("Chaque combinaison garde sa propre progression.")}</p>
    <h3>${t("Profil")}</h3>
    <button class="srow" type="button" id="setProfile"><b>${escapeHtml(PROFILES[current].name)}</b><small>${t("Changer de profil")}</small></button>
  </div>`;
  document.body.appendChild(d);
  d.onclick = e => { if(e.target === d) closeSettings(); };
  d.querySelector(".close").onclick = closeSettings;
  d.querySelectorAll("[data-b]").forEach(b => { b.onclick = () => b.dataset.b === BASE ? closeSettings() : goBase(b.dataset.b); });
  d.querySelectorAll("[data-l]").forEach(b => {
    b.onclick = () => b.dataset.l === LANG ? closeSettings() : goPair(b.dataset.l, BASE);
    pairProgress(b.dataset.l).then(x => { b.querySelector("small").textContent = x; });
  });
  document.getElementById("setProfile").onclick = () => { closeSettings(); openPicker(); };
  document.addEventListener("keydown", settingsKeys);
  d.querySelector("[aria-checked=true]").focus();
}
document.getElementById("whoBtn").onclick = openSettings;


// Même choix sur l'écran des profils
(function(){
  const box = document.getElementById("pairPick");
  const sel = (id, label, list, cur) => `<label for="${id}">${t(label)}<select id="${id}">${list.map(l => `<option value="${l}"${l === cur ? " selected" : ""}>${LANG_NAMES[BASE][l]}</option>`).join("")}</select></label>`;
  box.innerHTML = sel("pickBase", "Je parle", Object.keys(LANG_NAMES), BASE) + sel("pickLang", "J'apprends", learnable(), LANG);
  document.getElementById("pickBase").onchange = e => goBase(e.target.value);
  document.getElementById("pickLang").onchange = e => goPair(e.target.value, BASE);
})();
translatePage();
