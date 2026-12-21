/* Français appris (depuis l'anglais ou l'espagnol) : élisions, nombres, accords. */
const L = (function(){
  const U = ["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize","dix-sept","dix-huit","dix-neuf"];
  const T = {2:"vingt",3:"trente",4:"quarante",5:"cinquante",6:"soixante",8:"quatre-vingt"};
  function num(n){
    if(n<20) return U[n];
    if(n<100){
      let d=Math.floor(n/10), u=n%10;
      if(d===7||d===9){ d--; u+=10; }              // soixante-dix, quatre-vingt-dix
      if(!u) return d===8 ? "quatre-vingts" : T[d];
      return T[d] + ((u===1||u===11) && d!==8 ? " et " : "-") + U[u];
    }
    if(n<1000){ const c=Math.floor(n/100), r=n%100; return (c>1?U[c]+" ":"") + (c>1&&!r?"cents":"cent") + (r?" "+num(r):""); }
    const m=Math.floor(n/1000), r=n%1000;
    return (m>1?num(m)+" ":"") + "mille" + (r?" "+num(r):"");
  }
  // « j'ai » = 2 mots, « est-ce que » = 3 mots, chiffres en lettres, œ = oe
  function prep(s){
    return s.toLowerCase().replace(/[’‘`]/g,"'").replace(/œ/g,"oe")
      .replace(/\b\d{1,4}\b/g, d => +d<10000 ? num(+d) : d)
      .replace(/aujourd'hui/g,"aujourdhui").replace(/quelqu'un/g,"quelquun")
      .replace(/([a-zà-ÿ])'/g,"$1' ").replace(/-/g," ").replace(/ '/g," ")
      .replace(/(^|\s)([jldmtscn]|qu) (?=[aeiouyhà-ÿ])/g,"$1$2' ");   // « j ai » sans apostrophe
  }
  const PRON = /^(j'|(je|tu|il\/elle|ils\/elles|il|elle|on|nous|vous|ils|elles) )/;
  const ETRE = /^((?:me |te |se |nous |vous |m'en |t'en |s'en |nous en |vous en )?(?:suis|es|est|sommes|êtes|etes|sont)) (\S*(?:é|e|u|i|is|t|s))$/;
  // Accords au passé composé avec être : allé / allée / allés / allées
  function agree(form){
    const m = form.match(ETRE); if(!m) return [form];
    const plural = /(sommes|êtes|etes|sont)$/.test(m[1]), base = plural && !/mis$/.test(m[2]) ? m[2].replace(/s$/,"") : m[2];
    const out = [base, base+"e", base+"s", base+"es"];
    const you = /(êtes|etes)$/.test(m[1]);
    return (you ? out : plural ? [m[2], base+"es"] : [base, base+"e"]).map(p => m[1]+" "+p);
  }
  return {
    hello:"Bonjour !", taglines:{ dylan:"C'est parti !", rebecca:"Tu vas y arriver !" }, wordmark:["Apprends le","Français"],
    praise:{ perfect:"Parfait !", correct:"Correct !", sentence:"Très bien !", word:"Super !", verb:"Bravo !", end:"Incroyable !" },
    chars:["é","è","ê","à","ç","ù","î","ô","œ","'","-"], exNum:"trente-deux", exWord:"l'écharpe",
    articleNote:"L'article (le, la, un…) est facultatif.", irregularTab:false,
    prep,
    sound: w => w.replace(/ph/g,"f").replace(/^h/,"").replace(/y/g,"i"),
    lexSound:true, conjAccents:true,
    optPron: new Set(),
    movable: new Set(["hier","aujourdhui","demain","maintenant","normalement","heureusement","finalement","ensuite","enfin"]),
    movableGroups:["la semaine dernière","le week-end dernier","l'année dernière","l'année prochaine","la semaine prochaine","ce matin","ce soir",
      "ce week-end","tous les jours","tous les étés","chaque été","chaque semaine","toutes les semaines","après le travail","au début","à la fin","en automne",
      "à mon avis","le premier jour","quand j'étais petit","quand j'étais petite","quand j'étais enfant","si j'ai le temps","s'il pleut","même s'il fait froid","un jour","l'autre jour","dimanche","en mars"],
    num, numAlt: main => [main.replace(/-/g," ")],
    dropArticle: s => s.replace(/^((le|la|les|un|une|des|du|de la) |l' |se |s' )/,""),
    // pronom facultatif (« je suis allé » ou « suis allé »), accord féminin / pluriel accepté
    conjOk(val, expected, map = x => x){
      const v = val.toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g," ").trim().replace(PRON,"");
      return agree(expected.toLowerCase()).some(x => { const e = map(x); return v === e || v === e.replace(PRON,"") || val.toLowerCase().trim() === e; });
    },
  };
})();
