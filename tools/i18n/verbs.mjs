// Verbes : équivalents et compléments d'exemple (même phrase que dans le cours, dans l'autre langue).
// Verbe espagnol -> [verbe anglais conjugué par en/verbs.js, sens affiché, complément anglais]
export const ES_EN = {
  ser:["be","to be (permanent)","a Spanish teacher"], estar:["be","to be (state, place)","in Ibiza"], tener:["have","to have","a dog"], hacer:["do","to do, to make","sport"],
  ir:["go","to go","to the beach"], poder:["can","can, to be able to","talk to my family"], querer:["want","to want","to live near the sea"], ver:["see","to see","a film"],
  decir:["tell","to say, to tell","the truth"], venir:["come","to come","home by bike"], dar:["give","to give","money to my brother"], saber:["know","to know (how to)","how to cook paella"],
  poner:["put","to put","the plates on the table"], hablar:["speak","to speak","to my friends"], comer:["eat","to eat","paella"], vivir:["live","to live","in Madrid"],
  trabajar:["work","to work","from home"], estudiar:["study","to study","Spanish"], comprar:["buy","to buy","bread at the bakery"], beber:["drink","to drink","a white coffee"],
  aprender:["learn","to learn","new words"], escribir:["write","to write","a message to Rebecca"], viajar:["travel","to travel","to Japan"], necesitar:["need","to need","a new car"],
  tomar:["take","to take","the bus"], comprender:["understand","to understand (comprender)","the rules"], deber:["have to","must, to have to","study more"], recibir:["receive","to receive","a parcel"],
  cocinar:["cook","to cook","dinner"], descansar:["rest","to rest","on the sofa"], pensar:["think","to think","about the trip"], entender:["understand","to understand (entender)","grammar"],
  empezar:["begin","to begin","work at nine"], perder:["lose","to lose","my keys"], volver:["come back","to come back","home late"], encontrar:["find","to find","my keys"],
  probar:["taste","to taste, to try","a new dish"], dormir:["sleep","to sleep","for eight hours"], pedir:["ask for","to ask for","the bill"], sentir:["feel","to feel (something)","the cold"],
  seguir:["follow","to follow","the path"], jugar:["play","to play","football"], conocer:["know","to know (people, places)","a lot of people"], salir:["go out","to go out","with my friends"],
  traer:["bring","to bring","dessert"], caer:["fall","to fall (into)","into the trap"], "oír":["hear","to hear","music"], leer:["read","to read","a book"],
  levantarse:["get up","to get up","early"], acostarse:["go to bed","to go to bed","late"], despertarse:["wake up","to wake up","at seven"], ducharse:["take a shower","to have a shower","with cold water"],
  vestirse:["get dressed","to get dressed","quickly"], sentirse:["feel","to feel (well, tired)","very well"], divertirse:["have fun","to have fun","with my friends"], acordarse:["remember","to remember","my grandmother"],
  quedarse:["stay","to stay","at home"], entrenarse:["train","to train","at the gym"], irse:["leave","to leave","on holiday"], ponerse:["put on","to put on","my coat"],
  intentar:["try","to try","to speak Spanish"], nadar:["swim","to swim","in the sea"], cenar:["have","to have dinner","fish for dinner"], preparar:["prepare","to prepare","my suitcase"],
  limpiar:["clean","to clean","the kitchen"], alquilar:["rent","to rent","a flat"], olvidar:["forget","to forget","my keys"], enviar:["send","to send","an email"],
  mudarse:["move","to move (house)","to Valencia"], abrigarse:["wrap up","to wrap up","warm"], lesionarse:["get hurt","to get hurt","playing football"], quemarse:["get burnt","to get burnt","in the sun"],
  asustarse:["get scared","to get scared","during storms"], caerse:["fall over","to fall over","in the street"], oler:["smell","to smell","the flowers"], apretar:["squeeze","to squeeze","my abs"],
  abrir:["open","to open","the window"], romper:["break","to break","a glass"], mentir:["lie","to lie","to my brother"], regalar:["give","to give (a present)","my mother a book"],
  adivinar:["guess","to guess","the answer"], esconder:["hide","to hide","the presents"], parar:["stop","to stop","the car"], detestar:["hate","to hate","noise"],
};
// Repères de temps des exemples anglais (s = état, a = action), place en fin de phrase
export const MARK_EN = {
  a: { presente:"every day", preterito:"yesterday", perfecto:"today", imperfecto:"when I was little", futuro:"tomorrow", condicional:"if I could", gerundio:"right now" },
  s: { presente:"these days", preterito:"last year", perfecto:"this year", imperfecto:"before", futuro:"next year", condicional:"in another life", gerundio:"this week" },
};
// Verbe anglais -> [verbe espagnol, sens affiché, complément espagnol]
export const EN_ES = {
  be:["ser","ser, estar","profesor de español"], have:["tener","tener","un perro"], do:["hacer","hacer","deporte"], go:["ir","ir","a la playa"], want:["querer","querer","una bici nueva"],
  see:["ver","ver","el mar desde mi ventana"], say:["decir","decir","hola a los vecinos"], come:["venir","venir","a casa en bici"], give:["dar","dar","dinero a mi hermano"], know:["saber","saber, conocer","la respuesta"],
  put:["poner","poner","las llaves en la mesa"], speak:["hablar","hablar","con mis amigos"], eat:["comer","comer","paella"], live:["vivir","vivir","en Madrid"], work:["trabajar","trabajar","desde casa"],
  study:["estudiar","estudiar","inglés"], buy:["comprar","comprar","pan en la panadería"], drink:["beber","beber","un café"], learn:["aprender","aprender","palabras nuevas"], write:["escribir","escribir","un mensaje a Rebecca"],
  travel:["viajar","viajar","a Japón"], need:["necesitar","necesitar","un coche nuevo"], take:["tomar","tomar, coger","el autobús"], understand:["comprender","comprender, entender","las reglas"], receive:["recibir","recibir","un paquete"],
  cook:["cocinar","cocinar","la cena"], rest:["descansar","descansar","en el sofá"], think:["pensar","pensar","en el viaje"], begin:["empezar","empezar","el trabajo a las nueve"], lose:["perder","perder","las llaves"],
  "come back":["volver","volver","a casa tarde"], find:["encontrar","encontrar","las llaves"], taste:["probar","probar (comida)","un plato nuevo"], sleep:["dormir","dormir","ocho horas"], "ask for":["pedir","pedir","la cuenta"],
  feel:["sentir","sentir","el frío"], follow:["seguir","seguir","el camino"], play:["jugar","jugar","al fútbol"], "go out":["salir","salir","con mis amigos"], bring:["traer","traer","el postre"], fall:["caer","caer, caerse","en la trampa"],
  hear:["oír","oír","música"], read:["leer","leer","un libro"], "get up":["levantarse","levantarse","temprano"], "go to bed":["acostarse","acostarse","tarde"], "wake up":["despertarse","despertarse","a las siete"],
  "take a shower":["ducharse","ducharse","con agua fría"], "get dressed":["vestirse","vestirse","rápido"], "have fun":["divertirse","divertirse","con mis amigos"], remember:["acordarse","acordarse","de mi abuela"],
  stay:["quedarse","quedarse","en casa"], train:["entrenarse","entrenarse","en el gimnasio"], leave:["irse","irse","de vacaciones"], "put on":["ponerse","ponerse (ropa)","el abrigo"], try:["intentar","intentar","hablar inglés"],
  swim:["nadar","nadar","en el mar"], "have dinner":["cenar","cenar","con Rebecca"], prepare:["preparar","preparar","la maleta"], clean:["limpiar","limpiar","la cocina"], rent:["alquilar","alquilar","un piso"],
  forget:["olvidar","olvidar","las llaves"], send:["enviar","enviar","un correo"], move:["mudarse","mudarse","a Londres"], "wrap up":["abrigarse","abrigarse","bien"], "get hurt":["lesionarse","hacerse daño, lesionarse","jugando al fútbol"],
  "get burnt":["quemarse","quemarse","con el sol"], "get scared":["asustarse","asustarse","con las tormentas"], open:["abrir","abrir","la ventana"], break:["romper","romper","un vaso"], tell:["contar","contar","una historia"],
  make:["fabricar","fabricar, hacer","una mesa"], meet:["conocer","conocer (por primera vez)","gente nueva"], drive:["conducir","conducir","mi coche"], pay:["pagar","pagar","el alquiler"], choose:["elegir","elegir","una película"],
  win:["ganar","ganar","el partido"], teach:["enseñar","enseñar","pilates"], wear:["llevar","llevar (ropa)","un sombrero"], smell:["oler","oler","las flores"], hide:["esconder","esconder","los regalos"],
  offer:["ofrecer","ofrecer","mi ayuda"], guess:["adivinar","adivinar","la respuesta"], stop:["parar","parar","el coche"], help:["ayudar","ayudar","a mi hermano"],
};
export const MARK_ES = {
  a: { presente:"Todos los días", preterito:"Ayer", perfecto:"Esta semana", imperfecto:"Cuando llamaste,", futuro:"Mañana", condicional:"Si pudiera,", gerundio:"Ahora mismo" },
  s: { presente:"Hoy en día", preterito:"El año pasado", perfecto:"Desde 2020", futuro:"El año que viene", condicional:"En otra vida," },
  x: { presente:"A veces", preterito:"Ayer", perfecto:"Dos veces esta semana", imperfecto:"Cuando llamaste,", futuro:"Si no tengo cuidado,", condicional:"Sin ti", gerundio:"Otra vez" },
};
// Formes espagnoles absentes du cours d'espagnol (présent, prétérit ; le reste est régulier)
export const ES_IRR = {
  contar:{ presente:["cuento","cuentas","cuenta","contamos","contáis","cuentan"] },
  fabricar:{ preterito:["fabriqué","fabricaste","fabricó","fabricamos","fabricasteis","fabricaron"] },
  conducir:{ presente:["conduzco","conduces","conduce","conducimos","conducís","conducen"], preterito:["conduje","condujiste","condujo","condujimos","condujisteis","condujeron"] },
  pagar:{ preterito:["pagué","pagaste","pagó","pagamos","pagasteis","pagaron"] },
  elegir:{ presente:["elijo","eliges","elige","elegimos","elegís","eligen"], preterito:["elegí","elegiste","eligió","elegimos","elegisteis","eligieron"], ger:"eligiendo" },
  ofrecer:{ presente:["ofrezco","ofreces","ofrece","ofrecemos","ofrecéis","ofrecen"] },
  ganar:{}, "enseñar":{}, llevar:{}, ayudar:{},
};
// Français appris : verbes propres au français (les autres viennent de FRF dans en/verbs.js)
export const FR_SKIP = ["put on"];   // « mettre » est déjà là
export const FR_OWN = { leave:{ inf:"partir", forms:{
  presente:["pars","pars","part","partons","partez","partent"],
  perfecto:["suis parti","es parti","est parti","sommes partis","êtes partis","sont partis"],
  imperfecto:["partais","partais","partait","partions","partiez","partaient"],
  futuro:["partirai","partiras","partira","partirons","partirez","partiront"],
  condicional:["partirais","partirais","partirait","partirions","partiriez","partiraient"],
  gerundio:["suis","es","est","sommes","êtes","sont"].map(x => x + " en train de partir") } } };
// Vocabulaire du cours de français : question ou réponse à préciser. Clé « thème:mot anglais ».
// en / es = question, a = réponse (remplace celle du cours d'anglais), alt = réponses acceptées en plus
export const FR_LEX = {
  'links:too':{ a:"trop", en:"too (excessively)", es:"demasiado" }, 'links:also':{ es:"también" }, 'links:yet':{ a:"pas encore", en:"not yet", es:"todavía no" },
  'links:still':{ en:"still (it goes on)", es:"todavía, aún (sigue pasando)", a:"toujours", alt:["encore"] }, 'links:however':{ alt:["pourtant","toutefois"] }, 'links:so':{ alt:["alors"] }, 'links:until':{ alt:["jusque"] },
  'links:suddenly':{ alt:["soudain","tout d'un coup"] }, 'links:especially':{ alt:["particulièrement"] }, 'links:probably':{ alt:["sans doute"] },
  'phrasal:to turn up':{ en:"to turn up (the volume)", alt:["monter le volume","augmenter le son"] }, 'phrasal:to turn down':{ a:"refuser", en:"to turn down (an offer)", es:"rechazar" },
  'phrasal:to take off':{ a:"décoller", en:"to take off (a plane)", es:"despegar (un avión)" }, 'phrasal:to work out':{ a:"trouver une solution", en:"to work out a solution", es:"encontrar una solución" },
  'phrasal:to pick up':{ a:"passer prendre", en:"to pick up (someone)", es:"recoger (a alguien)", alt:["aller chercher","passer chercher"] }, 'phrasal:to put off':{ alt:["reporter","repousser"] },
  'phrasal:to turn off':{ en:"to turn off (a device)" }, 'phrasal:to turn on':{ en:"to turn on (a device)" }, 'phrasal:to set up':{ alt:["installer","monter"] }, 'phrasal:to show up':{ a:"se pointer", en:"to show up (informal)", es:"aparecer, presentarse (informal)", alt:["arriver","venir"] },
  'phrasal:to hang out':{ a:"traîner", en:"to hang out (informal)" }, 'phrasal:to log in':{ alt:["s'identifier"] }, 'phrasal:to break down':{ en:"to break down (a car)" }, 'phrasal:to break up':{ en:"to break up (a couple)", alt:["se séparer"] },
  'phrasal:to fill in':{ en:"to fill in (a form)" }, 'phrasal:to try on':{ en:"to try on (clothes)" }, 'phrasal:to come across':{ en:"to come across (by chance)" }, 'phrasal:to give up':{ alt:["laisser tomber","renoncer"] },
  'falsef:finally':{ alt:["finalement"] }, 'falsef:actually':{ alt:["en réalité"] }, 'falsef:chips':{ en:"chips (hot)", es:"las patatas fritas (calientes)" }, 'falsef:crisps':{ en:"crisps (in a bag)", es:"las patatas fritas de bolsa" }, 'falsef:corner':{ en:"corner" },
  'falsef:travel':{ en:"travel (in general)" }, 'falsef:coin':{ alt:["la pièce"] }, 'falsef:currently':{ alt:["en ce moment"] },
  'falsef:possibly':{ a:"peut-être", en:"possibly", es:"posiblemente", alt:["éventuellement","possiblement"] },
  'look:straight':{ en:"straight (hair)", alt:["lisse"] }, 'look:tall':{ en:"tall (person)" }, 'look:short':{ en:"short (person)" }, 'look:pretty':{ alt:["mignon"] }, 'look:kind':{ alt:["aimable"] },
  'house2:pepper':{ en:"pepper (spice)" }, 'house2:battery':{ a:"la batterie", en:"battery (phone, car)", es:"la batería", alt:["la pile"] }, 'house2:light':{ en:"light" }, 'house2:glass':{ en:"glass (for drinking)" }, 'house2:tissue':{ en:"tissue (for your nose)" }, 'house2:towel':{ alt:["la serviette de bain"] }, 'house2:fridge':{ alt:["le réfrigérateur"] },
  'police:fine':{ en:"fine (to pay)", alt:["la contravention","le PV"] }, 'police:broken':{ alt:["en panne"] }, 'police:traffic jam':{ alt:["le bouchon","les bouchons"] }, 'police:out of order':{ alt:["hors service"] }, 'police:tyre':{ en:"tyre" },
  'people:boyfriend':{ alt:["le copain"] }, 'people:girlfriend':{ alt:["la copine"] }, 'people:teacher':{ alt:["le prof","l'enseignant"] }, 'people:boss':{ alt:["le chef"] }, 'people:doctor':{ alt:["le docteur"] },
  'work:mobile phone':{ alt:["le portable","le téléphone"] }, 'work:email':{ alt:["le mail","le courriel"] }, 'work:app':{ alt:["l'appli"] }, 'work:company':{ alt:["la société"] }, 'work:free':{ en:"free (no cost)" }, 'work:job':{ alt:["le travail","le boulot"] }, 'work:work':{ alt:["le boulot"] },
  'home:floor':{ en:"floor (storey)" }, 'home:deposit':{ en:"deposit (rent)" }, 'home:to move':{ en:"to move (house)" }, 'home:sofa':{ alt:["le sofa"] },
  'clothes:tight':{ en:"tight (clothes)" }, 'clothes:loose':{ en:"loose (clothes)", alt:["large"] }, 'clothes:size':{ en:"size (clothes)" }, 'clothes:jumper':{ alt:["le chandail"] }, 'clothes:T-shirt':{ alt:["le t-shirt"] },
  'travel:ticket':{ alt:["le ticket"] }, 'travel:left':{ en:"left (on the left)" }, 'travel:right':{ en:"right (on the right)" }, 'travel:station':{ en:"station (trains)" }, 'travel:bike':{ alt:["la bicyclette"] }, 'travel:car':{ alt:["l'auto"] },
  'body:stomach':{ alt:["l'estomac"] }, 'body:football':{ alt:["le foot"] }, 'body:match':{ en:"match (sport)" }, 'time:second':{ en:"second (2nd)", alt:["second"] }, 'time:evening':{ alt:["la soirée"] }, 'time:morning':{ alt:["la matinée"] },
};
