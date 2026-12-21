// node tools/i18n/check.mjs es-from-en | en-from-es | fr-course : vérifie les fichiers de contenu
import fs from 'node:fs'; import { ROOT, es, en } from './load.mjs';
const name = process.argv[2], errs = [], E = m => errs.push(m);
const str = (v, w) => { if (typeof v !== 'string' || !v.trim()) E('vide: ' + w); else if (v.includes('—')) E('tiret long: ' + w); };
const j = JSON.parse(fs.readFileSync(`${ROOT}/tools/i18n/${name}.json`, 'utf8'));
if (name === 'fr-course') {
  if (j.days.length !== 30) E('30 jours attendus, ' + j.days.length);
  const ref = en();
  j.days.forEach((d, i) => { const w = 'jour ' + (i + 1); if (d.day !== i + 1) E('numéro ' + w);
    for (const b of ['en', 'es']) { str(d.theme[b], w + ' theme'); if (d.notes[b].length < 2) E(w + ' notes'); d.notes[b].forEach(x => str(x, w + ' note')); }
    if (d.notes.en.length !== d.notes.es.length) E(w + ' notes en/es');
    if (d.s.length !== ref.C[i].sentences.length) E(`${w}: ${d.s.length} phrases, ${ref.C[i].sentences.length} attendues`);
    d.s.forEach((s, k) => { const x = `${w} S${k}`; str(s.en, x + ' en'); str(s.es, x + ' es'); str(s.tip?.en, x + ' tip en'); str(s.tip?.es, x + ' tip es');
      if (!Array.isArray(s.fr) || !s.fr.length) E(x + ' fr'); else { s.fr.forEach(v => str(v, x + ' fr')); if (new Set(s.fr).size !== s.fr.length) E(x + ' doublon fr'); } }); });
} else {
  const c = name === 'es-from-en' ? es() : en();
  if (j.days.length !== c.C.length) E('jours ' + j.days.length);
  c.C.forEach((d, i) => { const t = j.days[i], w = 'jour ' + d.day; if (!t) return E('manque ' + w); str(t.theme, w + ' theme');
    if (t.notes.length !== (d.notes || []).length) E(`${w}: ${t.notes.length} notes, ${(d.notes || []).length} attendues`); t.notes.forEach(x => str(x, w + ' note'));
    if (t.s.length !== d.sentences.length) E(`${w}: ${t.s.length} phrases, ${d.sentences.length} attendues`);
    t.s.forEach((s, k) => { str(s[0], `${w} S${k}`); if (d.sentences[k]?.tip) str(s[1], `${w} S${k} tip`); }); });
  c.L.forEach((l, i) => { const t = j.lex[i]; if (!t || t.id !== l.id) return E('lexique ' + l.id); str(t.label, l.id);
    if (t.words.length !== l.words.length) E(`${l.id}: ${t.words.length} mots, ${l.words.length} attendus`); t.words.forEach((x, k) => str(x, l.id + ' ' + k)); });
}
console.log(errs.length ? errs.join('\n') : 'OK ' + name); process.exit(errs.length ? 1 : 0);
