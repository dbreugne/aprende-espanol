// Charge les cours (fichiers <script> du front) dans Node.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
export const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = f => fs.readFileSync(path.join(ROOT, 'public', f), 'utf8');
export const load = files => new Function(files.map(read).join('\n') + ';return {C:CURRICULUM,L:LEXIQUE,V:CONJ}')();
export const es = () => load(['verbs.js', 'curriculum.js', 'cours.js']);
export const en = () => load(['en/verbs.js', 'en/curriculum.js', 'en/lexique.js', 'en/cours.js']);
