// Écrit les textes à traduire dans src/ (référence de travail, un fichier par cours).
import fs from 'node:fs'; import { ROOT, es, en } from './load.mjs';
for (const [n, c] of [['es', es()], ['en', en()]]) {
  const o = c.C.map(d => `## JOUR ${d.day} | ${d.theme}\n` + (d.notes || []).map((x, i) => `N${i}: ${x}`).join('\n') + '\n' +
    d.sentences.map((s, i) => `S${i}: ${s.fr} || ${s.es[0]} || ${s.tip || ''}`).join('\n')).join('\n\n') +
    '\n\n' + c.L.map(l => `# LEX ${l.id} | ${l.label} | ${l.words.length} mots\n` + l.words.map((w, i) => `${i}: ${w.es} = ${w.fr}`).join('\n')).join('\n\n');
  fs.writeFileSync(`${ROOT}/tools/i18n/src/${n}.txt`, o); console.log(n, o.length);
}
