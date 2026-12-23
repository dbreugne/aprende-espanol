/* Portugais (Portugal) appris depuis l'anglais : nombres, contractions, formes du Brésil acceptées. */
const L = (function(){
  const U = ["zero","um","dois","três","quatro","cinco","seis","sete","oito","nove","dez","onze","doze","treze","catorze","quinze","dezasseis","dezassete","dezoito","dezanove"];
  const T = {2:"vinte",3:"trinta",4:"quarenta",5:"cinquenta",6:"sessenta",7:"setenta",8:"oitenta",9:"noventa"};
  const H = ["","cento","duzentos","trezentos","quatrocentos","quinhentos","seiscentos","setecentos","oitocentos","novecentos"];
  function num(n){
    if(n<20) return U[n];
    if(n<100){ const u=n%10; return T[Math.floor(n/10)] + (u?" e "+U[u]:""); }
    if(n===100) return "cem";
    if(n<1000){ const r=n%100; return H[Math.floor(n/100)] + (r?" e "+num(r):""); }
    const m=Math.floor(n/1000), r=n%1000;
    return (m>1?num(m)+" ":"") + "mil" + (r ? (r<100||r%100===0?" e ":" ") + num(r) : "");   // mil e cem, mil duzentos e dez
  }
  const PRON = /^(eu|tu|você|voce|ele|ela|nós|nos|vocês|voces|eles|elas) (?=\S)/;
  return {
    hello:"Olá!", taglines:{ dylan:"Vamos lá!", rebecca:"Tu consegues!" }, wordmark:["Aprenda","Português"],
    praise:{ perfect:"Perfeito!", correct:"Correto!", sentence:"Muito bem!", word:"Ótimo!", verb:"Boa!", end:"Incrível!" },
    chars:["ã","õ","á","é","í","ó","ú","â","ê","ô","à","ç"], exNum:"trinta e dois", exWord:"o cachecol",
    articleNote:"L'article (o, a, um…) est facultatif.", irregularTab:false,
    // chiffres en lettres, « num » = « em um », « pra » = « para », « tá » = « está »
    prep: s => s.toLowerCase().replace(/[’‘`]/g,"'").replace(/-/g," ")
      // « 2 garrafas » = « duas garrafas », « 200 pessoas » = « duzentas pessoas »
      .replace(/\b(\d{1,4})(?= (?:horas|vezes|noites|mulheres|[a-zà-ÿ]+as)(?![a-zà-ÿ]))(?! (?:dias|mapas|pijamas|[a-zà-ÿ]*[eé]mas|programas)(?![a-zà-ÿ]))/g, d => num(+d).replace(/dois$/,"duas").replace(/entos/g,"entas"))
      .replace(/\b\d{1,4}\b/g, d => num(+d))
      .replace(/(^|[^a-zà-ÿ])(numa|num|pra|pro|tá|tô|tou)(?![a-zà-ÿ])/g, (m,a,w) => a + { num:"em um", numa:"em uma", pra:"para", pro:"para o", "tá":"está", "tô":"estou", tou:"estou" }[w]),
    // ss/ç/s/z et x/ch se prononcent souvent pareil, h muet au début
    sound: w => w.replace(/ch/g,"x").replace(/^h/,"").replace(/c([ei])/g,"s$1").replace(/z/g,"s").replace(/g([ei])/g,"j$1"),
    lexSound:false, conjAccents:true,
    optPron: new Set(["eu","tu","você","voce","ele","ela","nós","vocês","voces","eles","elas"]),
    movable: new Set(["ontem","hoje","amanhã","agora","normalmente","geralmente","felizmente","finalmente","depois","sempre","também"]),
    movableGroups:["na semana passada","no ano passado","no ano que vem","no fim de semana passado","hoje à noite","de manhã","todos os dias","todo dia","toda semana","no outono","em março","em agosto","na minha opinião","no primeiro dia","outro dia","de repente","no fim"],
    num, numAlt: main => [main.replace(/catorze/g,"quatorze").replace(/dezasseis/g,"dezesseis").replace(/dezassete/g,"dezessete").replace(/dezanove/g,"dezenove"), main.replace(/^((?:\S+ )*?)mil (?!e )/,"$1mil e "), "um "+main].filter(x => x!==main && !(x==="um "+main && !main.startsWith("mil"))),
    dropArticle: s => s.replace(/^(o|a|os|as|um|uma|uns|umas) /,""),
    // pronom sujet facultatif ; « me levanto » = « levanto-me », « me levantarei » = « levantar-me-ei », « estou falando » = « estou a falar », « falamos » = « falámos »
    conjOk(val, expected, map = x => x){
      const n = (s, bare) => {
        s = s.toLowerCase().replace(/\s+/g," ").trim().replace(PRON,(m,p) => p==="nos" ? m : "");
        let cl = "";
        s = s.replace(/(\S+r)[- ](me|te|se|nos)[- ](ei|ás|as|á|a|emos|ão|ao|ia|ias|íamos|iamos|iam)$/, (m,v,c,e) => (cl=c, v+e));
        if(!cl) s = s.split(/[ -]/).filter((w,i) => !cl && /^(me|te|se|nos)$/.test(w) ? (cl=w, false) : true).join(" ");
        if(cl === "nos") s = s.replace(/mo( |$)/,"mos$1");
        s = s.replace(/^(est\S+) (?:(me|te|se|nos) )?(\S+)ndo( |$)/, (m,h,c,v,z) => (cl=c||cl, h+" a "+(v==="po"?"pôr":v+"r")+z)).replace(/([^v])ámos( |$)/,"$1amos$2");
        return [map(s), cl];
      };
      const [v, vc] = n(val), [e, ec] = n(expected);
      return v === e && (vc === ec || (!ec && vc === "nos"));   // « nos falamos » : accent oublié sur nós
    },
  };
})();
