/* ============================================================
   LANGUES — langue de base (celle qu'on parle) et langue apprise.
   LANG est défini par la page (es à la racine, en/, fr/, zh/) ; BASE est choisi
   dans les paramètres et gardé sur l'appareil. Le chinois n'existe que depuis le français.
   t("texte français") rend le texte dans la langue de base (dictionnaire I18N ci-dessous).
   ============================================================ */
const LANG_KEY = "aprende_lang", BASE_KEY = "aprende_base";
const LANG_DIR = { es:"", en:"en/", fr:"fr/", zh:"zh/" };
const ROOT = LANG === "es" ? "" : "../";
const LANG_NAMES = {
  fr: { fr:"Français", es:"Espagnol", en:"Anglais", zh:"Chinois" },
  es: { fr:"Francés", es:"Español", en:"Inglés" },
  en: { fr:"French", es:"Spanish", en:"English" },
};
const LANG_OBJ = { fr: { es:"l'espagnol", en:"l'anglais", zh:"le chinois" }, es: { fr:"francés", en:"inglés" }, en: { fr:"French", es:"Spanish" } };
const canLearn = (learn, base) => learn !== base && !!LANG_NAMES[base] && !!LANG_NAMES[base][learn];

(function(){   // l'icône de l'app ouvre l'espagnol : on repart sur la dernière langue apprise
  try{ const l = localStorage.getItem(LANG_KEY); if(LANG === "es" && l && l !== "es" && l in LANG_DIR) location.replace(LANG_DIR[l] + location.search); }catch(e){}
})();
const BASE = (function(){
  let b = null; try{ b = localStorage.getItem(BASE_KEY); }catch(e){}
  return b && canLearn(LANG, b) ? b : LANG === "fr" ? "en" : "fr";
})();
try{ localStorage.setItem(LANG_KEY, LANG); localStorage.setItem(BASE_KEY, BASE); }catch(e){}

// Une progression par couple. Depuis le français : clés d'origine, à ne jamais changer.
function pairKeys(learn, base){
  if(base === "fr"){
    const p = { es:"aprende", en:"eng", zh:"xue" }[learn];
    return { cache:p+"_cache_v1", cur:p+"_current", dirty:p+"_dirty_v1", api: learn === "es" ? "/api/state/" : "/api/"+learn+"/state/" };
  }
  const p = "duo_"+learn+"_"+base;
  return { cache:p+"_cache_v1", cur:p+"_current", dirty:p+"_dirty_v1", api:"/api/"+learn+"-"+base+"/state/" };
}

const I18N = {
  // "français": ["español", "English"]
  "Invité": ["Invitado", "Guest"],
  "local, non synchronisé": ["local, sin sincronizar", "local, not synced"],
  "{n} phrases": ["{n} frases", "{n} sentences"],
  "{a}/{b} validées": ["{a}/{b} superadas", "{a}/{b} done"],
  "{n} à refaire": ["{n} por repetir", "{n} to redo"],
  "à refaire": ["por repetir", "to redo"],
  "déjà validée": ["ya superada", "already done"],
  "Phrase précédente": ["Frase anterior", "Previous sentence"],
  "Phrase {a} / {b}": ["Frase {a} / {b}", "Sentence {a} / {b}"],
  "Traduis en {l}": ["Traduce al {l}", "Translate into {l}"],
  "Écris ta traduction…": ["Escribe tu traducción…", "Write your translation…"],
  "Passer": ["Saltar", "Skip"],
  "Vérifier": ["Comprobar", "Check"],
  "Écris une réponse d'abord": ["Escribe primero una respuesta", "Write an answer first"],
  "Petite faute de frappe (en orange), pas à refaire :": ["Pequeña errata (en naranja), no hace falta repetir:", "Small typo (in orange), no need to redo:"],
  "Phrase validée.": ["Frase superada.", "Sentence done."],
  "Juste ! Elle reviendra plus tard : à valider du premier coup.": ["¡Bien! Volverá más tarde: hay que acertarla a la primera.", "Correct! It will come back later, to get right first time."],
  "{a}/{b} mots justes": ["{a}/{b} palabras correctas", "{a}/{b} words correct"],
  "elle reviendra plus tard": ["volverá más tarde", "it will come back later"],
  "pas encore": ["todavía no", "not yet"],
  "{n} mot mal écrit (surligné)": ["{n} palabra mal escrita (resaltada)", "{n} misspelt word (highlighted)"],
  "{n} mots mal écrits (surlignés)": ["{n} palabras mal escritas (resaltadas)", "{n} misspelt words (highlighted)"],
  "{n} mot en trop": ["{n} palabra de más", "{n} extra word"],
  "{n} mots en trop": ["{n} palabras de más", "{n} extra words"],
  "{n} mot manquant": ["falta {n} palabra", "{n} missing word"],
  "{n} mots manquants": ["faltan {n} palabras", "{n} missing words"],
  "Corrige ta réponse puis revérifie, ou regarde la correction.": ["Corrige tu respuesta y vuelve a comprobar, o mira la corrección.", "Fix your answer and check again, or see the correction."],
  "(vide)": ["(vacío)", "(empty)"],
  "Correction": ["Corrección", "Answer"],
  "Voir la correction": ["Ver la corrección", "See the answer"],
  "Réessayer": ["Reintentar", "Try again"],
  "Terminer le jour": ["Terminar el día", "Finish the day"],
  "Phrase suivante": ["Frase siguiente", "Next sentence"],
  "Jour {n}": ["Día {n}", "Day {n}"],
  "À retenir": ["Para recordar", "Key points"],
  "{n} point": ["{n} punto", "{n} point"],
  "{n} points": ["{n} puntos", "{n} points"],
  "terminé": ["terminado", "complete"],
  "Jour {n} terminé !": ["¡Día {n} terminado!", "Day {n} complete!"],
  "{a}/{b} phrases justes dès le premier essai.": ["{a}/{b} frases correctas al primer intento.", "{a}/{b} sentences right first time."],
  "Le jour suivant est débloqué.": ["El día siguiente está desbloqueado.", "The next day is unlocked."],
  "Tu as fini le parcours actuel.": ["Has terminado el curso actual.", "You have finished the current course."],
  "Refaire ce jour": ["Repetir este día", "Redo this day"],
  "Continuer": ["Continuar", "Continue"],
  "{n} erreur à revoir": ["{n} error por repasar", "{n} mistake to review"],
  "{n} erreurs à revoir": ["{n} errores por repasar", "{n} mistakes to review"],
  "Réviser": ["Repasar", "Review"],
  "Aucune erreur à revoir !": ["¡Ningún error por repasar!", "No mistakes to review!"],
  "Tout est corrigé. Ce journal se remplira automatiquement quand tu feras de nouvelles fautes, et chaque faute reviendra ici jusqu'à ce qu'elle soit juste.": ["Todo está corregido. Este diario se llenará solo cuando cometas nuevos errores, y cada error volverá aquí hasta que lo aciertes.", "All fixed. New mistakes will be added here automatically, and each one comes back until you get it right."],
  "Revenir au jour": ["Volver al día", "Back to the day"],
  "Révision · {n} en attente": ["Repaso · {n} pendientes", "Review · {n} left"],
  "lexique": ["léxico", "word list"],
  "nombre": ["número", "number"],
  "phrase": ["frase", "sentence"],
  "Écris ce nombre en {l}": ["Escribe este número en {l}", "Write this number in {l}"],
  "Comment dit-on en {l} ?": ["¿Cómo se dice en {l}?", "How do you say it in {l}?"],
  "Ta réponse…": ["Tu respuesta…", "Your answer…"],
  "Ta traduction…": ["Tu traducción…", "Your translation…"],
  "Conjugue ce verbe": ["Conjuga este verbo", "Conjugate this verb"],
  "Forme conjuguée…": ["Forma conjugada…", "Conjugated form…"],
  "Révision des erreurs": ["Repaso de errores", "Mistake review"],
  "{n} à corriger": ["{n} por corregir", "{n} to fix"],
  "Écris une réponse": ["Escribe una respuesta", "Write an answer"],
  "Corrigé !": ["¡Corregido!", "Fixed!"],
  "Erreur retirée du journal.": ["Error eliminado del diario.", "Mistake removed from the list."],
  "Erreur corrigée": ["Error corregido", "Mistake fixed"],
  "Presque ! Juste un accent.": ["¡Casi! Solo falta un acento.", "Almost! Just an accent."],
  "Pas encore juste.": ["Todavía no.", "Not right yet."],
  "La bonne réponse": ["La respuesta correcta", "The right answer"],
  "Suivant": ["Siguiente", "Next"],
  "{n} faute d'orthographe": ["{n} falta de ortografía", "{n} spelling mistake"],
  "{n} fautes d'orthographe": ["{n} faltas de ortografía", "{n} spelling mistakes"],
  "Pas encore": ["Todavía no", "Not yet"],
  "Elle restera dans le journal et reviendra.": ["Se quedará en el diario y volverá.", "It stays on the list and will come back."],
  "La bonne forme": ["La forma correcta", "The right form"],
  "ici": ["aquí", "here"],
  "Niveau {n}": ["Nivel {n}", "Level {n}"],
  "Ton parcours": ["Tu recorrido", "Your course"],
  "{a}/{b} jours terminés · navigue librement, saute ou reviens quand tu veux.": ["{a}/{b} días terminados · muévete con libertad, salta o vuelve cuando quieras.", "{a}/{b} days complete · move around freely, skip or come back any time."],
  "{n} fois juste": ["{n} veces bien", "right {n} times"],
  "{n} erreur": ["{n} error", "{n} mistake"],
  "{n} erreurs": ["{n} errores", "{n} mistakes"],
  "{n} juste": ["{n} bien", "{n} right"],
  "Aucun mot acquis pour l'instant. Réponds juste 2 fois à un mot pour le valider !": ["Ninguna palabra aprendida por ahora. Acierta una palabra 2 veces para superarla.", "No words learnt yet. Get a word right twice to master it."],
  "Rien à revoir. Continue comme ça !": ["Nada que repasar. ¡Sigue así!", "Nothing to review. Keep it up!"],
  "Mots acquis": ["Aprendidas", "Words learnt"],
  "À revoir": ["Por repasar", "To review"],
  "Un mot passe en « acquis » après {n} bonnes réponses.": ["Una palabra pasa a «aprendida» tras {n} respuestas correctas.", "A word counts as learnt after {n} right answers."],
  "Lexique": ["Léxico", "Word list"],
  "Acquis": ["Aprendidas", "Learnt"],
  "Tous les thèmes ({n} mots)": ["Todos los temas ({n} palabras)", "All topics ({n} words)"],
  "Nombres (écris-les en lettres)": ["Números (escríbelos en letras)", "Numbers (write them in words)"],
  "Nombres aléatoires": ["Números al azar", "Random numbers"],
  "{a}/{b} mots acquis": ["{a}/{b} palabras aprendidas", "{a}/{b} words learnt"],
  "chiffres → lettres": ["cifras → letras", "digits → words"],
  "ex :": ["ej.:", "e.g."],
  "Les mots ratés reviennent plus souvent.": ["Las palabras falladas vuelven más a menudo.", "Words you miss come back more often."],
  "L'article (el, la…) est facultatif.": ["El artículo (el, la…) es opcional.", "The article (el, la…) is optional."],
  "L'article (the, a) et le « to » des verbes sont facultatifs.": ["El artículo (the, a) y el «to» de los verbos son opcionales.", "The article (the, a) and the \"to\" of verbs are optional."],
  "L'article (le, la, un…) est facultatif.": ["El artículo (le, la, un…) es opcional.", "The article (le, la, un…) is optional."],
  "Aussi :": ["También:", "Also:"],
  "Mot suivant": ["Palabra siguiente", "Next word"],
  "Écris ta réponse d'abord": ["Escribe primero tu respuesta", "Write your answer first"],
  "Pas tout à fait.": ["No exactamente.", "Not quite."],
  "Ce navigateur ne gère pas le hors-ligne.": ["Este navegador no permite el modo sin conexión.", "This browser does not support offline mode."],
  "Tout est téléchargé : parcours, verbes et lexique marchent sans réseau.": ["Todo está descargado: el recorrido, los verbos y el léxico funcionan sin conexión.", "Everything is downloaded: course, verbs and word list work offline."],
  "Téléchargement des exercices en cours…": ["Descargando los ejercicios…", "Downloading the exercises…"],
  "Progression gardée sur cet appareil.": ["Progreso guardado en este dispositivo.", "Progress kept on this device."],
  "Invité : progression locale uniquement.": ["Invitado: progreso solo local.", "Guest: local progress only."],
  "Mode avion": ["Modo avión", "Airplane mode"],
  "Télécharger": ["Descargar", "Download"],
  "Hors-ligne": ["Sin conexión", "Offline"],
  "{n} profil(s) à synchroniser au retour du réseau": ["{n} perfil(es) por sincronizar cuando vuelva la conexión", "{n} profile(s) to sync when back online"],
  "tout est à jour": ["todo está al día", "all up to date"],
  "{n} profil(s) en attente de synchronisation": ["{n} perfil(es) pendientes de sincronizar", "{n} profile(s) waiting to sync"],
  "Progression synchronisée avec le serveur": ["Progreso sincronizado con el servidor", "Progress synced with the server"],
  "Verbe d'état : pas de forme en -ing (on dit « I {a} », pas « I am {b}ing »).": ["Verbo de estado: sin forma en -ing (se dice «I {a}», no «I am {b}ing»).", "Stative verb: no -ing form (we say \"I {a}\", not \"I am {b}ing\")."],
  "Verbe irrégulier": ["Verbo irregular", "Irregular verb"],
  "Verbe régulier": ["Verbo regular", "Regular verb"],
  "Fais défiler les tableaux horizontalement": ["Desliza las tablas en horizontal", "Scroll the tables sideways"],
  "Base · prétérit · participe passé. Touche « Tableaux » pour voir un verbe en entier.": ["Base · pasado · participio. Toca «Tablas» para ver un verbo completo.", "Base · past simple · past participle. Tap \"Tables\" to see a verb in full."],
  "Base": ["Base", "Base"],
  "Prétérit": ["Pasado simple", "Past simple"],
  "Participe": ["Participio", "Participle"],
  "Sens": ["Significado", "Meaning"],
  "S'entraîner": ["Practicar", "Practise"],
  "Tableaux": ["Tablas", "Tables"],
  "Irréguliers": ["Irregulares", "Irregular"],
  "Tous": ["Todos", "All"],
  "Tous les verbes": ["Todos los verbos", "All verbs"],
  "irrégulier": ["irregular", "irregular"],
  "Conjugaison": ["Conjugación", "Conjugation"],
  "{n} forme maîtrisée": ["{n} forma dominada", "{n} form mastered"],
  "{n} formes maîtrisées": ["{n} formas dominadas", "{n} forms mastered"],
  "Verbe": ["Verbo", "Verb"],
  "Temps": ["Tiempo", "Tense"],
  "Écris la forme conjuguée…": ["Escribe la forma conjugada…", "Write the conjugated form…"],
  "Tu as écrit « {a} », pense à l'accent.": ["Has escrito «{a}», cuidado con el acento.", "You wrote \"{a}\", mind the accent."],
  "Voir la réponse": ["Ver la respuesta", "See the answer"],
  "Verbe suivant": ["Verbo siguiente", "Next verb"],
  "Nouveau": ["Nuevo", "New"],
  "créer un profil": ["crear un perfil", "create a profile"],
  "Le prénom doit faire au moins 2 caractères.": ["El nombre debe tener al menos 2 caracteres.", "The first name must be at least 2 characters long."],
  "Ce profil existe déjà, ouverture...": ["Este perfil ya existe, abriendo...", "This profile already exists, opening..."],
  "Ce profil existe déjà.": ["Este perfil ya existe.", "This profile already exists."],
  "Erreur serveur": ["Error del servidor", "Server error"],
  "Impossible de créer le profil.": ["No se ha podido crear el perfil.", "The profile could not be created."],
  "Hors-ligne : impossible de créer un profil.": ["Sin conexión: no se puede crear un perfil.", "Offline: a profile cannot be created."],
  "Qui apprend {la} aujourd'hui ? Chaque profil garde sa propre progression.": ["¿Quién aprende {la} hoy? Cada perfil guarda su propio progreso.", "Who is learning {la} today? Each profile keeps its own progress."],
  "Traduis, corrige, progresse": ["Traduce, corrige, progresa", "Translate, correct, improve"],
  "Nouveau profil": ["Nuevo perfil", "New profile"],
  "Prénom": ["Nombre", "First name"],
  "Nom": ["Apellido", "Last name"],
  "Annuler": ["Cancelar", "Cancel"],
  "Créer mon profil": ["Crear mi perfil", "Create my profile"],
  "Continuer en invité": ["Continuar como invitado", "Continue as a guest"],
  "Progression locale, non synchronisée": ["Progreso local, sin sincronizar", "Local progress, not synced"],
  "Paramètres": ["Ajustes", "Settings"],
  "Aujourd'hui": ["Hoy", "Today"],
  "Parcours": ["Recorrido", "Course"],
  "Verbes": ["Verbos", "Verbs"],
  "Vocabulaire": ["Vocabulario", "Vocabulary"],
  "Fermer": ["Cerrar", "Close"],
  "Je parle": ["Hablo", "I speak"],
  "J'apprends": ["Aprendo", "I am learning"],
  "Pas encore commencé": ["Sin empezar", "Not started yet"],
  "Chaque combinaison garde sa propre progression.": ["Cada combinación guarda su propio progreso.", "Each combination keeps its own progress."],
  "Profil": ["Perfil", "Profile"],
  "Changer de profil": ["Cambiar de perfil", "Switch profile"],
  "Connecte-toi une première fois pour télécharger cette langue": ["Conéctate una vez para descargar este idioma", "Go online once to download this language"],
  "Présent": ["Presente", "Present"],
  "Passé simple": ["Pretérito indefinido", "Past simple (preterite)"],
  "Passé composé": ["Pretérito perfecto", "Present perfect"],
  "Imparfait": ["Imperfecto", "Imperfect"],
  "Futur": ["Futuro", "Future"],
  "Conditionnel": ["Condicional", "Conditional"],
  "Présent continu": ["Presente continuo", "Present continuous"],
  "Présent simple": ["Presente simple", "Present simple"],
  "Present perfect": ["Present perfect", "Present perfect"],
  "Past continuous": ["Pasado continuo", "Past continuous"],
  "Futur (will)": ["Futuro (will)", "Future (will)"],
  "Conditionnel (would)": ["Condicional (would)", "Conditional (would)"],
  "Passé": ["Pasado", "Past"],
  "Passé (imparfait)": ["Pasado (imperfecto)", "Past (imperfect)"],
  "Passé (mix)": ["Pasado (mezcla)", "Past (mixed)"],
  "Mix": ["Mezcla", "Mixed"],
  "Si + conditionnel": ["Si + condicional", "If + conditional"],
  "Subjonctif": ["Subjuntivo", "Subjunctive"],
  "Used to": ["Used to", "Used to"],
  "Conseils": ["Consejos", "Advice"],
  "Souhaits": ["Deseos", "Wishes"],
  "présent": ["presente", "present"],
  "passé": ["pasado", "past"],
  "imparfait": ["imperfecto", "imperfect"],
  "passé composé": ["pretérito perfecto", "perfect"],
  "futur": ["futuro", "future"],
  "futur proche": ["futuro próximo", "near future"],
  "impératif": ["imperativo", "imperative"],
  "conditionnel": ["condicional", "conditional"],
  "mix": ["mezcla", "mixed"],
  "présent continu": ["presente continuo", "present continuous"],
  "subjonctif": ["subjuntivo", "subjunctive"],
  "prétérit": ["pasado simple", "past simple"],
  "used to": ["used to", "used to"],
  "past continuous": ["pasado continuo", "past continuous"],
  "present perfect": ["present perfect", "present perfect"],
  "conseil": ["consejo", "advice"],
  "comparatif": ["comparativo", "comparative"],
  "passif": ["voz pasiva", "passive"],
  "past perfect": ["past perfect", "past perfect"],
  "present perfect continu": ["present perfect continuo", "present perfect continuous"],
  "conditionnel passé": ["condicional perfecto", "conditional perfect"],
  "souhait": ["deseo", "wish"],
  "probabilité": ["probabilidad", "probability"],
  "plus-que-parfait": ["pluscuamperfecto", "pluperfect"],
  "expression": ["expresión", "phrase"],
};
function t(key, vars){
  let s = key;
  if(BASE !== "fr" && !(LANG === "fr" && /^passé composé$/i.test(key))){ const e = I18N[key];   // le nom du temps qu'on apprend reste en français
    if(e) s = e[BASE === "es" ? 0 : 1]; }
  const v = Object.assign({ l: BASE === "fr" ? LANG_NAMES.fr[LANG].toLowerCase() : LANG_OBJ[BASE][LANG], la: LANG_OBJ[BASE][LANG] }, vars);
  return s.replace(/\{(\w+)\}/g, (m, k) => k in v ? v[k] : m);
}
const tn = (n, one, many) => t((BASE === "fr" ? n > 1 : n !== 1) ? many : one, { n });
// Textes fixes de la page : <span data-t>, et data-t-label pour aria-label
function translatePage(){
  document.documentElement.lang = BASE;
  document.querySelectorAll("[data-t]").forEach(e => { e.textContent = t(e.dataset.t || e.textContent.trim()); });
  document.querySelectorAll("[data-t-label]").forEach(e => e.setAttribute("aria-label", t(e.dataset.tLabel)));
}

/* ============================================================
   PACK DE TRADUCTION d'un cours (fichiers i18n/<appris>-<base>.js, générés par tools/i18n/build.mjs)
   Même ordre que le cours : seuls les textes changent, jamais les index de progression.
   ============================================================ */
function packScript(){ if(BASE !== "fr") document.write('<script src="' + ROOT + 'i18n/' + LANG + '-' + BASE + '.js?v=20"><\/script>'); }
function applyPack(p){
  (p.days || []).forEach((d, i) => {
    const c = CURRICULUM[i];
    c.theme = d.theme; c.notes = d.notes.length ? d.notes : undefined; c.tense = t(c.tense);
    d.s.forEach(([fr, tip], k) => Object.assign(c.sentences[k], { fr, tip, tense: t(c.sentences[k].tense) }));
  });
  (p.lex || []).forEach((l, i) => { LEXIQUE[i].label = l.label; l.words.forEach((w, k) => { LEXIQUE[i].words[k].fr = w; }); });
  CONJ.TENSES.forEach(x => { x.label = t(x.label); });
  CONJ.LIST.forEach(v => { v.fr = p.verbs[v.inf].g; });
  CONJ.frForms = inf => p.verbs[inf].f;
  const example = CONJ.example;
  CONJ.example = (inf, key) => { const e = example(inf, key), fr = p.verbs[inf].x[key]; return e && { es: e.es, fr: fr || "" }; };
}
