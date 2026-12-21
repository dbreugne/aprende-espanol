/* Anglais appris : contractions, nombres et petits mots de félicitations. */
const L = (function(){
  const NUM_U = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
  const NUM_T = {2:"twenty",3:"thirty",4:"forty",5:"fifty",6:"sixty",7:"seventy",8:"eighty",9:"ninety"};
  // britannique : « one hundred and five » (le « and » est facultatif à la correction)
  function num(n){
    if(n<20) return NUM_U[n];
    if(n<100){ const u=n%10; return NUM_T[Math.floor(n/10)] + (u?"-"+NUM_U[u]:""); }
    if(n<1000){ const r=n%100; return NUM_U[Math.floor(n/100)] + " hundred" + (r?" and "+num(r):""); }
    const th=Math.floor(n/1000), r=n%1000;
    return num(th) + " thousand" + (r ? (r<100 ? " and " : " ") + num(r) : "");
  }
  // Contractions développées des deux côtés : I'm = I am, don't = do not…
  const NO_APOS = { dont:"do not", doesnt:"does not", didnt:"did not", isnt:"is not", arent:"are not", wasnt:"was not",
    werent:"were not", havent:"have not", hasnt:"has not", hadnt:"had not", cant:"can not", wont:"will not",
    couldnt:"could not", shouldnt:"should not", wouldnt:"would not", im:"i am", ive:"i have", thats:"that is", whats:"what is" };
  function prep(s){
    return s.toLowerCase().replace(/[’‘]/g,"'")
      .replace(/\b[a-z]+\b/g, w => NO_APOS[w] || w)
      .replace(/\b\d{1,4}\b/g, d => (+d>0 && +d<10000) ? num(+d) : d)
      .replace(/\bwon't\b/g,"will not").replace(/\bcan't\b/g,"can not").replace(/\bcannot\b/g,"can not")
      .replace(/\bshan't\b/g,"shall not").replace(/n't\b/g," not")
      .replace(/'m\b/g," am").replace(/'re\b/g," are").replace(/'ve\b/g," have")
      .replace(/'ll\b/g," will").replace(/'d\b/g," would").replace(/'s\b/g," is");
  }
  return {
    hello:"Hello!", taglines:{ dylan:"Let's go!", rebecca:"You got this!" }, wordmark:["Learn","English"],
    praise:{ perfect:"Perfect!", correct:"Correct!", sentence:"Well done!", word:"Great!", verb:"Awesome!", end:"Amazing!" },
    chars:["'","-","?","!"], exNum:"thirty-two", exWord:"the scarf",
    articleNote:"L'article (the, a) et le « to » des verbes sont facultatifs.", irregularTab:true,
    prep,
    // wich = which, tomorow = tomorrow, recieve = receive (inversion)
    sound: w => w.replace(/wh/g,"w").replace(/ph/g,"f"),
    lexSound:true, conjAccents:false,
    optPron: new Set(),   // en anglais le sujet est obligatoire
    movable: new Set(["yesterday","today","tomorrow","now","tonight","finally","then","luckily","fortunately","usually"]),
    movableGroups:["last weekend","last week","last year","last night","next year","next week","this morning","this evening",
      "this weekend","every day","every summer","every week","after work","at first","in the end","in autumn","in my opinion",
      "on the first day","when i was little","when i was a child","if i have time","if it rains","even if it is cold"],
    num, numAlt: main => [main.replace(/ and /g," "), main.replace(/^one (hundred|thousand)/,"a $1")],
    dropArticle: s => s.replace(/^(the|a|an|to) /,""),
    // forme exacte, variante US/GB ou contractée, pronom en tête toléré (I go)
    conjOk(val, expected){
      const v = val.toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g," ").trim().replace(/^(i|you|he|she|it|we|they)\b ?/,"");
      return CONJ.variants(expected).some(x=>{ const e = x.toLowerCase(); return v===e || v===e.replace(/^'/,"") || ("'"+v)===e; });
    },
  };
})();
