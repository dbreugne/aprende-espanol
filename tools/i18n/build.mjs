// Génère public/i18n/<appris>-<base>.js et public/fr/verbs.js. Relancer après toute modification d'un cours :
//   node tools/i18n/build.mjs
import fs from 'node:fs'; import { ROOT, es, en } from './load.mjs';
import { ES_EN, EN_ES, MARK_EN, MARK_ES, ES_IRR, FR_SKIP, FR_OWN, FR_LEX } from './verbs.mjs';
const J = n => JSON.parse(fs.readFileSync(`${ROOT}/tools/i18n/${n}.json`, 'utf8'));
const out = (f, s) => { fs.mkdirSync(`${ROOT}/public/i18n`, { recursive: true }); fs.writeFileSync(`${ROOT}/public/${f}`, s); console.log(f, Math.round(s.length / 1024) + ' Ko'); };
const HEAD = '/* Généré par tools/i18n/build.mjs : ne pas modifier à la main. */\n';
const js = o => JSON.stringify(o);
const ES = es(), EN = en(), TENSES = ES.V.TENSES.map(t => t.key);
const noBefore = s => s.startsWith('I used to') ? s.replace(' before.', '.') : s;   // « used to » dit déjà « avant »
const must = (v, w) => { if (v == null) throw new Error('manque : ' + w); return v; };

/* ---------- anglais conjugué avec pronom ---------- */
['squeeze', 'lie', 'hate', 'fall over'].forEach(inf => EN.V.LIST.push({ inf, fr: '' }));
const PEN = ['I', 'you', 'he/she', 'we', 'you (pl.)', 'they'];
const withP = a => a.map((f, i) => PEN[i] + ' ' + f);
function enForms(v) {
  if (v === 'can') return { presente: withP(Array(6).fill('can')), preterito: withP(Array(6).fill('could')), perfecto: withP(EN.V.forms('be').perfecto.map(x => x + ' able to')),
    imperfecto: withP(Array(6).fill('could')), futuro: withP(Array(6).fill('will be able to')), condicional: withP(Array(6).fill('could')), gerundio: withP(EN.V.forms('be').perfecto.map(x => x + ' able to')) };
  const src = v === 'have to' ? 'have' : v, sfx = v === 'have to' ? ' to' : '', f = EN.V.forms(src), P = a => withP(a.map(x => x + sfx));
  return { presente: P(f.presente), preterito: P(f.preterito), perfecto: P(f.perfecto),
    imperfecto: v === 'be' ? P(f.preterito) : withP(Array(6).fill('used to ' + v)), futuro: P(f.futuro), condicional: P(f.condicional),
    gerundio: f.gerundio ? P(f.gerundio) : P(f.presente) };   // verbe d'état : « I know » traduit « estoy sabiendo »
}
/* ---------- espagnol conjugué ---------- */
Object.keys(ES_IRR).forEach(inf => ES.V.LIST.push({ inf, fr: '' }));
function esForms(inf) {
  const f = Object.assign({}, ES.V.forms(inf)), x = ES_IRR[inf] || {};
  if (x.presente) f.presente = x.presente; if (x.preterito) f.preterito = x.preterito;
  if (x.ger) f.gerundio = f.gerundio.map(g => g.split(' ')[0] + ' ' + x.ger);
  return f;
}
// L'imperfecto traduit le past continuous anglais : « I was eating » = « estaba comiendo »
const ESTABA = ['estaba', 'estabas', 'estaba', 'estábamos', 'estabais', 'estaban'];
const RP = ['me', 'te', 'se', 'nos', 'os', 'se'];
function esForEn(inf, state) {
  const f = esForms(inf);
  if (!state) f.imperfecto = f.gerundio.map((g, i) => (inf.endsWith('se') ? RP[i] + ' ' : '') + ESTABA[i] + ' ' + g.split(' ').pop());
  else f.imperfecto = null;
  return Object.fromEntries(TENSES.map(k => [k, k === 'gerundio' && state ? null : f[k]]));
}
const kindEs = inf => ES.V.example(inf, 'presente').es.startsWith('Hoy en día') ? 's' : 'a';
const kindEn = inf => { const e = EN.V.example(inf, 'presente').es; return /these days\.$/.test(e) ? 's' : /sometimes\.$/.test(e) ? 'x' : 'a'; };

function esFromEnVerbs() {
  const r = {};
  for (const v of ES.V.LIST.filter(v => !ES_IRR[v.inf])) {
    const [ev, g, c] = must(ES_EN[v.inf], 'verbe es ' + v.inf), f = enForms(ev), m = MARK_EN[kindEs(v.inf)];
    r[v.inf] = { g, f, x: Object.fromEntries(TENSES.map(k => [k, noBefore(`${f[k][0]} ${c} ${m[k]}.`)])) };
  }
  return r;
}
const cap = s => s[0].toUpperCase() + s.slice(1);
function esSentence(inf, key, c, kind, f) {
  if (!MARK_ES[kind][key] || !f[key]) return '';
  const k = kind === 's' && key === 'perfecto' ? 'presente' : key;   // « since 2020 » : présent en espagnol
  return `${MARK_ES[kind][key]} ${f[k][0]} ${c}.`;
}
const enList = EN.V.LIST.filter(v => EN_ES[v.inf]);
function enFromEsVerbs() {
  const r = {};
  for (const v of EN.V.LIST.filter(v => v.fr)) {
    const [sv, g, c] = must(EN_ES[v.inf], 'verbe en ' + v.inf), f = esForEn(sv, v.state), kind = kindEn(v.inf);
    r[v.inf] = { g, f, x: Object.fromEntries(TENSES.map(k => [k, esSentence(sv, k, c, kind, f)])) };
  }
  return r;
}
const pack = (name, verbs) => { const j = J(name); return HEAD + 'applyPack(' + js({ days: j.days.map(d => ({ theme: d.theme, notes: d.notes, s: d.s })), lex: j.lex.map(l => ({ label: l.label, words: l.words })), verbs }) + ');\n'; };
out('i18n/es-en.js', pack('es-from-en', esFromEnVerbs()));
out('i18n/en-es.js', pack('en-from-es', enFromEsVerbs()));

/* ============================================================ FRANÇAIS APPRIS */
const FR_T = [['presente', 'Present', 'Presente'], ['perfecto', 'Passé composé', 'Passé composé'], ['imperfecto', 'Imperfect', 'Imperfecto'], ['futuro', 'Future', 'Futuro'], ['condicional', 'Conditional', 'Condicional'], ['gerundio', 'Être en train de', 'Être en train de']];
const PFR = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];
const strip = (f, i) => { const m = i === 0 ? /^(je |j')/ : new RegExp('^' + PFR[i] + ' '); if (!m.test(f)) throw new Error('pronom ' + f); return f.replace(m, ''); };
const inf1 = v => FR_OWN[v.inf]?.inf || v.fr.replace(/ \(.*\)/, '');
const frVerbs = []; const seen = new Set();
for (const v of enList) { if (FR_SKIP.includes(v.inf)) continue; const inf = inf1(v); if (seen.has(inf)) continue; seen.add(inf); frVerbs.push(v); }
const REG = /^(.*)(er|ir)$/;
const isIrr = v => { const p = v._f.presente, inf = inf1(v).replace(/^(se |s')/, ''); const s = inf.slice(0, -2);
  const bare = p[0].replace(/^(me |m')/, ''); return !(inf.endsWith('er') && bare === s + 'e' && p[5].replace(/^(se |s')/, '') === s + 'ent') && !(inf === 'choisir'); };
const conj = {};
for (const v of frVerbs) {
  const F = EN.V.frForms(v.inf); v._f = FR_OWN[v.inf]?.forms || Object.fromEntries(FR_T.map(([k]) => [k, F[k].map(strip)]));
  // « avoir besoin » / « besoin de » : même forme partout
  if (inf1(v) === 'avoir besoin de') for (const k in v._f) v._f[k] = v._f[k].map(x => / de$/.test(x) ? x : x + ' de');
  conj[inf1(v)] = v._f;
}
// Exemples français : phrase française du cours d'anglais, temps communs aux deux
const frEx = v => Object.fromEntries(FR_T.map(([k]) => {
  let f = EN.V.example(v.inf, k); if (!f || !f.fr) return [k, ''];
  if (k === 'imperfecto') { const p = EN.V.example(v.inf, 'presente').fr.replace(/^[^,]+, /, ''), a = EN.V.frForms(v.inf); return [k, 'Avant, ' + p.replace(a.presente[0].replace(/ de$/, ''), a.imperfecto[0].replace(/ de$/, ''))]; }
  return [k, f.fr.replace('Depuis 2020, ', 'Depuis 2020, ')];
}));
const EXK = v => { const e = frEx(v); if (v.state) { e.imperfecto = 'Avant, ' + EN.V.example(v.inf, 'presente').fr.replace(/^[^,]+, /, '').replace(EN.V.frForms(v.inf).presente[0].replace(/ de$/, ''), EN.V.frForms(v.inf).imperfecto[0].replace(/ de$/, ''));
  const c = EN.V.example(v.inf, 'preterito').fr; e.perfecto = c; } return e; };
const FIX = v => x => { let s = x.replace('couvert bien', 'bien couvert').replace('de me couvrir bien', 'de bien me couvrir');
  if (v.inf === 'leave') s = s.replace("je m'en vais", 'je pars').replace("je m'en suis allé", 'je suis parti').replace("je m'en allais", 'je partais').replace("je m'en irai", 'je partirai').replace("je m'en irais", 'je partirais').replace("de m'en aller", 'de partir');
  return s; };
const exs = Object.fromEntries(frVerbs.map(v => [inf1(v), Object.fromEntries(Object.entries(EXK(v)).map(([k, x]) => [k, FIX(v)(x)]))]));
for (const [k, e] of Object.entries(exs.partir)) if (/m'en|partirais /.test(e) && k !== 'condicional') throw new Error('partir ' + e);
out('fr/verbs.js', `/* ============================================================
   APPRENDS LE FRANÇAIS — tableaux de conjugaison
   Généré par tools/i18n/build.mjs depuis les formes françaises du cours d'anglais : ne pas modifier à la main.
   ============================================================ */
const CONJ = (function(){
  const PRONOUNS = ["je", "tu", "il / elle", "nous", "vous", "ils / elles"];
  const TENSES = ${js(FR_T.map(([key, label]) => ({ key, label })))};
  const LIST = ${js(frVerbs.map(v => ({ inf: inf1(v), fr: '', irr: isIrr(v) })))};
  const FORMS = ${js(conj)};
  const EX = ${js(exs)};
  const forms = inf => FORMS[inf];
  const example = (inf, key) => EX[inf][key] ? { es: EX[inf][key], fr: "" } : null;
  return { PRONOUNS, TENSES, LIST, forms, frForms: () => null, example };
})();
`);

const TL = { en: { 'présent': 'present', 'passé composé': 'passé composé', 'imparfait': 'imperfect', 'plus-que-parfait': 'pluperfect', 'futur': 'future', 'futur proche': 'near future', 'impératif': 'imperative', 'conditionnel': 'conditional', 'conditionnel passé': 'past conditional', 'subjonctif': 'subjunctive', 'expression': 'phrase', 'mix': 'mixed' },
  es: { 'présent': 'presente', 'passé composé': 'passé composé', 'imparfait': 'imperfecto', 'plus-que-parfait': 'pluscuamperfecto', 'futur': 'futuro', 'futur proche': 'futuro próximo', 'impératif': 'imperativo', 'conditionnel': 'condicional', 'conditionnel passé': 'condicional compuesto', 'subjonctif': 'subjuntivo', 'expression': 'expresión', 'mix': 'mezcla' } };
const enEs = J('en-from-es'), LAB = { en: J('en-labels'), es: Object.fromEntries(enEs.lex.map(l => [l.id, l.label])) };
// « le jour / la journée » = deux réponses ; « grand (personne) » = « grand »
const answers = fr => fr.replace(/ ?\([^)]*\)/g, '').split(/\s*[\/,]\s*/).map(x => x.trim()).filter(Boolean);
function frCourse(base) {
  const used = new Set();
  const c = J('fr-course');
  const C = c.days.map((d, i) => ({ day: d.day, level: EN.C[i].level, theme: d.theme[base], tense: cap(must(TL[base][d.tense], 'temps ' + d.tense)), notes: d.notes[base],
    sentences: d.s.map(s => ({ fr: s[base], es: s.fr, tense: must(TL[base][s.t], 'temps ' + s.t), tip: s.tip[base] })) }));
  const L = EN.L.map((l, i) => { const seen = {}; const words = [];
    l.words.forEach((w, k) => { const [a, ...alt] = answers(w.fr), p = base === 'en' ? w.es : enEs.lex[i].words[k];
      const o = FR_LEX[l.id + ':' + w.es]; if (o) used.add(l.id + ':' + w.es);
      const word = { es: o?.a || a, fr: (o?.[base] || p).replace(/, GB\)|\(GB\)/, m => m[0] === ',' ? ')' : '').trim(), alt: o?.a ? [] : alt };
      if (o?.alt) word.alt = [...new Set(word.alt.concat(o.alt))];
      if (seen[word.es]) return; seen[word.es] = 1; words.push(word); });
    return { id: l.id, label: l.id === 'phrasal' && base === 'es' ? 'Verbos útiles' : must(LAB[base][l.id], 'thème ' + l.id), words }; });
  for (const k in FR_LEX) if (!used.has(k)) throw new Error('mot introuvable : ' + k);
  // deux mots français différents pour la même question : chacun accepte l'autre
  const by = {}; L.forEach(l => l.words.forEach(w => (by[w.fr.toLowerCase()] ??= []).push(w)));
  Object.values(by).forEach(ws => ws.length > 1 && ws.forEach(w => ws.forEach(o => { if (o !== w) w.alt = [...new Set(w.alt.concat(o.es, o.alt))].filter(x => x !== w.es); })));
  const V = {}; for (const v of frVerbs) {
    const [sv, g, comp] = EN_ES[v.inf], inf = inf1(v), kind = kindEn(v.inf);
    const f = base === 'en' ? enForms(v.inf) : esForms(sv), F = Object.fromEntries(FR_T.map(([k]) => [k, f[k === 'perfecto' ? 'preterito' : k]]));
    const x = {}; for (const [k] of FR_T) {
      const e = exs[inf][k]; if (!e) continue;
      const src = k === 'perfecto' && kind === 's' ? 'preterito' : k;
      if (base === 'en') { const c0 = EN.V.example(v.inf, 'presente').es.match(/^I (.*) (every day|these days|sometimes)\.$/)[1].slice(EN.V.forms(v.inf).presente[0].length + 1);
        x[k] = k === 'imperfecto' ? noBefore(`${f.imperfecto[0]} ${c0} before.`) : EN.V.example(v.inf, src).es; }
      else x[k] = k === 'imperfecto' ? `Antes ${f.imperfecto[0]} ${comp}.` : esSentence(sv, src, comp, kind, f);
    }
    V[inf] = { g: base === 'en' ? 'to ' + v.inf : g, f: F, x };
  }
  const labels = Object.fromEntries(FR_T.map(([k, a, b]) => [k, base === 'en' ? a : b]));
  out(`i18n/fr-${base}.js`, HEAD + `const CURRICULUM = ${js(C)};\nconst LEXIQUE = ${js(L)};\nCONJ.TENSES.forEach(x => { x.label = ${js(labels)}[x.key]; });\napplyPack({ verbs: ${js(V)} });\n`);
}
frCourse('en'); frCourse('es');
