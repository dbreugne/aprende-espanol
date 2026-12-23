// Essaie des réponses d'élève comme le ferait l'app.
//   node tools/i18n/essai.mjs fr-en                 liste les questions (appris-base) : J<jour>.<n° à partir de 0>, V<thème>.<n°>
//   node tools/i18n/essai.mjs fr-en essais.tsv      une ligne = « J1.4<TAB>réponse » ou « V<thème>.3<TAB>réponse » ; affiche ce qui est REFUSÉ
import fs from 'node:fs';
const [id, file] = process.argv.slice(2); process.argv[2] = 'aucun';
const { page } = await import('./test.mjs'); process.exitCode = 0;
const [learn, base] = id.split('-'), p = page(learn, base);
const Q = {};
p.C.forEach(d => d.sentences.forEach((s, i) => { Q[`J${d.day}.${i}`] = s; }));
p.LX.forEach(l => l.words.forEach((w, i) => { Q[`V${l.id}.${i}`] = { ...w, lex: 1 }; }));
if (!file) for (const [k, s] of Object.entries(Q)) console.log([k, s.fr, s.lex ? [s.es, ...(s.alt || [])].join(' / ') : `${s.es.slice(0, 6).join(' / ')}${s.es.length > 6 ? ` … (${s.es.length})` : ''}`, s.tip || ''].join('\t'));
else { let n = 0, no = 0;
  for (const l of fs.readFileSync(file, 'utf8').split('\n')) { if (!l.trim()) continue; const [k, a] = l.split('\t'); if (!Q[k] || !a) { console.log('LIGNE ILLISIBLE', l); continue; } n++;
    const s = Q[k], ok = s.lex ? p.lexCheck(a, s) === 'ok' : p.evaluate(a, s.es).perfect;
    if (!ok) { no++; console.log(`REFUSÉ\t${k}\t${s.fr}\t${a}\t(affiché : ${s.lex ? s.es : s.es[0]})`); } }
  console.log(`${n} essais, ${no} refusés`); }
