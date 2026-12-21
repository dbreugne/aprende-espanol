/* Espagnol appris : correction, nombres et petits mots de félicitations. */
const L = (function(){
  const NUM_U = ["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve","diez","once","doce","trece","catorce","quince","dieciséis","diecisiete","dieciocho","diecinueve","veinte","veintiuno","veintidós","veintitrés","veinticuatro","veinticinco","veintiséis","veintisiete","veintiocho","veintinueve"];
  const NUM_T = {3:"treinta",4:"cuarenta",5:"cincuenta",6:"sesenta",7:"setenta",8:"ochenta",9:"noventa"};
  const NUM_H = ["","ciento","doscientos","trescientos","cuatrocientos","quinientos","seiscientos","setecientos","ochocientos","novecientos"];
  function num(n){
    if(n<30) return NUM_U[n];
    if(n<100){ const u=n%10; return NUM_T[Math.floor(n/10)] + (u?" y "+NUM_U[u]:""); }
    if(n===100) return "cien";
    if(n<1000){ const r=n%100; return NUM_H[Math.floor(n/100)] + (r?" "+num(r):""); }
    const th=Math.floor(n/1000), r=n%1000;
    return (th===1?"mil":num(th)+" mil") + (r?" "+num(r):"");
  }
  return {
    hello:"¡Hola!", taglines:{ dylan:"¡Vamos!", rebecca:"¡A por ello!" }, wordmark:["Aprende","Español"],
    praise:{ perfect:"¡Perfecto!", correct:"¡Correcto!", sentence:"¡Muy bien!", word:"¡Muy bien!", verb:"¡Genial!", end:"¡Increíble!" },
    chars:["á","é","í","ó","ú","ñ","ü","¿","¡"], exNum:"treinta y dos", exWord:"la bufanda",
    articleNote:"L'article (el, la…) est facultatif.", irregularTab:false,
    prep: s => s.toLowerCase(),
    // b/v, ll/y, z/s, h muette, g/j se prononcent pareil
    sound: w => w.replace(/ll/g,"y").replace(/v/g,"b").replace(/z/g,"s").replace(/c([ei])/g,"s$1").replace(/g([ei])/g,"j$1").replace(/h/g,""),
    lexSound:false, conjAccents:true,
    optPron: new Set(["yo","tú","él","ella","nosotros","nosotras","vosotros","vosotras","ellos","ellas","usted","ustedes"]),
    movable: new Set(["ayer","hoy","mañana","ahora","siempre","también","todavía","luego","después","antes","normalmente"]), movableGroups:[],
    num, numAlt: () => [],
    dropArticle: s => s.replace(/^(el|la|los|las|un|una|unos|unas) /,""),
    conjOk: (val, expected, map = x => x) => val.toLowerCase() === map(expected.toLowerCase()),
  };
})();
