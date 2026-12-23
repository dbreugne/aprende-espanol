# Aprende · français, espagnol, anglais (et portugais, chinois)

App perso pour apprendre une langue. Dans les Paramètres on choisit la **langue de base** (« Je parle ») et la
**langue apprise** (« J'apprends ») : français, espagnol et anglais dans tous les sens, plus le chinois depuis le français
et le portugais (du Portugal, formes du Brésil acceptées) depuis l'anglais.
Chaque combinaison garde sa propre progression ; choisir comme base la langue qu'on apprenait inverse les deux.

| Langue apprise | Dossier | Adresse |
|---|---|---|
| Espagnol (Aprende Español) | `public/` | `/` |
| Anglais (Learn English) | `public/en/` | `/en/` |
| Français (Apprends le français) | `public/fr/` | `/fr/` |
| Portugais (Aprenda português) | `public/pt/` | `/pt/` |
| Chinois (Xué Zhōngwén · 学中文) | `public/zh/` | `/zh/` |

- Profils partagés ; progression côté serveur : `dylan` (espagnol depuis le français), `en:dylan`, `zh:dylan`, puis `es-en:dylan` (espagnol depuis l'anglais), `en-es:`, `fr-en:`, `fr-es:`, `pt-en:`. **Ne jamais changer ces clés.**
- Parcours de 30 jours, erreurs reproposées jusqu'à être justes du premier coup, fautes de frappe en orange, lexique par thème, nombres, mode avion (un service worker par langue), saisie mobile figée.
- Espagnol, anglais : 84 verbes × 7 temps ; français : 82 verbes × 6 temps, accords du passé composé acceptés ; portugais : 87 verbes × 7 temps.
- Chinois : réponse en pinyin ou en caractères (tons facultatifs), grammaire + quiz, tons, 150 caractères, voix zh-CN. `public/zh/pinyin-pro.js` est une copie de [pinyin-pro](https://github.com/zh-lx/pinyin-pro) (MIT).

## Où est quoi

- `public/app.js` + `app.css` + `settings.js` : code commun (espagnol, anglais, français). Le chinois a sa page, avec les mêmes `app.css` et `settings.js`.
- `public/faces.js` : têtes des profils (`FACE_OF` = quel portrait pour qui). `public/map.js` : carte du parcours.
- `public/ui.js` : couples de langues, clés de progression, dictionnaire de l'interface (français → espagnol, anglais).
- `public/lang-xx.js` : ce qui dépend de la langue apprise (correction, nombres, accents, félicitations).
- `public/i18n/*.js`, `public/fr/verbs.js` et `public/pt/verbs.js` : **générés**, ne pas modifier à la main.
- `tools/i18n/*.json` : traductions des cours. Le français de `fr-course.json` est la source du cours de français.
- `tools/i18n/pt-course.txt` (phrases, syntaxe expliquée en tête) et `pt-words.mjs` (mots, verbes) : source du portugais. Les questions anglaises viennent du cours de français.

Après toute modification d'un cours (nouvelles phrases toujours **à la fin** d'un jour) :

```bash
node tools/i18n/dump.mjs             # liste à traduire dans tools/i18n/src/
node tools/i18n/check.mjs es-from-en # puis en-from-es, fr-course
node tools/i18n/build.mjs            # régénère public/i18n et public/fr/verbs.js
node tools/i18n/test.mjs             # corrige toutes les réponses des 7 couples
node tools/i18n/essai.mjs en-fr rep.tsv  # essaie des réponses d'élève (J1.10<TAB>réponse) et liste les refus
```

Puis augmenter `?v=` dans les pages, `ui.js` (packScript) et les `sw.js`, et le nom `CACHE` de chaque `sw.js`.

## Lancer

```bash
npm install && node server.js        # http://localhost:3000 (SQLite dans ./data)
# ou sans base (progression gardée sur l'appareil) :
cd public && python3 -m http.server 8080
```

`./deploy.sh` redéploie sur le serveur Hetzner (Docker + Caddy).
