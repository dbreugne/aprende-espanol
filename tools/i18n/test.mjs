// Vérifie tous les couples de langues :  node tools/i18n/test.mjs   (ou un seul couple : … test.mjs fr-en)
// Charge chaque page comme le navigateur (mêmes fichiers, même ordre) puis corrige toutes les réponses prévues.
import fs from 'node:fs'; import vm from 'node:vm'; import { ROOT } from './load.mjs';
const P = ROOT + '/public/', DIR = { es: '', en: 'en/', fr: 'fr/', pt: 'pt/' };
const app = ['app.js', 'settings.js'].map(f => fs.readFileSync(P + f, 'utf8')).join('\n');
let ko = 0; const err = (...a) => { ko++; if (ko < 80) console.log('  KO', ...a); };

export function page(learn, base) {
  const html = fs.readFileSync(P + DIR[learn] + 'index.html', 'utf8');
  const stub = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? [][Symbol.iterator].bind([]) : k === 'forEach' ? () => {} : k === 'length' ? 0 : stub, set: () => true, apply: () => stub });
  const store = { aprende_base: base }, files = [];
  const ctx = vm.createContext({ console, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, URL, URLSearchParams, encodeURIComponent, fetch: () => Promise.reject(new Error('hors ligne')),
    localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    navigator: { onLine: false }, location: { search: '', hostname: 'localhost', href: 'http://localhost/', replace() {}, reload() {} }, addEventListener() {}, matchMedia: () => stub,
    document: new Proxy({ write: s => files.push(...[...s.matchAll(/src="([^"?]+)/g)].map(m => m[1])) }, { get: (o, k) => k in o ? o[k] : stub, set: () => true }) });
  ctx.window = ctx; ctx.self = ctx;
  const run = f => vm.runInContext(fs.readFileSync(P + DIR[learn] + f, 'utf8'), ctx, { filename: f });
  for (const m of html.matchAll(/<script(?: src="([^"?]+)[^"]*")?>([^<]*)<\/script>/g)) {
    if (m[1]) run(m[1]); else vm.runInContext(m[2], ctx);
    while (files.length) run(files.shift());
  }
  return vm.runInContext('({LANG,BASE,C:CURRICULUM,LX:LEXIQUE,V:CONJ,L,I18N,t,evaluate,lexCheck,conjAccent,lexNorm})', ctx);
}

const keys = new Set();
for (const m of app.matchAll(/\bt\("((?:[^"\\]|\\.)*)"/g)) if (m[1] !== 'texte français') keys.add(JSON.parse('"' + m[1] + '"'));
for (const m of app.matchAll(/\btn\([^,]+,\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)"/g)) { keys.add(m[1]); keys.add(m[2]); }
for (const d of Object.values(DIR)) { const h = fs.readFileSync(P + d + 'index.html', 'utf8');
  for (const m of h.matchAll(/data-t(?:-label)?="([^"]+)"/g)) keys.add(m[1]);
  for (const m of h.matchAll(/data-t>([^<]+)</g)) keys.add(m[1].trim()); }
for (const l of ['es', 'en', 'fr', 'pt']) keys.add(fs.readFileSync(P + `lang-${l}.js`, 'utf8').match(/articleNote:"([^"]+)"/)[1]);

for (const [learn, base] of [['es', 'fr'], ['en', 'fr'], ['es', 'en'], ['en', 'es'], ['fr', 'en'], ['fr', 'es'], ['pt', 'en']]) {
  const id = learn + '-' + base; if (process.argv[2] && process.argv[2] !== id) continue; const p = page(learn, base); let n = 0, w = 0, f = 0;
  if (p.BASE !== base) err(id, 'base', p.BASE);
  if (p.C.length !== 30) err(id, p.C.length + ' jours');
  for (const k of keys) if (!p.I18N[k]) err('texte sans traduction :', k);
  if (base !== 'fr') for (const d of p.C) for (const x of [d.tense, ...d.sentences.map(s => s.tense)]) if (!x) err(id, 'temps', d.day);
  const by = {};
  for (const d of p.C) { if (!d.theme) err(id, 'thème', d.day);
    for (const s of d.sentences) { if (!s.fr || !s.es.length) err(id, 'vide', d.day, s.es[0]);
      (by[s.fr] ??= []).push(s.es[0]);
      for (const a of s.es) { n++; if (!p.evaluate(a, s.es).perfect) err(id, 'J' + d.day, 'refusé :', a);
        const nu = a.toLowerCase().replace(/'/g, '’').replace(/[¿?¡!.,;:«»]/g, ' '); if (!p.evaluate(nu, s.es).perfect) err(id, 'J' + d.day, 'refusé sans ponctuation :', nu); } } }
  for (const [q, a] of Object.entries(by)) if (new Set(a).size > 1) console.log('  même question, réponses différentes :', id, q, a.join(' / '));
  const lq = {};
  for (const l of p.LX) { if (!l.label) err(id, 'thème lexique', l.id); for (const x of l.words) { if (!x.fr) err(id, 'mot vide', x.es); (lq[x.fr] ??= []).push(x);
    for (const a of [x.es, ...(x.alt || [])]) { w++; if (p.lexCheck(a, x) !== 'ok') err(id, 'mot refusé', a); } } }
  for (const [q, ws] of Object.entries(lq)) for (const a of ws) for (const b of ws) if (p.lexCheck(b.es, a) !== 'ok') console.log('  mot ambigu :', id, q, a.es, '/', b.es);
  for (const v of p.V.LIST) { if (!v.fr) err(id, 'sens', v.inf); const F = p.V.forms(v.inf), T = p.V.frForms(v.inf);
    for (const { key, label } of p.V.TENSES) { if (!label) err(id, 'temps', key); if (!F[key]) continue;
      const e = p.V.example(v.inf, key); if (e && (!e.es || !e.fr)) err(id, 'exemple', v.inf, key, JSON.stringify(e));
      F[key].forEach((x, i) => { f++; if (!x || !T[key]?.[i]) err(id, 'forme', v.inf, key, i); if (!p.L.conjOk(x, x)) err(id, 'forme refusée', x); }); } }
  if (learn !== 'es') for (let i = 1; i < 9999; i += i < 1200 ? 1 : 97) { const x = p.L.num(i); if (!p.evaluate(String(i), [x]).perfect) { err(id, 'nombre', i, x); break; } }
  // une réponse fausse doit rester fausse
  for (const d of p.C) { const [a, b] = d.sentences; if (p.evaluate(b.es[0], a.es).perfect) err(id, 'faux accepté', b.es[0]); }
  console.log(id, n, 'réponses,', w, 'mots,', p.V.LIST.length, 'verbes,', f, 'formes');
}
console.log(ko ? ko + ' problèmes' : 'TOUT BON', '·', keys.size, 'textes traduits');
process.exitCode = ko ? 1 : 0;
