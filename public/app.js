/* ============================================================
   APP — code commun aux parcours espagnol, anglais et français.
   Chargé après : ui.js (LANG, BASE, t…), les données du cours, le pack i18n
   si la langue de base n'est pas le français, et lang-xx.js (objet L).
   Les textes de l'interface passent par t("texte français").
   ============================================================ */

/* ============================================================
   ÉTAT & PROFILS
   ============================================================ */
// Liste des profils : servie par l'API (/api/profiles), miroir local pour le hors-ligne.
const isTouch = window.matchMedia("(pointer:coarse)").matches;
const GUEST = { name:t("Invité"), color:"#7b8496", initial:"?", sub:t("local, non synchronisé") };
const LIST_KEY = "aprende_profiles_v1";
const OLD_KEY  = LANG==="es" && BASE==="fr" ? "aprende_es_v1" : null;   // ancien format statique : {profiles:{dylan,rebecca}, current}
const DEFAULT_LIST = [
  { id:"dylan",   firstName:"Dylan",   lastName:"", color:"#2f6fe8" },
  { id:"rebecca", firstName:"Rebecca", lastName:"", color:"#e8542f" },
];
const PALETTE = ["#2f6fe8","#e8542f","#1fa66b","#8b5cf6","#e0a100","#0ea5b7","#d63384","#f97316"];
// API : true = serveur dispo, false = hébergement statique (pas d'API), null = hors-ligne
let API = null;
let PROFILES = { guest: GUEST };
function readList(){ try{ return JSON.parse(localStorage.getItem(LIST_KEY)) || []; }catch(e){ return []; } }
function metaToCard(m){
  const name = m.firstName;
  return {
    name,
    fullName: m.lastName ? m.firstName+" "+m.lastName : m.firstName,
    color: m.color,
    initial: (m.firstName[0]||"?").toUpperCase(),
    sub: m.lastName || L.taglines[m.id] || L.hello,
  };
}
function setProfileList(list){
  PROFILES = { guest: GUEST };
  list.forEach(m => { PROFILES[m.id] = metaToCard(m); });
  try{ localStorage.setItem(LIST_KEY, JSON.stringify(list)); }catch(e){}
}
async function loadProfileList(){
  try{
    const r = await fetch("/api/profiles", { cache:"no-store" });
    const j = r.ok ? await r.json() : null;
    if(!j || !Array.isArray(j.profiles)) throw { staticHost:true };
    API = true;
    setProfileList(j.profiles);
  }catch(e){
    // hébergement statique (here.now) ou hors-ligne : liste locale, profils par défaut au premier lancement
    API = (e && e.staticHost) ? false : null;
    const cached = readList();
    setProfileList(cached.length ? cached : DEFAULT_LIST);
  }
}
function isGuest(){ return current === "guest"; }
const ACQUIRE_AT = 2;              // nb de bonnes réponses pour "acquis"
// Données côté serveur (base SQLite) + miroir local pour le hors-ligne.
const KEYS = pairKeys(LANG, BASE);   // une progression par couple langue de base / langue apprise
const CACHE_KEY = KEYS.cache;       // miroir local des profils
const CUR_KEY   = KEYS.cur;    // profil actif sur CET appareil
// Reprise de l'ancienne progression statique (clé aprende_es_v1) dans le miroir local, une seule fois
(function importOldStore(){
  try{
    if(!OLD_KEY || localStorage.getItem(CACHE_KEY)) return;
    const old = JSON.parse(localStorage.getItem(OLD_KEY));
    if(old && old.profiles) localStorage.setItem(CACHE_KEY, JSON.stringify(old.profiles));
  }catch(e){}
})();
let state = { profiles:{}, current:null };
let current = null;
let activeTab = "today";

function readCache(){ try{ return JSON.parse(localStorage.getItem(CACHE_KEY)) || {} }catch(e){ return {} } }
function writeCache(){ try{ localStorage.setItem(CACHE_KEY, JSON.stringify(state.profiles||{})); }catch(e){} }
function profile(){ return state.profiles[current]; }
function blankProfile(){ return { day:1, done:{}, vocab:{}, streak:0 }; }

// Sauvegarde : miroir local immédiat + envoi serveur débounce.
// Hors-ligne (avion) : les profils modifiés sont marqués « à synchroniser »
// et envoyés dès que le réseau revient.
const DIRTY_KEY = KEYS.dirty;
const API_STATE = KEYS.api;
function readDirty(){ try{ return JSON.parse(localStorage.getItem(DIRTY_KEY)) || {}; }catch(e){ return {}; } }
function setDirty(id, on){
  const d = readDirty();
  if(on) d[id] = true; else delete d[id];
  try{ localStorage.setItem(DIRTY_KEY, JSON.stringify(d)); }catch(e){}
}
let saveTimer=null;
function save(){
  if(current && state.profiles[current]) state.profiles[current]._ts = Date.now();
  writeCache();
  if(!current || isGuest() || API===false) return;   // invité / statique = local seulement
  setDirty(current, true);
  clearTimeout(saveTimer);
  saveTimer=setTimeout(pushState, 600);
}
async function pushProfile(id, data){
  const r = await fetch(API_STATE+id, {
    method:"PUT",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ state: data }),
  });
  if(!r.ok) throw new Error("http "+r.status);
  setDirty(id, false);
}
async function pushState(){
  if(!current || isGuest() || API===false) return;
  try{ await pushProfile(current, state.profiles[current]); }
  catch(e){ /* reste marqué à synchroniser, renvoyé au retour du réseau */ }
  refreshSyncBadge();
}
// Envoie tous les profils modifiés hors-ligne
async function flushDirty(){
  if(API!==true) return;
  const d = readDirty(), c = readCache();
  for(const id of Object.keys(d)){
    if(!c[id]){ setDirty(id, false); continue; }
    try{ await pushProfile(id, c[id]); }catch(e){ break; }
  }
  refreshSyncBadge();
}
window.addEventListener("online", async ()=>{
  if(API!==false){ await loadProfileList(); await flushDirty(); }
});
// Flush au moment où l'on quitte/masque la page (fiabilise la synchro)
function flushNow(){
  if(!current || isGuest() || API===false || !state.profiles[current]) return;
  try{
    const body = JSON.stringify({ state: state.profiles[current] });
    if(navigator.onLine && navigator.sendBeacon){
      navigator.sendBeacon(API_STATE+current, new Blob([body], {type:"application/json"}));
    }
  }catch(e){}
}
window.addEventListener("visibilitychange", ()=>{ if(document.visibilityState==="hidden") flushNow(); });
window.addEventListener("pagehide", flushNow);

async function fetchProfileState(id){
  if(id==="guest" || API===false){ const c=readCache(); return c[id] || null; }   // invité / statique = local
  try{
    const r = await fetch(API_STATE+id, { cache:"no-store" });
    if(!r.ok) throw new Error("http "+r.status);
    const j = await r.json();
    // Progression faite hors-ligne et pas encore envoyée : la version locale gagne
    const local = readCache()[id];
    if(local && readDirty()[id] && (!j.state || (local._ts||0) >= (j.state._ts||0))){
      pushProfile(id, local).catch(()=>{});
      return local;
    }
    return j.state; // peut être null (profil jamais joué)
  }catch(e){
    const c = readCache(); return c[id] || null; // repli hors-ligne
  }
}

/* ============================================================
   NORMALISATION & COMPARAISON MOT À MOT
   ============================================================ */
function stripAccents(s){ return s.normalize("NFD").replace(/[̀-ͯ]/g,""); }
/* distance d'édition (Levenshtein) pour détecter les fautes d'orthographe */
function lev(a,b){
  const m=a.length,n=b.length;
  if(!m) return n; if(!n) return m;
  let prev=Array.from({length:n+1},(_,j)=>j), cur=new Array(n+1);
  for(let i=1;i<=m;i++){
    cur[0]=i;
    for(let j=1;j<=n;j++){
      const cost=a[i-1]===b[j-1]?0:1;
      cur[j]=Math.min(prev[j]+1, cur[j-1]+1, prev[j-1]+cost);
    }
    [prev,cur]=[cur,prev];
  }
  return prev[n];
}
function tokenize(s){
  return L.prep(s)
    .replace(/[¿?¡!.,;:"«»]/g," ")
    .replace(/\s+/g," ").trim()
    .split(" ").filter(Boolean);
}
function norm(w){ return stripAccents(w.toLowerCase()); }

/* Faute de frappe = pas une erreur : lettre doublée ou oubliée (neccesito / necesito),
   confusion d'orthographe qui se prononce pareil (L.sound),
   ou 2 lettres inversées. Une vraie faute de grammaire (vivimos / vivíamos) reste fausse. */
function osa(a,b){
  const m=a.length,n=b.length, d=[];
  for(let i=0;i<=m;i++){ d[i]=[i]; }
  for(let j=0;j<=n;j++) d[0][j]=j;
  for(let i=1;i<=m;i++) for(let j=1;j<=n;j++){
    const c=a[i-1]===b[j-1]?0:1;
    d[i][j]=Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1]+c);
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) d[i][j]=Math.min(d[i][j], d[i-2][j-2]+1);
  }
  return d[m][n];
}
const collapse = w => w.replace(/(.)\1+/g,"$1");
const sound = w => collapse(L.sound(w));
const sortedLetters = w => w.split("").sort().join("");
function sameWord(u, r){   // u, r normalisés (minuscules, sans accents)
  if(u===r) return "exact";
  if(collapse(u)===collapse(r) || sound(u)===sound(r)) return "typo";
  if(r.length>=5 && sortedLetters(u)===sortedLetters(r) && osa(u,r)===1) return "typo";
  return "";
}
// Pronoms sujets ajoutés par l'utilisateur : corrects en espagnol, jamais comptés faux
const OPT_PRON = L.optPron;

/* LCS entre 2 listes de tokens normalisés -> alignement (fautes de frappe tolérées) */
function align(userTok, refTok){
  const a = userTok.map(norm), b = refTok.map(norm);
  const n=a.length, m=b.length;
  const eq = Array.from({length:n},(_,i)=>b.map(bj=>sameWord(a[i],bj)));
  const dp = Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--) for(let j=m-1;j>=0;j--)
    dp[i][j] = eq[i][j] ? dp[i+1][j+1]+1 : Math.max(dp[i+1][j],dp[i][j+1]);
  const userMark = new Array(n).fill(false);   // true = mot juste
  const userTypo = new Array(n).fill(-1);      // index du mot attendu si faute de frappe
  const refMatched = new Array(m).fill(false);
  let i=0,j=0;
  while(i<n && j<m){
    if(eq[i][j] && dp[i][j]===dp[i+1][j+1]+1){
      userMark[i]=true; refMatched[j]=true;
      if(eq[i][j]==="typo") userTypo[i]=j;
      i++; j++;
    }
    else if(dp[i+1][j] >= dp[i][j+1]) i++;
    else j++;
  }
  return { userMark, userTypo, refMatched };
}

/* Compare la réponse à toutes les variantes acceptées, garde la meilleure */
// « Ayer comí… » = « Comí… ayer » : un adverbe de temps en tête ou en fin est accepté aux deux places
const MOVABLE = L.movable;
// Groupes de temps qui peuvent aller en tête ou en fin de phrase
const MOVABLE_GROUPS = L.movableGroups.map(tokenize);
function withMovedAdverbs(accepted){
  const out = accepted.map((ref,src)=>({ ref, src }));   // src = réponse d'origine, celle qu'on affiche
  accepted.forEach((ref,src)=>{
    const t = tokenize(ref), add = a => out.push({ ref:a.join(" "), src });
    if(t.length<3) return;
    if(MOVABLE.has(t[0])) add(t.slice(1).concat(t[0]));
    if(MOVABLE.has(t[t.length-1])) add([t[t.length-1]].concat(t.slice(0,-1)));
    MOVABLE_GROUPS.forEach(g=>{
      const n = g.length;
      if(t.length>n+1 && g.every((w,i)=>t[i]===w)) add(t.slice(n).concat(g));
      if(t.length>n+1 && g.every((w,i)=>t[t.length-n+i]===w)) add(g.concat(t.slice(0,-n)));
    });
  });
  return out;
}
function evaluate(userText, accepted0){
  const userTok = tokenize(userText);
  const accepted = withMovedAdverbs(accepted0);
  let best=null;
  accepted.forEach(({ref, src})=>{
    const refTok = tokenize(ref);
    const {userMark, userTypo, refMatched} = align(userTok, refTok);
    // pronom sujet en plus (yo, ella…) = accepté
    userMark.forEach((ok,i)=>{ if(!ok && OPT_PRON.has(userTok[i]) && !refTok.includes(userTok[i])) userMark[i]="pron"; });
    const good = refMatched.filter(Boolean).length;
    const total = refTok.length;
    const extra = userMark.filter(x=>!x).length;
    const typos = userTypo.filter(x=>x>=0).length;
    const score = good - extra*0.5 - (total-good)*0.25 - typos*0.1;   // à égalité, la variante complète gagne
    if(!best || score>best.score)
      best = { score, userTok, userMark, userTypo, refTok, refMatched, good, total, refIndex: src };
  });
  best.perfect = best.refMatched.every(Boolean) && best.userMark.every(Boolean);
  best.typos = best.userTypo.map((r,u)=> r>=0 ? {u:best.userTok[u], r:best.refTok[r]} : null).filter(Boolean);

  // Appariement des "presque bons" (plus éloignés qu'une faute de frappe) : faute d'orthographe
  best.userNear = new Array(best.userTok.length).fill(false);
  best.nearPairs = [];
  const usedR = new Set();
  best.userMark.forEach((matched,ui)=>{
    if(matched) return;
    let bestR=-1, bestD=Infinity;
    best.refMatched.forEach((rm,ri)=>{
      if(rm || usedR.has(ri)) return;
      const d = lev(norm(best.userTok[ui]), norm(best.refTok[ri]));
      if(d<bestD){ bestD=d; bestR=ri; }
    });
    if(bestR>=0){
      const maxLen = Math.max(best.refTok[bestR].length, best.userTok[ui].length);
      if(bestD <= Math.max(1, Math.floor(maxLen*0.4))){
        usedR.add(bestR);
        best.userNear[ui]=true;
        best.nearPairs.push({u:ui, r:bestR});
      }
    }
  });
  best.missing = best.refTok.filter((_,k)=>!best.refMatched[k] && !usedR.has(k));
  return best;
}

/* ============================================================
   VOCABULAIRE
   ============================================================ */
function updateVocab(res){
  const v = profile().vocab;
  res.refTok.forEach((w,k)=>{
    const key = norm(w);
    if(!v[key]) v[key] = { es:w, ok:0, ko:0 };
    else v[key].es = w; // garde la forme accentuée de référence
    if(res.refMatched[k]) v[key].ok++;
    else v[key].ko++;
  });
  save();
}
function wordStatus(rec){ return rec.ok>=ACQUIRE_AT && rec.ok>rec.ko ? "acquis" : "revoir"; }

/* ============================================================
   RENDU — AUJOURD'HUI
   ============================================================ */
let exIndex = 0;
let attempt = 0;   // nb d'essais sur la phrase affichée (seul le 1er compte)
let exHistory = []; // phrases déjà affichées dans ce jour (flèche ‹ pour revenir)
let forceShow = false; // on revient sur une phrase déjà validée : l'afficher quand même
function resetExHistory(){ exHistory = []; forceShow = false; }

/* Progression d'un jour :
   cleared[i] = phrase validée (juste du premier coup, sur un passage)
   first[i]   = juste du premier coup dès sa toute première apparition
   answered[i]= déjà proposée au moins une fois
   Une phrase ratée revient (après les autres) jusqu'à être juste du premier coup. */
function dayRec(dayNum, create){
  const done = profile().done;
  let rec = done[dayNum];
  if(!rec){
    if(!create) return null;
    rec = done[dayNum] = { correct:0, answered:{}, correctMap:{} };
  }
  if(!rec.answered) rec.answered = {};
  if(!rec.cleared){   // ancien format : seules les phrases justes sont validées, les ratées reviennent
    rec.cleared = Object.assign({}, rec.correctMap||{});
    rec.first = Object.assign({}, rec.correctMap||{});
  }
  if(!rec.first) rec.first = {};
  return rec;
}
function countIn(map, total){ let n=0; for(let i=0;i<total;i++) if(map && map[i]) n++; return n; }
function currentDayData(){
  const d = profile().day;
  return CURRICULUM.find(x=>x.day===d) || CURRICULUM[CURRICULUM.length-1];
}
function dayScore(dayNum){
  const day = CURRICULUM.find(x=>x.day===dayNum), rec = dayRec(dayNum);
  return rec ? countIn(rec.cleared, day.sentences.length) : 0;
}
function dayCompleted(dayNum){
  const day = CURRICULUM.find(x=>x.day===dayNum);
  return dayScore(dayNum) >= day.sentences.length;
}
// prochaine phrase non validée après "from" (on reboucle), -1 si tout est validé
function nextPending(day, from){
  const rec = dayRec(day.day) || { cleared:{} };
  const pend = day.sentences.map((_,i)=>i).filter(i=>!rec.cleared[i]);
  if(!pend.length) return -1;
  return pend.find(i=>i>from) ?? pend[0];
}

function renderToday(){
  if(reviewActive){ renderReview(); return; }
  const day = currentDayData();
  const dayNum = day.day;
  const total = day.sentences.length;
  const rec = dayRec(dayNum) || { cleared:{}, answered:{}, first:{} };
  const clearedCount = countIn(rec.cleared, total);
  const toRedo = day.sentences.filter((_,i)=>rec.answered[i] && !rec.cleared[i]).length;
  const el = document.getElementById("view-today");

  if(clearedCount>=total && !forceShow){
    exitTyping();
    el.innerHTML = reviewBannerHTML() + celebrateHTML(day, rec);
    bindReviewBanner();
    bindCelebrate();
    return;
  }
  if(exIndex<0 || exIndex>=total || (rec.cleared[exIndex] && !forceShow)) exIndex = nextPending(day, exIndex<0?-1:exIndex-1);
  attempt = 0;
  const s = day.sentences[exIndex];
  const redo = rec.answered[exIndex] && !rec.cleared[exIndex];
  const isFirstDay = dayNum===1, isLastDay = dayNum===CURRICULUM[CURRICULUM.length-1].day;

  el.innerHTML = `
    ${reviewBannerHTML()}
    <div class="dayhead">
      <div class="nav">
        <button class="iconbtn" id="prevDay" ${isFirstDay?"disabled":""}>${chev("left")}</button>
      </div>
      <div class="daytitle">
        <b>${dayLabel(day)} · ${day.theme}</b>
        <small>${t("{n} phrases",{n:total})} · ${day.tense}</small>
      </div>
      <div class="nav">
        <button class="iconbtn" id="nextDay" ${isLastDay?"disabled":""}>${chev("right")}</button>
      </div>
    </div>

    <div class="progresswrap">
      <div class="bar"><i style="width:${Math.round(clearedCount/total*100)}%"></i></div>
      <small>${t("{a}/{b} validées",{a:clearedCount,b:total})}${toRedo?" · "+t("{n} à refaire",{n:toRedo}):""}</small>
    </div>
    ${notesHTML(day)}

    <div class="card">
      <div class="ex-count">
        <span class="exnum">${exHistory.length?`<button class="backex" id="prevEx" aria-label="${t("Phrase précédente")}">‹</button>`:""}${t("Phrase {a} / {b}",{a:exIndex+1,b:total})}${redo?` · <span style="color:var(--amber-ink)">${t("à refaire")}</span>`:""}${forceShow&&rec.cleared[exIndex]?` · <span style="color:var(--green)">✓ ${t("déjà validée")}</span>`:""}</span>
        <span class="chip ${tenseChip(s.tense)}">${s.tense}</span>
      </div>
      <div class="prompt-label">${t("Traduis en {l}")}</div>
      <div class="prompt">${escapeHtml(s.fr)}</div>

      <textarea class="answer" id="answer" rows="2" placeholder="${t("Écris ta traduction…")}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send"></textarea>
      <div class="accents" id="accents"></div>

      <div class="btnrow mainrow">
        <button class="btn soft" id="skipBtn">${t("Passer")}</button>
        <button class="btn primary" id="checkBtn">${t("Vérifier")}</button>
      </div>

      <div class="result hidden" id="result"></div>
    </div>
  `;
  buildAccentBar("accents","answer");
  bindReviewBanner();
  document.getElementById("prevDay").onclick = ()=>changeDay(-1);
  document.getElementById("nextDay").onclick = ()=>changeDay(1);
  document.getElementById("checkBtn").onclick = doCheck;
  document.getElementById("skipBtn").onclick = ()=>{ nextEx(); };
  const pb = document.getElementById("prevEx"); if(pb) pb.onclick = prevEx;
  const ta = document.getElementById("answer");
  keepFocus(ta);
  ta.addEventListener("keydown", enterMain);
}

function doCheck(){
  const day = currentDayData();
  const s = day.sentences[exIndex];
  const ta = document.getElementById("answer");
  const val = ta.value.trim();
  if(!val){ toast(t("Écris une réponse d'abord")); return; }
  attempt++;
  const res = evaluate(val, s.es);
  const dayNum = day.day;
  const rec = dayRec(dayNum, true);
  const firstAppearance = !rec.answered[exIndex];
  rec.answered[exIndex] = true;
  const mk = "t|"+dayNum+"|"+exIndex;
  if(attempt===1){
    updateVocab(res);
    if(res.perfect){
      rec.cleared[exIndex] = true;
      rec.correctMap[exIndex] = true;
      if(firstAppearance) rec.first[exIndex] = true;
      resolveMistake(mk);
    } else {
      delete rec.cleared[exIndex];   // phrase revue et ratée : elle revient
      logMistake({ type:"t", k:mk, fr:s.fr, es:s.es, tip:s.tip, tense:s.tense, last:val });
    }
  }
  rec.correct = countIn(rec.first, day.sentences.length);
  save();
  renderResult(res, s);
  const box = document.getElementById("result");
  if(!document.body.classList.contains("typing")) setTimeout(()=>box.scrollIntoView({block:"center", behavior:"smooth"}), 60);
}

function typoHTML(res){
  if(!res.typos || !res.typos.length) return "";
  return `<div class="hint-msg">${t("Petite faute de frappe (en orange), pas à refaire :")} ${res.typos.map(t=>`<b style="color:var(--typo)">${escapeHtml(t.u)}</b> → <b>${escapeHtml(t.r)}</b>`).join(", ")}</div>`;
}
// Mots oubliés, si la phrase est assez proche pour les montrer à leur place
function forgotten(res){
  const near = new Set(res.nearPairs.map(p=>p.r)); let n=0;
  const l = res.refMatched.map((ok,r)=>ok||near.has(r) ? null : { r, txt:res.missing[n++] }).filter(Boolean);
  return l.length && l.length<=3 && res.good*2>=res.total ? l : [];
}
function userLineHTML(res){
  const slot = {};   // position dans la phrase tapée -> mots oubliés à cet endroit
  const hits = res.userMark.map((m,u)=>m===true ? u : -1).filter(u=>u>=0);
  forgotten(res).forEach(({r,txt})=>{
    const before = res.refMatched.slice(0,r).filter(Boolean).length, at = before ? hits[Math.min(before,hits.length)-1]+1 : 0;
    (slot[at] ??= []).push(`<span class="w miss">${escapeHtml(txt)}</span>`);
  });
  const out = res.userTok.map((w,i)=>
    `<span class="w ${res.userTypo[i]>=0?"typo":res.userMark[i]?"ok":"bad"}">${escapeHtml(w)}</span>`);
  return [...out, ""].flatMap((h,i)=>[...(slot[i]||[]), h]).join(" ").trim();
}

// Dit vraiment ce qui cloche : « 4/4 mots justes » ne veut rien dire quand il y a des mots en trop
function whyWrong(res){
  const bag = a=>a.map(norm).sort().join(" "), extra = res.userMark.filter(x=>!x).length;
  if(bag(res.userTok)===bag(res.refTok)) return { txt:t("Bons mots, mauvais ordre"), full:true };
  if(res.good===res.total) return { txt:tn(extra,"{n} mot en trop","{n} mots en trop"), full:true };
  const lost = forgotten(res), wrong = extra - res.nearPairs.length;
  if(lost.length && !res.nearPairs.length) return { txt:t("Il manque : {m}",{m:`<b class="lost">${lost.map(x=>escapeHtml(x.txt)).join(", ")}</b>`}) + (wrong ? " · "+tn(wrong,"{n} mot en trop","{n} mots en trop") : ""), full:true, long:!!wrong };
  return { txt:t("{a}/{b} mots justes",{a:res.good,b:res.total}), full:false };
}
function renderResult(res, s){
  const box = document.getElementById("result");
  box.classList.remove("hidden");
  const yourHtml = userLineHTML(res);
  const first = attempt===1;

  let verdict, msg="";
  if(res.perfect && first){
    verdict = `<div class="verdict"><span class="badge" style="background:var(--green)">✓</span> ${L.praise.perfect} ${t("Phrase validée.")}</div>`;
    msg = typoHTML(res);
  } else if(res.perfect){
    verdict = `<div class="verdict"><span class="badge" style="background:var(--blue)">✓</span> ${t("Juste ! La phrase reviendra plus tard : à valider du premier coup.")}</div>`;
    msg = typoHTML(res);
  } else {
    const near = res.nearPairs.length;
    const extra = res.userMark.filter(x=>!x).length - near;
    const miss = res.missing.length;
    const why = whyWrong(res);
    verdict = `<div class="verdict"><span class="badge" style="background:var(--amber)">!</span> <span>${why.txt}${why.long?"":" · "+(first?t("à refaire plus tard"):t("pas encore"))}</span></div>`;
    let parts=[];
    if(near)  parts.push(tn(near,"{n} mot mal écrit (surligné)","{n} mots mal écrits (surlignés)"));
    if(extra) parts.push(tn(extra,"{n} mot en trop","{n} mots en trop"));
    if(why.full) parts=[];
    if(miss && !why.full)  parts.push(tn(miss,"{n} mot manquant","{n} mots manquants"));
    msg = `<div class="hint-msg miss-msg">${parts.join(" · ")}</div>` + typoHTML(res);
  }
  const lastOne = nextPending(currentDayData(), exIndex)===-1;

  box.innerHTML = `
    ${verdict}
    <div class="yourline">${yourHtml || `<span class="hint-msg">${t("(vide)")}</span>`}</div>
    ${msg}
    ${(!res.perfect) ? `
      <div class="reveal show">
        <div class="lbl">${t("Correction")}</div>
        <div class="es">${escapeHtml(s.es[res.refIndex||0])}</div>
        ${s.tip?`<div class="tip">${escapeHtml(s.tip)}</div>`:""}
      </div>` : `
      <div class="reveal show" style="background:var(--green-soft)">
        ${res.typos.length?`<div class="es" style="font-size:16px">${escapeHtml(s.es[res.refIndex||0])}</div>`:""}
        ${s.tip?`<div class="tip" style="color:var(--green)">${escapeHtml(s.tip)}</div>`:""}
      </div>`}
    <div class="btnrow">
      ${!res.perfect?`<button class="btn soft" id="retryBtn">${t("Réessayer")}</button>`:""}
    </div>
    <div class="btnrow">
      <button class="btn primary" id="nextBtn">${lastOne?t("Terminer le jour"):t("Phrase suivante")} →</button>
    </div>
  `;
  const retry = document.getElementById("retryBtn");
  if(retry) retry.onclick = ()=>{ box.classList.add("hidden"); document.getElementById("answer").focus(); };
  document.getElementById("nextBtn").onclick = ()=>nextEx();
  mirrorResult(box);

  if(res.perfect && first) toast(L.praise.sentence);
}

function prevEx(){
  if(!exHistory.length) return;
  exIndex = exHistory.pop();
  forceShow = true;
  renderToday();
}
function dayLabel(day){ return t("Jour {n}",{n:day.day}); }
function notesHTML(day){
  if(!day.notes) return "";
  return `<details class="card notes"><summary>${t("À retenir")} <span class="chip brand">${tn(day.notes.length,"{n} point","{n} points")}</span></summary>
    <ul>${day.notes.map(n=>`<li>${escapeHtml(n)}</li>`).join("")}</ul>
  </details>`;
}
function nextEx(){
  if(exIndex>=0) exHistory.push(exIndex);
  forceShow = false;
  exIndex = nextPending(currentDayData(), exIndex);
  renderToday();
  if(!document.body.classList.contains("typing")) window.scrollTo({top:0,behavior:"smooth"});
}

function changeDay(dir){
  const day = currentDayData();
  const maxDay = CURRICULUM[CURRICULUM.length-1].day;
  let target = day.day + dir;
  if(target<1) target=1;
  if(target>maxDay) target=maxDay;
  if(target===day.day) return;
  profile().day = target; save();
  exIndex = 0; resetExHistory();
  renderToday();
}
function highestUnlockedDay(){
  let h=1;
  CURRICULUM.forEach(d=>{ if(dayCompleted(d.day)) h=Math.max(h,d.day+1); });
  return Math.min(h, CURRICULUM[CURRICULUM.length-1].day);
}

function celebrateHTML(day, rec){
  const maxDay = CURRICULUM[CURRICULUM.length-1].day;
  const hasNext = day.day<maxDay;
  const perfectCount = countIn(rec.first, day.sentences.length);
  return `
    <div class="dayhead">
      <div class="nav"><button class="iconbtn" id="prevDay">${chev("left")}</button></div>
      <div class="daytitle"><b>${dayLabel(day)} · ${day.theme}</b><small>${t("terminé")} ✓</small></div>
      <div class="nav"><button class="iconbtn" id="nextDay" ${hasNext?"":"disabled"}>${chev("right")}</button></div>
    </div>
    <div class="card celebrate">
      <h3>${t("Jour {n} terminé !",{n:day.day})}</h3>
      <p>${t("{a}/{b} phrases justes dès le premier essai.",{a:perfectCount,b:day.sentences.length})} ${hasNext?"":t("Tu as fini le parcours actuel.")+" "+L.praise.end}</p>
      <div class="btnrow" style="max-width:340px;margin:0 auto">
        <button class="btn ghost" id="reviewBtn">${t("Refaire ce jour")}</button>
        ${hasNext?`<button class="btn primary" id="continueBtn">${t("Continuer")} →</button>`:""}
      </div>
    </div>
  `;
}
function bindCelebrate(){
  const day = currentDayData();
  document.getElementById("prevDay").onclick=()=>changeDay(-1);
  const nd=document.getElementById("nextDay"); if(nd) nd.onclick=()=>changeDay(1);
  const rb=document.getElementById("reviewBtn");
  if(rb) rb.onclick=()=>{
    const rec=dayRec(day.day); if(rec){ rec.cleared={}; rec.answered={}; } save();
    exIndex=0; resetExHistory(); renderToday(); window.scrollTo({top:0,behavior:"smooth"});
  };
  const cb=document.getElementById("continueBtn");
  if(cb) cb.onclick=()=>{ profile().day=day.day+1; save(); exIndex=0; resetExHistory(); renderToday(); window.scrollTo({top:0,behavior:"smooth"}); };
}

/* ============================================================
   JOURNAL D'ERREURS (révision persistante)
   Chaque erreur reste jusqu'à ce qu'elle soit refaite juste.
   ============================================================ */
let reviewActive = false;
let reviewCurrent = null;

function mistakes(){ if(!profile().mistakes) profile().mistakes=[]; return profile().mistakes; }
function pendingCount(){ return mistakes().length; }
function logMistake(m){
  const l=mistakes(); const e=l.find(x=>x.k===m.k);
  if(e){ e.errors=(e.errors||1)+1; if(m.last) e.last=m.last; } else { m.errors=1; l.push(m); }
  save();
}
// Une erreur déjà notée suit les corrections du cours (question reformulée, réponses ajoutées)
function freshMistake(m){
  const p=m.k.split("|");
  if(m.type==="t"){ const d=CURRICULUM.find(x=>x.day===Number(p[1])), s=d && d.sentences[Number(p[2])]; if(s) Object.assign(m,{ fr:s.fr, es:s.es, tip:s.tip, tense:s.tense }); }
  if(m.type==="v" && p[1]!=="num"){ const l=LEXIQUE.find(x=>x.id===p[1]), w=l && l.words.find(x=>x.es===p[2]); if(w) Object.assign(m,{ fr:w.fr, es:[w.es].concat(w.alt||[]) }); }
  return m;
}
function resolveMistake(k){
  const p=k.split("|");
  if(p[0]==="t"){ const d=CURRICULUM.find(x=>x.day===Number(p[1])); if(d){ const r=dayRec(d.day,true); r.cleared[Number(p[2])]=true; } }
  const l=mistakes(); const i=l.findIndex(x=>x.k===k); if(i>=0){ l.splice(i,1); save(); } }
function bumpMistake(k){ const e=mistakes().find(x=>x.k===k); if(e){ e.errors=(e.errors||1)+1; save(); } }
function moveToEnd(k){ const l=mistakes(); const i=l.findIndex(x=>x.k===k); if(i>=0){ const [m]=l.splice(i,1); l.push(m); save(); } }

function reviewBannerHTML(){
  const p=pendingCount(); if(!p) return "";
  return `<button class="review" id="reviewBanner"><b>${tn(p,"{n} erreur à revoir","{n} erreurs à revoir")}</b><span>${t("Réviser")} →</span></button>`;
}
function bindReviewBanner(){ const b=document.getElementById("reviewBanner"); if(b) b.onclick=startReview; }

function startReview(){ reviewActive=true; reviewCurrent=null; renderReview(); window.scrollTo({top:0}); }
function exitReview(){ reviewActive=false; renderToday(); window.scrollTo({top:0}); }

function renderReview(){
  const el=document.getElementById("view-today");
  const list=mistakes();
  if(!reviewCurrent || !list.find(m=>m.k===reviewCurrent.k)) reviewCurrent=list[0]||null;

  if(!reviewCurrent){
    exitTyping();
    el.innerHTML=`<div class="card celebrate">
      <h3>${t("Aucune erreur à revoir !")}</h3>
      <div class="btnrow" style="max-width:320px;margin:0 auto"><button class="btn primary" id="revExit">${t("Revenir au jour")} →</button></div></div>`;
    document.getElementById("revExit").onclick=exitReview; return;
  }

  const it=freshMistake(reviewCurrent), remaining=list.length;
  let card;
  if(it.type==="v"){
    card=`<div class="ex-count"><span>${t("Révision · {n} en attente",{n:remaining})}</span><span class="chip blue">${escapeHtml(t(it.tense||"lexique"))}</span></div>
      <div class="prompt-label">${it.tense==="nombre"?t("Écris ce nombre en {l}"):t("Comment dit-on en {l} ?")}</div><div class="prompt">${escapeHtml(it.fr)}</div>
      <textarea class="answer" id="revAnswer" placeholder="${t("Ta réponse…")}" autocomplete="off" autocapitalize="off" spellcheck="false" rows="1" autocorrect="off" enterkeyhint="send"></textarea>`;
  } else if(it.type==="t"){
    card=`<div class="ex-count"><span>${t("Révision · {n} en attente",{n:remaining})}</span><span class="chip ${tenseChip(it.tense||"")}">${it.tense||t("phrase")}</span></div>
      <div class="prompt-label">${t("Traduis en {l}")}</div><div class="prompt">${escapeHtml(it.fr)}</div>
      <textarea class="answer" id="revAnswer" rows="2" placeholder="${t("Ta traduction…")}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send"></textarea>`;
  } else {
    card=`<div class="ex-count"><span>${t("Révision · {n} en attente",{n:remaining})}</span><span class="chip ${tenseChip(it.tenseLabel)}">${it.tenseLabel}</span></div>
      <div class="prompt-label">${t("Conjugue ce verbe")}</div>
      <div class="prompt" style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap"><span>${it.inf}</span><span style="font-size:14px;font-weight:600;color:var(--muted)">${it.frVerb||""}</span></div>
      <div style="font-size:17px;margin:-6px 0 16px"><b style="color:var(--brand)">${CONJ.PRONOUNS[it.person]}</b> <span style="color:var(--muted)">· ${it.tenseLabel.toLowerCase()}</span></div>
      <textarea class="answer" id="revAnswer" placeholder="${t("Forme conjuguée…")}" autocomplete="off" autocapitalize="off" spellcheck="false" rows="1" autocorrect="off" enterkeyhint="send"></textarea>`;
  }
  el.innerHTML=`
    <div class="dayhead">
      <div class="nav"><button class="iconbtn" id="revBack">${chev("left")}</button></div>
      <div class="daytitle"><b>${t("Révision des erreurs")}</b><small>${t("{n} à corriger",{n:remaining})}</small></div>
      <div class="nav" style="width:38px"></div>
    </div>
    <div class="card">${card}
      <div class="accents" id="revAccents"></div>
      <div class="btnrow mainrow"><button class="btn soft" id="revSkip">${t("Passer")}</button><button class="btn primary" id="revCheck">${t("Vérifier")}</button></div>
      <div class="result hidden" id="revResult"></div>
    </div>`;
  buildAccentBar("revAccents","revAnswer");
  document.getElementById("revBack").onclick=exitReview;
  document.getElementById("revCheck").onclick=doReviewCheck;
  document.getElementById("revSkip").onclick=()=>{ moveToEnd(it.k); reviewCurrent=null; renderReview(); window.scrollTo({top:0}); };
  const inp=document.getElementById("revAnswer"); keepFocus(inp);
  inp.addEventListener("keydown", enterMain);
}

function doReviewCheck(){
  const it=reviewCurrent;
  const val=document.getElementById("revAnswer").value.trim();
  if(!val){ toast(t("Écris une réponse")); return; }
  const box=document.getElementById("revResult"); box.classList.remove("hidden");

  if(it.type==="v"){
    const w={ es:it.es[0], alt:it.es.slice(1) };
    const r=lexCheck(val, w);
    if(r==="ok"){
      resolveMistake(it.k);
      box.innerHTML=`<div class="verdict"><span class="badge" style="background:var(--green)">✓</span> ${t("Corrigé !")} <span style="color:var(--green)">${escapeHtml(w.es)}</span></div>
        <div class="btnrow"><button class="btn primary" id="revNext">${t("Continuer")} →</button></div>`;
      toast(t("Erreur corrigée"));
    } else {
      bumpMistake(it.k); moveToEnd(it.k);
      box.innerHTML=`<div class="verdict"><span class="badge" style="background:var(--amber)">${r==="accent"?"~":"!"}</span> ${r==="accent"?t("Presque ! Juste un accent."):t("Pas encore juste.")}</div>
        <div class="yourline"><span class="w bad">${escapeHtml(val)}</span></div>
        <div class="reveal show" style="background:var(--amber-soft)"><div class="lbl" style="color:var(--amber-ink)">${t("La bonne réponse")}</div><div class="es" style="color:var(--amber-ink)">${escapeHtml(w.es)}</div></div>
        <div class="btnrow"><button class="btn primary" id="revNext">${t("Suivant")} →</button></div>`;
    }
  } else if(it.type==="t"){
    const res=evaluate(val, it.es); updateVocab(res);
    const yourHtml=userLineHTML(res);
    if(res.perfect){
      resolveMistake(it.k);
      box.innerHTML=`<div class="verdict"><span class="badge" style="background:var(--green)">✓</span> ${t("Corrigé !")} ${t("Erreur retirée du journal.")}</div>
        <div class="yourline">${yourHtml}</div>${typoHTML(res)}
        <div class="btnrow"><button class="btn primary" id="revNext">${t("Continuer")} →</button></div>`;
      toast(t("Erreur corrigée"));
    } else {
      bumpMistake(it.k); moveToEnd(it.k); it.last=val; save();
      const near=res.nearPairs.length, extra=res.userMark.filter(x=>!x).length-near, miss=res.missing.length;
      let parts=[]; if(near)parts.push(tn(near,"{n} faute d'orthographe","{n} fautes d'orthographe")); if(extra)parts.push(tn(extra,"{n} mot en trop","{n} mots en trop")); if(miss)parts.push(tn(miss,"{n} mot manquant","{n} mots manquants"));
      const why=whyWrong(res); if(why.full) parts=[];
      box.innerHTML=`<div class="verdict"><span class="badge" style="background:var(--amber)">!</span> <span>${t("Pas encore")} · ${why.txt}</span></div>
        <div class="yourline">${yourHtml||`<span class="hint-msg">${t("(vide)")}</span>`}</div>
        <div class="hint-msg miss-msg">${parts.join(" · ")}</div>
        <div class="reveal show"><div class="lbl">${t("Correction")}</div><div class="es">${escapeHtml(it.es[res.refIndex||0])}</div>${it.tip?`<div class="tip">${escapeHtml(it.tip)}</div>`:""}</div>
        <div class="btnrow"><button class="btn primary" id="revNext">${t("Suivant")} →</button></div>`;
    }
  } else {
    const expected=conjExpected({inf:it.inf,tenseKey:it.tenseKey,person:it.person});
    const exact=conjOk(val, expected);
    const accentOnly=!exact && conjAccent(val, expected);
    if(exact){
      resolveMistake(it.k);
      box.innerHTML=`<div class="verdict"><span class="badge" style="background:var(--green)">✓</span> ${t("Corrigé !")} <span style="color:var(--green)">${escapeHtml(expected)}</span></div>
        <div class="btnrow"><button class="btn primary" id="revNext">${t("Continuer")} →</button></div>`;
      toast(t("Erreur corrigée"));
    } else {
      bumpMistake(it.k); moveToEnd(it.k);
      const amb=accentOnly?t("Presque ! Juste un accent."):t("Pas encore juste.");
      box.innerHTML=`<div class="verdict"><span class="badge" style="background:var(--amber)">${accentOnly?"~":"!"}</span> ${amb}</div>
        <div class="yourline"><span class="w bad">${escapeHtml(val)}</span></div>
        <div class="reveal show" style="background:var(--amber-soft)"><div class="lbl" style="color:var(--amber-ink)">${t("La bonne forme")}</div><div class="es" style="color:var(--amber-ink)">${escapeHtml(expected)}</div><div class="tip" style="color:var(--amber-ink)">${escapeHtml(it.inf)} · ${escapeHtml(CONJ.PRONOUNS[it.person])} · ${escapeHtml(it.tenseLabel.toLowerCase())}</div></div>
        <div class="btnrow"><button class="btn primary" id="revNext">${t("Suivant")} →</button></div>`;
    }
  }
  document.getElementById("revNext").onclick=()=>{ reviewCurrent=null; renderReview(); if(!document.body.classList.contains("typing")) window.scrollTo({top:0,behavior:"smooth"}); };
  mirrorResult(box);
}

/* ============================================================
   RENDU — PARCOURS (liste des jours)
   ============================================================ */
function renderDays(){
  const el = document.getElementById("view-days");
  const steps = CURRICULUM.map(d=>{
    const rec = profile().done[d.day], started = rec && Object.keys(rec.answered||{}).length>0;
    return { day:d.day, theme:d.theme, tense:d.tense, level:d.level, done:dayCompleted(d.day), score: started ? dayScore(d.day)+"/"+d.sentences.length : "" };
  });
  const doneTotal = steps.filter(s=>s.done).length;
  el.innerHTML = `
    <div class="pagehead"><h2>${t("Ton parcours")}</h2><span>${doneTotal}/${steps.length}</span></div>
    <div class="progresswrap"><div class="bar"><i style="width:${Math.round(doneTotal/steps.length*100)}%"></i></div></div>
    ${courseMap(steps, profile().day, current)}
    ${offlineCardHTML()}`;
  bindOfflineCard();
  el.querySelectorAll(".mstep").forEach(b=>{
    b.onclick=()=>{ profile().day=parseInt(b.dataset.day); save(); exIndex=0; switchTab("today"); };
  });
}

/* ============================================================
   RENDU — VOCABULAIRE
   ============================================================ */
let vocabFilter="lexique";
function renderVocab(){
  const el = document.getElementById("view-vocab");
  if(vocabFilter==="lexique"){ renderLexique(); return; }
  const v = profile().vocab;
  const entries = Object.values(v);
  const acquis = entries.filter(r=>wordStatus(r)==="acquis");
  const revoir = entries.filter(r=>wordStatus(r)==="revoir");
  const list = vocabFilter==="acquis"?acquis:revoir;
  list.sort((a,b)=> vocabFilter==="acquis" ? b.ok-a.ok : b.ko-a.ko );

  const cards = list.length? list.map(r=>`
    <div class="word">
      <b>${escapeHtml(r.es)}</b>
      <small>${vocabFilter==="acquis"?"✓ "+t("{n} fois juste",{n:r.ok}):tn(r.ko,"{n} erreur","{n} erreurs")+" · "+t("{n} juste",{n:r.ok})}</small>
    </div>`).join("")
    : `<div class="empty">${vocabFilter==="acquis"?t("Aucun mot acquis pour l'instant. Réponds juste 2 fois à un mot pour le valider !"):t("Rien à revoir. Continue comme ça !")}</div>`;

  el.innerHTML = `
    <div class="vhead">
      <div class="vstat g"><div class="n">${acquis.length}</div><small>${t("Mots acquis")}</small></div>
      <div class="vstat a"><div class="n">${revoir.length}</div><small>${t("À revoir")}</small></div>
    </div>
    ${vocabSegHTML()}
    <div class="words">${cards}</div>
  `;
  bindVocabSeg(el);
}
function vocabSegHTML(){
  return `<div class="seg">
      <button class="${vocabFilter==="lexique"?"on":""}" data-f="lexique">${t("Lexique")}</button>
      <button class="${vocabFilter==="revoir"?"on":""}" data-f="revoir">${t("À revoir")}</button>
      <button class="${vocabFilter==="acquis"?"on":""}" data-f="acquis">${t("Acquis")}</button>
    </div>`;
}
function bindVocabSeg(el){
  el.querySelectorAll(".seg button").forEach(b=> b.onclick=()=>{ vocabFilter=b.dataset.f; lexCurrent=null; renderVocab(); });
}

/* ============================================================
   LEXIQUE DES COURS (flashcards FR → ES) + NOMBRES
   ============================================================ */
let lexSet = "all";       // "all" | id de cours | "num"
let lexCurrent = null;    // carte en cours
function lexStore(){ if(!profile().lex) profile().lex={}; return profile().lex; }
function lexWords(){
  const sets = lexSet==="all" ? LEXIQUE : LEXIQUE.filter(l=>l.id===lexSet);
  const out = [];
  sets.forEach(l=> l.words.forEach(w=> out.push(Object.assign({ set:l.id }, w))));
  return out;
}
function lexKey(w){ return "v|"+w.set+"|"+w.es; }
function lexMastered(){
  const s=lexStore(); let n=0;
  lexWords().forEach(w=>{ const r=s[lexKey(w)]; if(r && r.ok>=ACQUIRE_AT && r.ok>r.ko) n++; });
  return n;
}
function newLexCard(){
  if(lexSet==="num"){
    const x=Math.random();
    const n = x<.5 ? 1+randInt(100) : x<.8 ? 100+randInt(900) : 1000+randInt(1100);
    const main = L.num(n);
    lexCurrent = { set:"num", fr:String(n), es:main, alt:[...new Set(L.numAlt(main))].filter(x=>x!==main) };
    return;
  }
  const words = lexWords(), s = lexStore();
  // priorité aux mots jamais vus ou ratés
  const score = w=>{ const r=s[lexKey(w)]; return r ? r.ok - r.ko*2 + Math.random()*1.5 : -1 + Math.random(); };
  const sorted = words.filter(w=>!lexCurrent || lexKey(w)!==lexKey(lexCurrent)).sort((a,b)=>score(a)-score(b));
  lexCurrent = sorted[randInt(Math.min(6, sorted.length))] || words[0];
}
function lexNorm(x){ return L.prep(x).replace(/[¿?¡!.,;:"«»-]/g," ").replace(/\s+/g," ").trim(); }
const dropArticle = L.dropArticle;
function lexCheck(val, w){
  const cands = [w.es].concat(w.alt||[]).map(lexNorm);
  const v = lexNorm(val);
  const eq = (a,b)=> a===b || dropArticle(a)===dropArticle(b);
  if(cands.some(c=>eq(v,c) || (L.lexSound && eq(sound(v),sound(c))))) return "ok";
  if(cands.some(c=>eq(stripAccents(v),stripAccents(c)))) return "accent";
  return "ko";
}
function openLexique(setId){
  vocabFilter="lexique"; lexSet=setId; lexCurrent=null;
  switchTab("vocab");
}
function renderLexique(){
  const el = document.getElementById("view-vocab");
  if(!lexCurrent) newLexCard();
  const w = lexCurrent;
  const opts = `<option value="all" ${lexSet==="all"?"selected":""}>${t("Tous les thèmes ({n} mots)",{n:LEXIQUE.reduce((n,l)=>n+l.words.length,0)})}</option>`
    + LEXIQUE.map(l=>`<option value="${l.id}" ${lexSet===l.id?"selected":""}>${escapeHtml(l.label)} (${l.words.length})</option>`).join("")
    + `<option value="num" ${lexSet==="num"?"selected":""}>${t("Nombres (écris-les en lettres)")}</option>`;
  const total = lexSet==="num" ? 0 : lexWords().length;
  el.innerHTML = `
    ${vocabSegHTML()}
    <div style="margin-bottom:12px">
      <div class="prompt-label" style="margin-bottom:6px">${t("Lexique")}</div>
      <select id="lexSel" class="answer">${opts}</select>
    </div>
    <div class="card">
      <div class="ex-count">
        <span>${lexSet==="num" ? t("Nombres aléatoires") : t("{a}/{b} mots acquis",{a:lexMastered(),b:total})}</span>
        <span class="chip blue">${lexSet==="num"?t("chiffres → lettres"):BASE.toUpperCase()+" → "+LANG.toUpperCase()}</span>
      </div>
      <div class="prompt-label">${lexSet==="num"?t("Écris ce nombre en {l}"):t("Comment dit-on en {l} ?")}</div>
      <div class="prompt">${escapeHtml(w.fr)}</div>
      <textarea class="answer" id="lexAnswer" placeholder="${t("ex :")} ${lexSet==="num"?L.exNum:L.exWord}" autocomplete="off" autocapitalize="off" spellcheck="false" rows="1" autocorrect="off" enterkeyhint="send"></textarea>
      <div class="accents" id="lexAccents"></div>
      <div class="btnrow mainrow">
        <button class="btn soft" id="lexSkip">${t("Passer")}</button>
        <button class="btn primary" id="lexCheckBtn">${t("Vérifier")}</button>
      </div>
      <div class="result hidden" id="lexResult"></div>
    </div>
    <div class="empty" style="padding-top:22px;font-size:14px">${t(L.articleNote)}</div>`;
  bindVocabSeg(el);
  buildAccentBar("lexAccents","lexAnswer");
  document.getElementById("lexSel").onchange = e=>{ lexSet=e.target.value; lexCurrent=null; renderLexique(); };
  document.getElementById("lexSkip").onclick = ()=>{ newLexCard(); renderLexique(); };
  document.getElementById("lexCheckBtn").onclick = doLexCheck;
  const inp = document.getElementById("lexAnswer");
  keepFocus(inp);
  inp.addEventListener("keydown", enterMain);
}
function doLexCheck(){
  const w = lexCurrent;
  const val = document.getElementById("lexAnswer").value.trim();
  if(!val){ toast(t("Écris ta réponse d'abord")); return; }
  const r = lexCheck(val, w);
  const k = w.set==="num" ? "v|num|"+w.fr : lexKey(w);
  if(w.set!=="num"){
    const s = lexStore(); if(!s[k]) s[k]={ok:0,ko:0};
    if(r==="ok") s[k].ok++; else s[k].ko++;
  }
  if(r==="ok") resolveMistake(k);
  else logMistake({ type:"v", k, fr:w.fr, es:[w.es].concat(w.alt||[]), tense: w.set==="num"?"nombre":"lexique" });
  save();
  const box = document.getElementById("lexResult");
  box.classList.remove("hidden");
  const verdict = r==="ok"
    ? `<div class="verdict"><span class="badge" style="background:var(--green)">✓</span> ${L.praise.correct} <span style="color:var(--green)">${escapeHtml(w.es)}</span></div>`
    : r==="accent"
    ? `<div class="verdict"><span class="badge" style="background:var(--amber)">~</span> ${t("Presque ! Juste un accent.")}</div>`
    : `<div class="verdict"><span class="badge" style="background:var(--amber)">!</span> ${t("Pas tout à fait.")}</div>`;
  box.innerHTML = `${verdict}
    ${r!=="ok" ? `<div class="yourline"><span class="w bad">${escapeHtml(val)}</span></div>
      <div class="reveal show" style="background:var(--amber-soft)"><div class="lbl" style="color:var(--amber-ink)">${t("La bonne réponse")}</div><div class="es" style="color:var(--amber-ink)">${escapeHtml(w.es)}</div>${(w.alt&&w.alt.length)?`<div class="tip" style="color:var(--amber-ink)">${t("Aussi :")} ${escapeHtml(w.alt.join(", "))}</div>`:""}</div>` : ""}
    <div class="btnrow"><button class="btn primary" id="lexNext">${t("Mot suivant")} →</button></div>`;
  document.getElementById("lexNext").onclick = ()=>{ newLexCard(); renderLexique(); };
  mirrorResult(box);
  if(r==="ok") toast(L.praise.word);
}

/* ============================================================
   HORS-LIGNE (mode avion) — service worker + statut de synchro
   ============================================================ */
let swReady = false;
function offlineCardHTML(){
  const pending = Object.keys(readDirty()).length;
  const supported = "serviceWorker" in navigator;
  const status = swReady ? "" : !supported ? t("Ce navigateur ne gère pas le hors-ligne.")
    : t("Téléchargement des exercices en cours…");
  const sync = API===false ? t("Progression gardée sur cet appareil.")
    : isGuest() ? t("Invité : progression locale uniquement.")
    : !navigator.onLine ? t("Hors-ligne")+" · "+(pending ? t("{n} profil(s) à synchroniser au retour du réseau",{n:pending}) : t("tout est à jour"))
    : pending ? t("{n} profil(s) en attente de synchronisation",{n:pending}) : t("Progression synchronisée avec le serveur")+" ✓";
  return `<div class="card offline" id="offlineCard">
    <div style="flex:1;min-width:0"><b>${t("Mode avion")}</b>
      <small>${status}</small>
      <small id="syncBadge">${sync}</small></div>
    ${supported && !swReady ? `<button class="btn primary" id="dlBtn">${t("Télécharger")}</button>` : ""}
  </div>`;
}
function bindOfflineCard(){
  const b = document.getElementById("dlBtn");
  if(b) b.onclick = async ()=>{ b.disabled=true; b.textContent="…"; await registerSW(); if(activeTab==="days") renderDays(); };
}
function refreshSyncBadge(){
  if(activeTab==="days" && document.getElementById("offlineCard")){
    const card = document.getElementById("offlineCard");
    const tmp = document.createElement("div"); tmp.innerHTML = offlineCardHTML();
    card.replaceWith(tmp.firstElementChild); bindOfflineCard();
  }
}
window.addEventListener("offline", refreshSyncBadge);
async function registerSW(){
  if(!("serviceWorker" in navigator)) return;
  try{
    await navigator.serviceWorker.register("sw.js");
    await navigator.serviceWorker.ready;
    swReady = true;
  }catch(e){ console.warn("SW", e); }
  refreshSyncBadge();
}

/* ============================================================
   RENDU — CONJUGAISON
   ============================================================ */
let conjTense = "all";     // filtre de temps
let conjVerb = "all";      // "all" = aléatoire, sinon infinitif ciblé
let conjCurrent = null;    // défi en cours
let conjLastSeed = 0;
let verbMode = "train";    // "train" (entraînement) | "table" (tableaux)
let tableVerbIdx = 0;      // verbe affiché dans les tableaux

function conjKey(c){ return `${c.inf}|${c.tenseKey}|${c.person}`; }
function conjStore(){ if(!profile().conj) profile().conj={}; return profile().conj; }
function conjExpected(c){ const f=CONJ.forms(c.inf)[c.tenseKey]; return f ? f[c.person] : ""; }
const conjOk = L.conjOk;
// Même forme aux accents près : « presque » (jamais compté juste)
function conjAccent(val, expected){ return L.conjAccents && conjOk(stripAccents(val), expected, stripAccents); }
function conjMastered(){
  const s=conjStore(); let n=0;
  for(const k in s){ if(s[k].ok>=ACQUIRE_AT && s[k].ok>s[k].ko) n++; }
  return n;
}
function randInt(n){ return Math.floor(Math.random()*n); }

function newConjChallenge(){
  const pool = conjVerb==="all" ? CONJ.LIST : CONJ.LIST.filter(v=>v.inf===conjVerb);
  const verb = pool[randInt(pool.length)] || CONJ.LIST[randInt(CONJ.LIST.length)];
  let tenses = (conjTense==="all" ? CONJ.TENSES : CONJ.TENSES.filter(t=>t.key===conjTense))
    .filter(t=>CONJ.forms(verb.inf)[t.key]);   // pas de -ing pour les verbes d'état
  if(!tenses.length){ conjVerb="all"; return newConjChallenge(); }
  const tense = tenses[randInt(tenses.length)];
  const person = randInt(CONJ.PRONOUNS.length);
  const c = { inf:verb.inf, fr:verb.fr, irr:verb.irr, tenseKey:tense.key, tenseLabel:tense.label, person };
  // évite de retomber pile sur le même défi
  if(conjCurrent && conjKey(conjCurrent)===conjKey(c) && (conjTense==="all"||CONJ.TENSES.length>1)){ return newConjChallenge(); }
  conjCurrent = c;
}

function tenseThClass(label){
  const c=tenseChip(label);
  return c==="blue"?"t-blue":c==="green"?"t-green":c==="amber"?"t-amber":"t-brand";
}
function verbTableHTML(){
  const v = CONJ.LIST[tableVerbIdx];
  const forms = CONJ.forms(v.inf);
  const fr = CONJ.frForms(v.inf) || {};
  const cols = CONJ.TENSES.map(ts=>{
    if(!forms[ts.key]) return LANG!=="en" ? "" : `<div class="tcol"><span class="th ${tenseThClass(ts.label)}">${ts.label}</span><div class="tex"><div class="tex-fr">${t("Verbe d'état : pas de forme en -ing (on dit « I {a} », pas « I am {b}ing »).",{a:escapeHtml(forms.presente[0]),b:escapeHtml(v.inf)})}</div></div></div>`;
    const rows = CONJ.PRONOUNS.map((p,i)=>
      `<tr><td class="pr">${escapeHtml(p)}</td><td class="fm">${escapeHtml(forms[ts.key][i])}<span class="frr">${escapeHtml((fr[ts.key]||[])[i]||"")}</span></td></tr>`
    ).join("");
    const ex = CONJ.example(v.inf, ts.key);
    const exHtml = ex ? `<div class="tex"><div class="tex-es">${escapeHtml(ex.es)}</div>${ex.fr?`<div class="tex-fr">${escapeHtml(ex.fr)}</div>`:""}</div>` : "";
    return `<div class="tcol"><span class="th ${tenseThClass(ts.label)}">${ts.label}</span><table>${rows}</table>${exHtml}</div>`;
  }).join("");
  return `
    <div class="dayhead">
      <div class="nav"><button class="iconbtn" onclick="verbNav(-1)">${chev("left")}</button></div>
      <div class="daytitle"><b>${escapeHtml(v.inf)}</b><small>${escapeHtml(v.fr)} · ${tableVerbIdx+1}/${CONJ.LIST.length}</small></div>
      <div class="nav"><button class="iconbtn" onclick="verbNav(1)">${chev("right")}</button></div>
    </div>
    ${v.irr?`<div class="thint">${t("Verbe irrégulier")}</div>`:""}
    <div class="tscroll">${cols}</div>
  `;
}
function irregularHTML(){
  const rows = CONJ.LIST.filter(v=>v.irr).map(v=>{
    const f = CONJ.forms(v.inf);
    const past = f.preterito[0], pp = f.perfecto[0].replace(/^have /,"");
    return `<tr><td class="fm">${escapeHtml(v.inf)}</td><td>${escapeHtml(past)}</td><td>${escapeHtml(pp)}</td><td class="frr2">${escapeHtml(v.fr)}</td></tr>`;
  }).join("");
  return `
    <div class="card" style="padding:0;overflow-x:auto"><table class="irrt"><thead><tr><th>${t("Base")}</th><th>${t("Prétérit")}</th><th>${t("Participe")}</th><th>${t("Sens")}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
// Fonctions globales appelées par onclick inline (robuste, indépendant de querySelectorAll)
function setVerbMode(m){ verbMode=m; renderVerbs(m==="train"); window.scrollTo({top:0}); }
function verbNav(d){ tableVerbIdx=(tableVerbIdx+d+CONJ.LIST.length)%CONJ.LIST.length; renderVerbs(false); window.scrollTo({top:0}); }

function renderVerbs(reroll){
  const el = document.getElementById("view-verbs");
  const seg = `<div class="seg" id="verbSeg" style="margin-bottom:14px">
    <button class="${verbMode==="train"?"on":""}" onclick="setVerbMode('train')">${t("S'entraîner")}</button>
    <button class="${verbMode==="table"?"on":""}" onclick="setVerbMode('table')">${t("Tableaux")}</button>
    ${L.irregularTab?`<button class="${verbMode==="irr"?"on":""}" onclick="setVerbMode('irr')">${t("Irréguliers")}</button>`:""}</div>`;
  if(verbMode==="table"){ el.innerHTML = seg + verbTableHTML(); return; }
  if(verbMode==="irr"){ el.innerHTML = seg + irregularHTML(); return; }
  if(reroll || !conjCurrent) newConjChallenge();
  const c = conjCurrent;
  const chips = [{key:"all",label:t("Tous")}].concat(CONJ.TENSES).map(t=>
    `<button class="chip ${conjTense===t.key?"brand":"gray"}" data-t="${t.key}" style="">${t.label}</button>`
  ).join(" ");
  const verbOptions = `<option value="all">${t("Tous les verbes")}</option>` +
    CONJ.LIST.map(v=>`<option value="${v.inf}" ${conjVerb===v.inf?"selected":""}>${v.inf} · ${v.fr}${v.irr?" ("+t("irrégulier")+")":""}</option>`).join("");
  const pronoun = CONJ.PRONOUNS[c.person];
  const modeLabel = conjVerb==="all" ? t("Tous les verbes") : `${conjVerb}`;

  el.innerHTML = seg + `
    <div class="pagehead"><h2>${t("Conjugaison")}</h2><p>${modeLabel} · ${tn(conjMastered(),"{n} forme maîtrisée","{n} formes maîtrisées")}</p></div>

    <div style="margin-bottom:12px">
      <div class="prompt-label" style="margin-bottom:6px">${t("Verbe")}</div>
      <select id="conjVerbSel" class="answer">${verbOptions}</select>
    </div>

    <div class="prompt-label" style="margin-bottom:6px">${t("Temps")}</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px" id="conjFilter">${chips}</div>

    <div class="card">
      <div class="ex-count">
        <span>${c.irr?t("Verbe irrégulier"):t("Verbe régulier")}</span>
        <span class="chip ${tenseChip(c.tenseLabel)}">${c.tenseLabel}</span>
      </div>
      <div class="prompt-label">${t("Conjugue ce verbe")}</div>
      <div class="prompt" style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap">
        <span>${c.inf}</span>
        <small>${c.fr}</small>
      </div>
      <div style="font-size:17px;margin:-6px 0 16px"><b style="color:var(--brand)">${pronoun}</b> <span style="color:var(--muted)">· ${c.tenseLabel.toLowerCase()}</span></div>

      <textarea class="answer" id="conjAnswer" placeholder="${t("Écris la forme conjuguée…")}" autocomplete="off" autocapitalize="off" spellcheck="false" rows="1" autocorrect="off" enterkeyhint="send"></textarea>
      <div class="accents" id="conjAccents"></div>

      <div class="btnrow mainrow">
        <button class="btn soft" id="conjSkip">${t("Passer")}</button>
        <button class="btn primary" id="conjCheck">${t("Vérifier")}</button>
      </div>
      <div class="result hidden" id="conjResult"></div>
    </div>
  `;
  buildAccentBar("conjAccents","conjAnswer");
  document.getElementById("conjVerbSel").onchange = (e)=>{ conjVerb=e.target.value; renderVerbs(true); };
  document.getElementById("conjFilter").querySelectorAll("button").forEach(b=>
    b.onclick=()=>{ conjTense=b.dataset.t; renderVerbs(true); });
  document.getElementById("conjCheck").onclick = doConjCheck;
  document.getElementById("conjSkip").onclick = ()=>renderVerbs(true);
  const inp=document.getElementById("conjAnswer");
  keepFocus(inp);
  inp.addEventListener("keydown", enterMain);
}

function doConjCheck(){
  const c = conjCurrent;
  const val = document.getElementById("conjAnswer").value.trim();
  if(!val){ toast(t("Écris ta réponse d'abord")); return; }
  const expected = conjExpected(c);
  const exact = conjOk(val, expected);
  const accentOnly = !exact && conjAccent(val, expected);
  const ok = exact; // seul l'exact compte comme acquis

  const s = conjStore(); const k = conjKey(c);
  if(!s[k]) s[k]={ok:0,ko:0};
  if(ok) s[k].ok++; else s[k].ko++;
  save();

  // Journal d'erreurs : logue si faux, retire si corrigé
  const mk = "c|"+c.inf+"|"+c.tenseKey+"|"+c.person;
  if(exact) resolveMistake(mk);
  else logMistake({ type:"c", k:mk, inf:c.inf, frVerb:c.fr, tenseKey:c.tenseKey, tenseLabel:c.tenseLabel, person:c.person });

  const box = document.getElementById("conjResult");
  box.classList.remove("hidden");
  let verdict, body="";
  if(exact){
    verdict = `<div class="verdict"><span class="badge" style="background:var(--green)">✓</span> ${L.praise.correct} <span style="color:var(--green)">${escapeHtml(expected)}</span></div>`;
  } else if(accentOnly){
    verdict = `<div class="verdict"><span class="badge" style="background:var(--amber)">~</span> ${t("Presque ! Juste un accent.")}</div>`;
    body = `<div class="reveal show" style="background:var(--amber-soft)"><div class="lbl" style="color:var(--amber-ink)">${t("La bonne forme")}</div><div class="es" style="color:var(--amber-ink)">${escapeHtml(expected)}</div><div class="tip" style="color:var(--amber-ink)">${t("Tu as écrit « {a} », pense à l'accent.",{a:escapeHtml(val)})}</div></div>`;
  } else {
    verdict = `<div class="verdict"><span class="badge" style="background:var(--amber)">!</span> ${t("Pas tout à fait.")}</div>`;
    body = `<div class="reveal show"><div class="lbl">${t("La bonne forme")}</div><div class="es">${escapeHtml(expected)}</div><div class="tip">${escapeHtml(c.inf)} · ${escapeHtml(CONJ.PRONOUNS[c.person])} · ${escapeHtml(c.tenseLabel.toLowerCase())}</div></div>`;
  }
  box.innerHTML = `
    ${verdict}
    ${!exact ? `<div class="yourline"><span class="w bad">${escapeHtml(val)}</span></div>`:""}
    ${body}
    <div class="btnrow">
      <button class="btn primary" id="conjNext">${t("Verbe suivant")} →</button>
    </div>`;
  document.getElementById("conjNext").onclick=()=>{ renderVerbs(true); if(!document.body.classList.contains("typing")) window.scrollTo({top:0,behavior:"smooth"}); };
  mirrorResult(box);
  if(exact) toast(L.praise.verb);
}

/* ============================================================
   NAVIGATION / UTILITAIRES
   ============================================================ */
function switchTab(tab){
  exitTyping();
  activeTab=tab;
  document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
  document.getElementById("view-today").classList.toggle("hidden",tab!=="today");
  document.getElementById("view-days").classList.toggle("hidden",tab!=="days");
  document.getElementById("view-verbs").classList.toggle("hidden",tab!=="verbs");
  document.getElementById("view-vocab").classList.toggle("hidden",tab!=="vocab");
  if(tab==="today"){ reviewActive=false; exIndex=0; resetExHistory(); renderToday(); }
  if(tab==="days") renderDays();
  if(tab==="verbs") renderVerbs(false);
  if(tab==="vocab") renderVocab();
  window.scrollTo({top:0});
  const here = tab==="days" && document.querySelector(".mstep.cur");
  if(here && here.getBoundingClientRect().top > innerHeight*.6) here.scrollIntoView({block:"center"});   // on arrive sur l'étape en cours
}
document.querySelectorAll(".tab").forEach(t=> t.onclick=()=>switchTab(t.dataset.tab));

function chev(dir){
  return dir==="left"
   ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`
   : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>`;
}
function tenseChip(t){
  t = t || "";
  if(/passé|imparf|parfait|prétérit|perfect|past|used to|pasad|pretér|imperf|solía/i.test(t)) return "blue";
  if(/futur/i.test(t)) return "green";
  if(/condi/i.test(t)) return "amber";
  return "brand";
}
function escapeHtml(s){ return s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
let toastT;
function toast(msg){
  const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("show"),1800);
}
function buildAccentBar(barId="accents", inputId="answer"){
  const chars=L.chars;
  const bar=document.getElementById(barId);
  bar.innerHTML=chars.map(c=>`<button type="button" data-c="${c}">${c}</button>`).join("");
  bar.querySelectorAll("button").forEach(b=> b.onclick=()=>{
    const ta=document.getElementById(inputId);
    const p=ta.selectionStart||ta.value.length;
    ta.value=ta.value.slice(0,p)+b.dataset.c+ta.value.slice(p);
    ta.focus(); ta.selectionStart=ta.selectionEnd=p+1;
    ta.dispatchEvent(new Event("input"));
  });
}

/* ============================================================
   MODE SAISIE MOBILE (clavier ouvert)
   ============================================================ */
let typingT=null;
const isTyping = ()=>document.body.classList.contains("typing");
// Nouveau contenu : garde le clavier ouvert si on était en train de taper (même geste utilisateur)
function keepFocus(el){
  if(isTouch && !isTyping()) return;
  if(isTyping()){   // la carte doit être visible avant de pouvoir recevoir le focus
    clearTimeout(typingT);
    document.querySelectorAll(".active-card").forEach(c=>c.classList.remove("active-card"));
    const card = el.closest(".card"); if(card) card.classList.add("active-card");
  }
  el.focus({ preventScroll:true });
}
// Entrée = bouton de droite de la rangée principale (Vérifier, puis Suivante)
function enterMain(e){
  if(e.key!=="Enter" || e.shiftKey) return;
  e.preventDefault();
  const row = e.target.closest(".card").querySelector(".mainrow");
  if(row) row.querySelectorAll("button")[1].click();
}
// Après une vérification : la rangée principale reprend les actions du résultat, sans bouger
function mirrorResult(box){
  const card = box.closest(".card"), row = card && card.querySelector(".mainrow");
  if(!row) return;
  if(isTouch && !isTyping()){   // vérifié clavier fermé : même mise en page figée (phrase en haut, vérification en bas)
    document.querySelectorAll(".active-card").forEach(c=>c.classList.remove("active-card"));
    card.classList.add("active-card");
    document.body.classList.add("typing","kbclosed");
    fitTyping();
  }
  const [l, r] = row.querySelectorAll("button");
  const orig = { lt:l.textContent, lf:l.onclick, rt:r.textContent, rf:r.onclick };
  const btns = [...box.querySelectorAll(".btnrow button")];
  const next = btns.find(b=>b.classList.contains("primary"));
  const retry = btns.find(b=>b.id==="retryBtn");
  // la correction prend la place du champ ; il garde le focus (invisible), donc le clavier ne bouge pas
  const inp = card.querySelector("textarea.answer, input.answer"), val = inp.value;
  const lock = ()=>{ inp.value = val; };
  inp.addEventListener("input", lock);
  card.classList.add("checked");
  box.scrollTop = 0;
  if(next){ r.textContent = next.textContent; r.onclick = ()=>next.click(); }
  l.style.display = retry ? "" : "none";   // seul, « suivant » prend toute la largeur
  l.onclick = null;
  if(retry){
    l.textContent = t("Réessayer");
    l.onclick = ()=>{
      inp.removeEventListener("input", lock);
      card.classList.remove("checked");
      l.textContent = orig.lt; l.onclick = orig.lf;
      r.textContent = orig.rt; r.onclick = orig.rf;
      retry.click();
    };
  }
}
function fitTyping(){
  if(!isTyping()) return;
  const vv = window.visualViewport;
  let h = vv ? vv.height : window.innerHeight;
  if(document.body.classList.contains("kbclosed")) h -= document.getElementById("tabs").offsetHeight;
  const st = document.documentElement.style;
  st.setProperty("--vvh", Math.floor(h) + "px");
  st.setProperty("--vvtop", Math.max(0, Math.round(vv ? vv.offsetTop : 0)) + "px");
}
// Sortie du mode exercice (changement d'onglet, fin du jour…)
function exitTyping(){
  document.body.classList.remove("typing","kbclosed");
  document.querySelectorAll(".active-card").forEach(c=>c.classList.remove("active-card"));
  const a=document.activeElement; if(a && a.classList && a.classList.contains("answer")) a.blur();
}
document.addEventListener("focusin", e=>{
  const t=e.target;
  if(!isTouch || !t.classList || !t.classList.contains("answer") || t.tagName==="SELECT") return;
  clearTimeout(typingT);
  document.querySelectorAll(".active-card").forEach(c=>c.classList.remove("active-card"));
  const card=t.closest(".card"); if(!card) return;
  card.classList.add("active-card");
  document.body.classList.add("typing");
  document.body.classList.remove("kbclosed");
  window.scrollTo(0,0);
  fitTyping();
  [100,300,600,1000].forEach(ms=>setTimeout(fitTyping, ms));
});
document.addEventListener("focusout", ()=>{
  if(!isTyping()) return;
  clearTimeout(typingT);
  typingT=setTimeout(()=>{
    const a=document.activeElement;
    if(a && a.classList && a.classList.contains("answer") && a.tagName!=="SELECT") return;
    document.body.classList.add("kbclosed");   // clavier fermé : on garde la mise en page
    window.scrollTo(0,0);
    fitTyping();
    [100,300,600,1000].forEach(ms=>setTimeout(fitTyping, ms));
  }, 150);
});
if(window.visualViewport){
  window.visualViewport.addEventListener("resize", fitTyping);
  window.visualViewport.addEventListener("scroll", fitTyping);
}
// Boutons de la carte en cours : ne ferment pas le clavier
["pointerdown","mousedown"].forEach(ev=>document.addEventListener(ev, e=>{
  if(!e.target.closest) return;
  if(e.target.closest(".accents button") || (isTyping() && e.target.closest(".active-card button"))) e.preventDefault();
}));

/* ============================================================
   PROFILS
   ============================================================ */
function esc(s){ return String(s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function renderPicker(){
  const wrap=document.getElementById("profileCards");
  wrap.innerHTML=Object.entries(PROFILES).filter(([id])=>id!=="guest").map(([id,p])=>`
    <button class="pcard" data-id="${esc(id)}" title="${esc(p.fullName||p.name)}">
      <i class="tile">${faceSvg(id)}</i><b>${esc(p.name)}</b><span>${esc(p.sub)}</span>
    </button>`).join("") + `
    <button class="pcard new" id="newProfileBtn" type="button">
      <i class="tile"><svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><path d="M13 4v18M4 13h18"/></svg></i>
      <b>${t("Nouveau")}</b><span>${t("créer un profil")}</span>
    </button>`;
  wrap.querySelectorAll(".pcard[data-id]").forEach(b=> b.onclick=()=>selectProfile(b.dataset.id));
  document.getElementById("newProfileBtn").onclick=openNewForm;
  const g=document.getElementById("guestBtn");
  if(g) g.onclick=()=>selectProfile("guest");
}
function slugify(str){
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
}
function createLocalProfile(first, last){
  const list = readList().length ? readList() : DEFAULT_LIST.slice();
  const dup = list.find(m => m.firstName.toLowerCase()===first.toLowerCase() && (m.lastName||"").toLowerCase()===last.toLowerCase());
  if(dup) return dup;
  const base = slugify(first + (last ? "-"+last : "")) || "profil";
  let id = base, n = 2;
  while(list.some(m => m.id===id)) id = base + "-" + n++;
  const m = { id, firstName:first, lastName:last, color: PALETTE[list.length % PALETTE.length] };
  list.push(m);
  setProfileList(list);
  return m;
}
function openNewForm(){
  document.getElementById("profileCards").classList.add("hidden");
  document.getElementById("picker").classList.add("form-open");
  const f=document.getElementById("newForm");
  f.classList.remove("hidden"); f.reset();
  document.getElementById("nfErr").textContent="";
  document.getElementById("picker").scrollTo(0,0);
  setTimeout(()=>document.getElementById("nfFirst").focus(), 50);
}
function closeNewForm(){
  document.getElementById("newForm").classList.add("hidden");
  document.getElementById("picker").classList.remove("form-open");
  document.getElementById("profileCards").classList.remove("hidden");
}
// Quand le clavier s'ouvre (iOS ne redimensionne pas la page), on garde le champ actif visible
["nfFirst","nfLast"].forEach(id=>{
  document.getElementById(id).addEventListener("focus", ev=>{
    setTimeout(()=>{ try{ ev.target.scrollIntoView({ block:"center", behavior:"smooth" }); }catch(e){} }, 250);
  });
});
document.getElementById("nfCancel").onclick=closeNewForm;
document.getElementById("newForm").onsubmit=async (ev)=>{
  ev.preventDefault();
  const first=document.getElementById("nfFirst").value.trim();
  const last=document.getElementById("nfLast").value.trim();
  const err=document.getElementById("nfErr"); const btn=document.getElementById("nfSubmit");
  err.textContent="";
  if(first.length<2){ err.textContent=t("Le prénom doit faire au moins 2 caractères."); return; }
  btn.disabled=true;
  try{
    let created;
    if(API===false){
      created = createLocalProfile(first, last);           // hébergement statique : profil local à cet appareil
    }else{
      const r=await fetch("/api/profiles",{ method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ firstName:first, lastName:last }) });
      const j=await r.json().catch(()=>({}));
      if(r.status===409 && j.profile){ err.textContent=t("Ce profil existe déjà, ouverture..."); }
      else if(!r.ok){ throw new Error(j.error ? t(j.error) : t("Erreur serveur")+" ("+r.status+")"); }
      created = j.profile;
      await loadProfileList();
    }
    renderPicker();
    closeNewForm();
    selectProfile(created.id);
  }catch(e){
    err.textContent = navigator.onLine ? (e.message||t("Impossible de créer le profil.")) : t("Hors-ligne : impossible de créer un profil.");
  }finally{ btn.disabled=false; }
};
async function selectProfile(id){
  current=id;
  try{ localStorage.setItem(CUR_KEY, id); }catch(e){}
  // récupère la progression depuis le serveur (repli cache si hors-ligne)
  let data = await fetchProfileState(id);
  if(!data) data = blankProfile();
  if(!state.profiles) state.profiles={};
  state.profiles[id]=data;
  writeCache();
  document.getElementById("picker").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
  document.getElementById("tabs").classList.remove("hidden");
  const p=PROFILES[id];
  document.getElementById("whoName").textContent=p.name;
  document.getElementById("whoFace").innerHTML=faceSvg(id);
  exIndex=0; switchTab("today");
}
function openPicker(){
  if(current){ clearTimeout(saveTimer); pushState(); }   // flush le profil courant avant de switcher
  document.getElementById("app").classList.add("hidden");
  document.getElementById("tabs").classList.add("hidden");
  document.getElementById("picker").classList.remove("hidden");
}

/* ============================================================
   DÉMÉNAGEMENT here.now → serveur Hetzner
   ============================================================ */
const NEW_HOME = "https://aprende.77-42-35-123.sslip.io/";
function setupMoveCard(){
  if(!document.getElementById("moveCard") || API!==false || !/here\.now$/.test(location.hostname)) return;
  document.getElementById("moveCard").classList.remove("hidden");
  const btn=document.getElementById("moveBtn"), msg=document.getElementById("moveMsg");
  btn.onclick=async ()=>{
    btn.disabled=true; msg.textContent="Transfert en cours…";
    try{
      const cache=readCache(); delete cache.guest;
      const r=await fetch(NEW_HOME+"api/import",{ method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ profiles: readList().length?readList():DEFAULT_LIST, states: cache }) });
      if(!r.ok) throw new Error("HTTP "+r.status);
      const j=await r.json();
      msg.textContent=`✓ ${j.imported.length} profil(s) transféré(s). Ouverture…`;
      setTimeout(()=>{ location.href=NEW_HOME; }, 900);
    }catch(e){
      btn.disabled=false; msg.textContent="Échec du transfert ("+e.message+"). Vérifie ta connexion et réessaie.";
    }
  };
}

/* ============================================================
   INIT
   ============================================================ */
try{ current = localStorage.getItem(CUR_KEY); }catch(e){ current = null; }
(function(){   // profil transmis par le sélecteur de langue
  const p = new URLSearchParams(location.search).get("p");
  if(p){ current = p; history.replaceState(null, "", location.pathname); }
})();
(async ()=>{
  await loadProfileList();
  renderPicker();
  setupMoveCard();
  if(API===false && document.getElementById("moveCard") && /here\.now$/.test(location.hostname)) current = null;   // montre la carte de transfert
  if(current && PROFILES[current]) selectProfile(current);
  else current = null;
  flushDirty();
  // Mise en cache automatique de toute l'app pour le hors-ligne
  if("serviceWorker" in navigator){
    if(navigator.serviceWorker.controller){ swReady = true; }
    registerSW();
  }
})();
