/* ============================================================
   APRENDE ESPAÑOL — Curriculum
   Progression jour par jour, difficulté croissante.
   Chaque phrase : { fr, es:[réponses acceptées], tense, tip }
   La 1re entrée de "es" est la correction affichée.
   ============================================================ */

const CURRICULUM = [
  /* ---------- NIVEAU 1 — PRÉSENT, bases de tous les jours ---------- */
  {
    day: 1,
    level: 1,
    theme: "Se présenter",
    tense: "Présent",
    sentences: [
      { fr: "Bonjour, je m'appelle Dylan.", es: ["Hola, me llamo Dylan."], tense: "présent", tip: "« me llamo » = je m'appelle (littéralement : je m'appelle moi-même)." },
      { fr: "Comment tu t'appelles ?", es: ["¿Cómo te llamas?", "¿Cuál es tu nombre?"], tense: "présent", tip: "Les questions ont un « ¿ » à l'envers au début." },
      { fr: "Je suis français.", es: ["Soy francés.", "Soy francesa."], tense: "présent", tip: "« soy » vient de SER (être, permanent)." },
      { fr: "J'ai vingt-cinq ans.", es: ["Tengo veinticinco años.", "Tengo 25 años."], tense: "présent", tip: "En espagnol on « a » un âge : tengo ... años." },
      { fr: "Enchanté de te rencontrer.", es: ["Encantado de conocerte.", "Encantada de conocerte.", "Encantado.", "Encantada.", "Mucho gusto.", "Mucho gusto en conocerte.", "Gusto en conocerte.", "Un placer conocerte.", "Un placer.", "Es un placer conocerte.", "Me alegro de conocerte."], tense: "présent", tip: "Un homme dit « encantado », une femme « encantada »." },
    ],
  },
  {
    day: 2,
    level: 1,
    theme: "Au café",
    tense: "Présent",
    sentences: [
      { fr: "Je veux un café, s'il te plaît.", es: ["Quiero un café, por favor.", "Querría un café, por favor.", "Quisiera un café, por favor.", "Me gustaría un café, por favor.", "Por favor, quiero un café.", "Por favor, querría un café.", "Por favor, quisiera un café.", "Por favor, me gustaría un café."], tense: "présent", tip: "« quiero » = je veux, très courant pour commander." },
      { fr: "Combien ça coûte ?", es: ["¿Cuánto cuesta?", "¿Cuánto es?", "¿Cuánto vale?", "¿Cuánto cuesta esto?", "¿Cuánto cuesta eso?", "¿Cuánto es esto?", "¿Cuánto vale esto?", "¿Cuánto vale eso?", "¿Cuánto sale?", "¿Qué precio tiene?", "¿Cuál es el precio?", "¿A cuánto está?"], tense: "présent", tip: "« cuesta » vient de COSTAR (coûter)." },
      { fr: "Tu as du lait ?", es: ["¿Tienes leche?", "¿Tienes algo de leche?", "¿Tienes un poco de leche?"], tense: "présent", tip: "« tienes » = tu as (TENER)." },
      { fr: "L'addition, s'il te plaît.", es: ["La cuenta, por favor.", "Por favor, la cuenta."], tense: "présent", tip: "« la cuenta » = l'addition." },
      { fr: "Merci beaucoup, à bientôt.", es: ["Muchas gracias, hasta pronto.", "Muchas gracias, nos vemos pronto.", "Muchísimas gracias, hasta pronto."], tense: "présent", tip: "« hasta pronto » = à bientôt." },
    ],
  },
  {
    day: 3,
    level: 1,
    theme: "Faire les courses",
    tense: "Présent",
    sentences: [
      { fr: "J'ai besoin de pain et de lait.", es: ["Necesito pan y leche.", "Me hace falta pan y leche.", "Me hacen falta pan y leche."], tense: "présent", tip: "« necesito » = j'ai besoin de (pas de « de » après)." },
      { fr: "Où sont les fruits ?", es: ["¿Dónde están las frutas?", "¿Dónde está la fruta?", "¿Dónde se encuentran las frutas?"], tense: "présent", tip: "« están » = sont (localisation, ESTAR)." },
      { fr: "Je cherche du fromage.", es: ["Busco queso.", "Estoy buscando queso."], tense: "présent", tip: "« busco » = je cherche (pas de « pour » après)." },
      { fr: "Ça fait trop cher.", es: ["Es demasiado caro.", "Está demasiado caro.", "Cuesta demasiado.", "Sale demasiado caro.", "Esto es demasiado caro.", "Eso es demasiado caro.", "Es demasiado cara."], tense: "présent", tip: "« demasiado » = trop." },
      { fr: "Je paie par carte.", es: ["Pago con tarjeta.", "Pago con la tarjeta.", "Pago con mi tarjeta.", "Pago con una tarjeta.", "Estoy pagando con tarjeta."], tense: "présent", tip: "« con tarjeta » = par carte." },
    ],
  },
  {
    day: 4,
    level: 1,
    theme: "Demander son chemin",
    tense: "Présent",
    sentences: [
      { fr: "Excuse-moi, où est la gare ?", es: ["Perdona, ¿dónde está la estación?", "Perdona, ¿dónde está la estación de tren?", "Perdona, ¿dónde está la estación de trenes?", "Perdona, ¿dónde queda la estación de tren?", "Perdona, ¿dónde queda la estación de trenes?", "Perdona, ¿dónde queda la estación?", "Perdona, ¿dónde se encuentra la estación de tren?", "Perdona, ¿dónde se encuentra la estación de trenes?", "Perdona, ¿dónde se encuentra la estación?", "Perdón, ¿dónde está la estación de tren?", "Perdón, ¿dónde está la estación de trenes?", "Perdón, ¿dónde está la estación?", "Perdón, ¿dónde queda la estación de tren?", "Perdón, ¿dónde queda la estación de trenes?", "Perdón, ¿dónde queda la estación?", "Perdón, ¿dónde se encuentra la estación de tren?", "Perdón, ¿dónde se encuentra la estación de trenes?", "Perdón, ¿dónde se encuentra la estación?", "Disculpa, ¿dónde está la estación de tren?", "Disculpa, ¿dónde está la estación de trenes?", "Disculpa, ¿dónde está la estación?", "Disculpa, ¿dónde queda la estación de tren?", "Disculpa, ¿dónde queda la estación de trenes?", "Disculpa, ¿dónde queda la estación?", "Disculpa, ¿dónde se encuentra la estación de tren?", "Disculpa, ¿dónde se encuentra la estación de trenes?", "Disculpa, ¿dónde se encuentra la estación?", "Perdóname, ¿dónde está la estación de tren?", "Perdóname, ¿dónde está la estación de trenes?", "Perdóname, ¿dónde está la estación?", "Perdóname, ¿dónde queda la estación de tren?", "Perdóname, ¿dónde queda la estación de trenes?", "Perdóname, ¿dónde queda la estación?", "Perdóname, ¿dónde se encuentra la estación de tren?", "Perdóname, ¿dónde se encuentra la estación de trenes?", "Perdóname, ¿dónde se encuentra la estación?", "Discúlpame, ¿dónde está la estación de tren?", "Discúlpame, ¿dónde está la estación de trenes?", "Discúlpame, ¿dónde está la estación?", "Discúlpame, ¿dónde queda la estación de tren?", "Discúlpame, ¿dónde queda la estación de trenes?", "Discúlpame, ¿dónde queda la estación?", "Discúlpame, ¿dónde se encuentra la estación de tren?", "Discúlpame, ¿dónde se encuentra la estación de trenes?", "Discúlpame, ¿dónde se encuentra la estación?"], tense: "présent", tip: "« está » pour un lieu précis (ESTAR)." },
      { fr: "C'est loin d'ici ?", es: ["¿Está lejos de aquí?", "¿Queda lejos de aquí?", "¿Está lejos?", "¿Eso está lejos de aquí?"], tense: "présent", tip: "« lejos » = loin, « cerca » = près." },
      { fr: "Tourne à droite.", es: ["Gira a la derecha.", "Dobla a la derecha.", "Tuerce a la derecha.", "Voltea a la derecha."], tense: "présent", tip: "« a la derecha » = à droite." },
      { fr: "Va tout droit.", es: ["Sigue todo recto.", "Ve todo recto.", "Sigue todo derecho.", "Sigue recto.", "Sigue derecho.", "Ve todo derecho.", "Ve recto.", "Ve derecho.", "Continúa todo recto.", "Continúa todo derecho.", "Continúa recto.", "Continúa derecho.", "Vete todo recto.", "Vete todo derecho.", "Vete recto.", "Vete derecho.", "Camina todo recto.", "Camina todo derecho.", "Camina recto.", "Camina derecho.", "Sigue de frente.", "Ve de frente.", "Continúa de frente."], tense: "présent", tip: "« todo recto » = tout droit." },
      { fr: "Merci, tu es très gentil.", es: ["Gracias, eres muy amable.", "Gracias, eres muy majo.", "Gracias, eres muy maja.", "Gracias, eres muy gentil.", "Gracias, eres muy bueno.", "Gracias, eres muy buena.", "Gracias, es muy amable de tu parte."], tense: "présent", tip: "« eres » = tu es (SER)." },
    ],
  },

  /* ---------- NIVEAU 2 — PASSÉ ---------- */
  {
    day: 5,
    level: 2,
    theme: "Raconter sa journée d'hier",
    tense: "Passé",
    sentences: [
      { fr: "Hier, j'ai mangé au restaurant.", es: ["Ayer comí en el restaurante.", "Ayer comí en un restaurante.", "Ayer comí en un restaurant.", "Ayer comí en el restaurant."], tense: "passé", tip: "« comí » = j'ai mangé (passé simple, prétérit)." },
      { fr: "Je me suis levé tôt.", es: ["Me levanté temprano.", "Me levanté pronto.", "Me he levantado temprano.", "Me he levantado pronto."], tense: "passé", tip: "« me levanté » = je me suis levé." },
      { fr: "Nous avons vu un bon film.", es: ["Vimos una buena película.", "Vimos una película buena.", "Vimos una buena peli.", "Hemos visto una buena película.", "Hemos visto una película buena.", "Hemos visto una buena peli."], tense: "passé", tip: "« vimos » = nous avons vu (VER)." },
      { fr: "Elle est arrivée en retard.", es: ["Llegó tarde.", "Llegó con retraso.", "Ha llegado tarde.", "Ha llegado con retraso."], tense: "passé", tip: "« llegó » = il/elle est arrivé(e)." },
      { fr: "J'ai beaucoup travaillé.", es: ["Trabajé mucho.", "He trabajado mucho.", "He trabajado un montón.", "Trabajé un montón."], tense: "passé", tip: "« trabajé » = j'ai travaillé." },
    ],
  },
  {
    day: 6,
    level: 2,
    theme: "Le week-end dernier",
    tense: "Passé",
    sentences: [
      { fr: "Le week-end dernier, je suis allé à la plage.", es: ["El fin de semana pasado fui a la playa.", "El pasado fin de semana fui a la playa.", "El último fin de semana fui a la playa.", "El finde pasado fui a la playa.", "Fui a la playa el fin de semana pasado.", "Fui a la playa el pasado fin de semana.", "Fui a la playa el finde pasado."], tense: "passé", tip: "« fui » = je suis allé (IR) et aussi j'ai été (SER)." },
      { fr: "On a fait une fête chez moi.", es: ["Hicimos una fiesta en mi casa.", "Hicimos una fiesta en casa.", "Hemos hecho una fiesta en mi casa.", "Hemos hecho una fiesta en casa.", "Dimos una fiesta en mi casa.", "Dimos una fiesta en casa.", "Montamos una fiesta en mi casa.", "Montamos una fiesta en casa.", "Organizamos una fiesta en mi casa.", "Organizamos una fiesta en casa."], tense: "passé", tip: "« hicimos » = nous avons fait (HACER)." },
      { fr: "J'ai bu un peu trop.", es: ["Bebí un poco demasiado.", "Bebí un poco de más.", "He bebido un poco demasiado.", "He bebido un poco de más.", "Tomé un poco demasiado.", "Tomé un poco de más."], tense: "passé", tip: "« bebí » = j'ai bu." },
      { fr: "Mes amis sont venus me voir.", es: ["Mis amigos vinieron a verme.", "Mis amigos vinieron a visitarme.", "Mis amigos han venido a verme.", "Mis amigos han venido a visitarme.", "Mis amigos me vinieron a ver.", "Mis amigos me han venido a ver."], tense: "passé", tip: "« vinieron » = ils sont venus (VENIR)." },
      { fr: "On s'est bien amusés.", es: ["Nos divertimos mucho.", "Nos divertimos un montón.", "Nos divertimos muchísimo.", "Nos hemos divertido mucho.", "Nos hemos divertido un montón.", "Nos hemos divertido muchísimo.", "Lo pasamos muy bien.", "Lo pasamos bien.", "Lo pasamos genial.", "Lo pasamos de maravilla.", "Nos lo pasamos muy bien.", "Nos lo pasamos bien.", "Nos lo pasamos genial.", "Nos lo pasamos de maravilla.", "La pasamos muy bien.", "La pasamos bien.", "La pasamos genial.", "La pasamos de maravilla.", "Lo hemos pasado muy bien.", "Lo hemos pasado bien.", "Lo hemos pasado genial.", "Lo hemos pasado de maravilla.", "Nos lo hemos pasado muy bien.", "Nos lo hemos pasado bien.", "Nos lo hemos pasado genial.", "Nos lo hemos pasado de maravilla."], tense: "passé", tip: "« nos divertimos » = on s'est amusés." },
    ],
  },
  {
    day: 7,
    level: 2,
    theme: "Souvenirs d'enfance",
    tense: "Passé (imparfait)",
    sentences: [
      { fr: "Quand j'étais petit, je jouais au foot.", es: ["Cuando era pequeño, jugaba al fútbol.", "Cuando era pequeño, jugaba a fútbol.", "Cuando era pequeño, jugaba fútbol.", "Cuando era pequeña, jugaba al fútbol.", "Cuando era pequeña, jugaba a fútbol.", "Cuando era pequeña, jugaba fútbol.", "Cuando era niño, jugaba al fútbol.", "Cuando era niño, jugaba a fútbol.", "Cuando era niño, jugaba fútbol.", "Cuando era niña, jugaba al fútbol.", "Cuando era niña, jugaba a fútbol.", "Cuando era niña, jugaba fútbol.", "De pequeño, jugaba al fútbol.", "De pequeño, jugaba a fútbol.", "De pequeño, jugaba fútbol.", "De pequeña, jugaba al fútbol.", "De pequeña, jugaba a fútbol.", "De pequeña, jugaba fútbol.", "De niño, jugaba al fútbol.", "De niño, jugaba a fútbol.", "De niño, jugaba fútbol.", "De niña, jugaba al fútbol.", "De niña, jugaba a fútbol.", "De niña, jugaba fútbol.", "Jugaba al fútbol cuando era pequeño.", "Jugaba al fútbol cuando era pequeña.", "Jugaba al fútbol cuando era niño.", "Jugaba al fútbol cuando era niña.", "Jugaba al fútbol de pequeño.", "Jugaba al fútbol de pequeña."], tense: "imparfait", tip: "« era » et « jugaba » = imparfait (habitude passée)." },
      { fr: "On habitait près de la mer.", es: ["Vivíamos cerca del mar.", "Habitábamos cerca del mar."], tense: "imparfait", tip: "« vivíamos » = nous habitions." },
      { fr: "Ma grand-mère cuisinait très bien.", es: ["Mi abuela cocinaba muy bien."], tense: "imparfait", tip: "« cocinaba » = elle cuisinait (habitude)." },
      { fr: "Tous les étés, on partait en Espagne.", es: ["Todos los veranos íbamos a España.", "Todos los veranos nos íbamos a España.", "Todos los veranos viajábamos a España.", "Cada verano íbamos a España.", "Cada verano nos íbamos a España.", "Cada verano viajábamos a España.", "Íbamos a España todos los veranos.", "Íbamos a España cada verano.", "Nos íbamos a España todos los veranos.", "Nos íbamos a España cada verano.", "Viajábamos a España todos los veranos.", "Viajábamos a España cada verano."], tense: "imparfait", tip: "« íbamos » = nous allions (imparfait de IR)." },
      { fr: "Je n'avais pas peur du noir.", es: ["No tenía miedo de la oscuridad.", "No tenía miedo a la oscuridad.", "No le tenía miedo a la oscuridad.", "No me daba miedo la oscuridad."], tense: "imparfait", tip: "« tenía » = j'avais." },
    ],
  },

  /* ---------- NIVEAU 3 — FUTUR ---------- */
  {
    day: 8,
    level: 3,
    theme: "Mes projets",
    tense: "Futur",
    sentences: [
      { fr: "Demain, je vais travailler.", es: ["Mañana voy a trabajar."], tense: "futur", tip: "« voy a + infinitif » = futur proche (je vais...)." },
      { fr: "L'année prochaine, j'apprendrai l'espagnol.", es: ["El año que viene aprenderé español.", "El próximo año aprenderé español.", "El año que viene aprenderé el español.", "El próximo año aprenderé el español.", "El año próximo aprenderé el español.", "El año próximo aprenderé español.", "Aprenderé español el año que viene.", "Aprenderé español el próximo año.", "Aprenderé español el año próximo."], tense: "futur", tip: "« aprenderé » = j'apprendrai (futur simple)." },
      { fr: "Nous partirons en vacances en août.", es: ["Nos iremos de vacaciones en agosto.", "Iremos de vacaciones en agosto.", "Saldremos de vacaciones en agosto.", "Partiremos de vacaciones en agosto.", "En agosto nos iremos de vacaciones.", "En agosto iremos de vacaciones."], tense: "futur", tip: "« iremos » = nous irons/partirons." },
      { fr: "Je pense que ça va marcher.", es: ["Creo que va a funcionar.", "Creo que va a ir bien.", "Creo que va a salir bien.", "Pienso que va a funcionar.", "Pienso que va a ir bien.", "Pienso que va a salir bien.", "Me parece que va a funcionar.", "Me parece que va a ir bien.", "Me parece que va a salir bien."], tense: "futur", tip: "« va a funcionar » = ça va marcher." },
      { fr: "Un jour, je serai bilingue.", es: ["Algún día seré bilingüe.", "Un día seré bilingüe.", "Seré bilingüe algún día.", "Seré bilingüe un día."], tense: "futur", tip: "« seré » = je serai (SER au futur)." },
    ],
  },
  {
    day: 9,
    level: 3,
    theme: "Organiser un voyage",
    tense: "Futur",
    sentences: [
      { fr: "Je réserverai un hôtel ce soir.", es: ["Reservaré un hotel esta noche.", "Esta noche reservaré un hotel."], tense: "futur", tip: "« reservaré » = je réserverai." },
      { fr: "On prendra le train de huit heures.", es: ["Cogeremos el tren de las ocho.", "Tomaremos el tren de las ocho.", "Cogeremos el tren de las 8.", "Tomaremos el tren de las 8."], tense: "futur", tip: "En Espagne « coger » = prendre (attention en Amérique latine)." },
      { fr: "Est-ce que tu viendras avec moi ?", es: ["¿Vendrás conmigo?"], tense: "futur", tip: "« vendrás » = tu viendras, « conmigo » = avec moi." },
      { fr: "Nous visiterons le musée demain.", es: ["Visitaremos el museo mañana."], tense: "futur", tip: "« visitaremos » = nous visiterons." },
      { fr: "Ça va être un super voyage.", es: ["Va a ser un viaje genial.", "Va a ser un viaje estupendo.", "Va a ser un viaje fantástico.", "Va a ser un viaje increíble.", "Va a ser un viaje maravilloso.", "Va a ser un viaje magnífico.", "Va a ser un viaje excelente.", "Va a ser un gran viaje.", "Va a ser un súper viaje.", "Va a ser un estupendo viaje.", "Va a ser un fantástico viaje.", "Va a ser un maravilloso viaje.", "Va a ser un increíble viaje.", "Va a ser un viaje muy bueno.", "Va a ser un viaje chulo."], tense: "futur", tip: "« va a ser » = ça va être." },
    ],
  },

  /* ---------- NIVEAU 4 — MIX de temps, situations réelles ---------- */
  {
    day: 10,
    level: 4,
    theme: "Au restaurant",
    tense: "Mix",
    sentences: [
      { fr: "On a réservé une table pour deux.", es: ["Hemos reservado una mesa para dos.", "Reservamos una mesa para dos.", "Hemos reservado una mesa para 2.", "Hemos reservado una mesa para dos personas.", "Hemos reservado mesa para dos.", "Hemos reservado mesa para 2.", "Hemos reservado mesa para dos personas.", "Reservamos una mesa para 2.", "Reservamos una mesa para dos personas.", "Reservamos mesa para dos.", "Reservamos mesa para 2.", "Reservamos mesa para dos personas."], tense: "passé", tip: "« hemos reservado » = nous avons réservé (passé composé)." },
      { fr: "Qu'est-ce que tu me conseilles ?", es: ["¿Qué me recomiendas?", "¿Qué me aconsejas?", "¿Qué me sugieres?"], tense: "présent", tip: "« recomiendas » = tu recommandes/conseilles." },
      { fr: "Je prendrai le poisson.", es: ["Tomaré el pescado.", "Voy a tomar el pescado.", "Comeré el pescado.", "Pediré el pescado.", "Cogeré el pescado.", "Voy a pedir el pescado.", "Voy a comer el pescado."], tense: "futur", tip: "« pescado » = poisson (dans l'assiette), « pez » = vivant." },
      { fr: "C'était délicieux.", es: ["Estaba delicioso.", "Estuvo delicioso.", "Estaba riquísimo.", "Estaba buenísimo.", "Estaba muy rico.", "Estaba exquisito.", "Estaba deliciosa.", "Estuvo riquísimo.", "Estuvo buenísimo.", "Estuvo muy rico.", "Estuvo exquisito.", "Estuvo deliciosa.", "Fue delicioso."], tense: "passé", tip: "« estaba » = c'était (impression, imparfait)." },
      { fr: "Vous pouvez nous apporter l'addition ? (usted)", es: ["¿Nos puede traer la cuenta?", "¿Nos trae la cuenta?", "¿Nos podría traer la cuenta?", "¿Puede traernos la cuenta?", "¿Podría traernos la cuenta?", "¿Nos trae la cuenta, por favor?"], tense: "présent", tip: "« nos puede traer » = pouvez-vous nous apporter." },
    ],
  },
  {
    day: 11,
    level: 4,
    theme: "Chez le médecin",
    tense: "Mix",
    sentences: [
      { fr: "J'ai mal à la tête depuis hier.", es: ["Me duele la cabeza desde ayer.", "Tengo dolor de cabeza desde ayer."], tense: "présent", tip: "« me duele » = j'ai mal (DOLER, comme « ça me fait mal »)." },
      { fr: "Je suis tombé malade la semaine dernière.", es: ["Me puse enfermo la semana pasada.", "Me puse enferma la semana pasada.", "Me puse malo la semana pasada.", "Me puse mala la semana pasada.", "Caí enfermo la semana pasada.", "Caí enferma la semana pasada.", "Caí malo la semana pasada.", "Caí mala la semana pasada.", "Me enfermé la semana pasada.", "Enfermé la semana pasada.", "La semana pasada me puse enfermo.", "La semana pasada me puse enferma.", "La semana pasada me puse malo.", "La semana pasada me puse mala.", "La semana pasada caí enfermo.", "La semana pasada caí enferma.", "La semana pasada caí malo.", "La semana pasada caí mala.", "La semana pasada me enfermé."], tense: "passé", tip: "« me puse enfermo » = je suis tombé malade." },
      { fr: "Tu dois te reposer.", es: ["Tienes que descansar.", "Tienes que reposar.", "Debes descansar.", "Debes reposar."], tense: "présent", tip: "« tienes que + infinitif » = tu dois." },
      { fr: "Je prendrai ce médicament deux fois par jour.", es: ["Tomaré este medicamento dos veces al día.", "Tomaré este medicamento dos veces por día.", "Tomaré este medicamento 2 veces al día.", "Tomaré este medicamento 2 veces por día.", "Tomaré esta medicina dos veces al día.", "Tomaré esta medicina dos veces por día.", "Tomaré esta medicina 2 veces al día.", "Tomaré esta medicina 2 veces por día.", "Tomaré esta medicación dos veces al día.", "Tomaré esta medicación dos veces por día.", "Tomaré esta medicación 2 veces al día.", "Tomaré esta medicación 2 veces por día.", "Me tomaré este medicamento dos veces al día.", "Me tomaré este medicamento dos veces por día.", "Me tomaré este medicamento 2 veces al día.", "Me tomaré este medicamento 2 veces por día.", "Me tomaré esta medicina dos veces al día.", "Me tomaré esta medicina dos veces por día.", "Me tomaré esta medicina 2 veces al día.", "Me tomaré esta medicina 2 veces por día.", "Me tomaré esta medicación dos veces al día.", "Me tomaré esta medicación dos veces por día.", "Me tomaré esta medicación 2 veces al día.", "Me tomaré esta medicación 2 veces por día."], tense: "futur", tip: "« dos veces al día » = deux fois par jour." },
      { fr: "J'espère guérir vite.", es: ["Espero recuperarme pronto.", "Espero curarme pronto.", "Espero recuperarme rápido.", "Espero recuperarme rápidamente.", "Espero curarme rápido.", "Espero curarme rápidamente.", "Espero mejorarme pronto.", "Espero mejorarme rápido.", "Espero mejorarme rápidamente.", "Espero mejorar pronto.", "Espero mejorar rápido.", "Espero mejorar rápidamente.", "Espero ponerme bien pronto.", "Espero ponerme bien rápido.", "Espero ponerme bien rápidamente.", "Espero sanar pronto.", "Espero sanar rápido.", "Espero sanar rápidamente."], tense: "futur", tip: "« recuperarme » = me rétablir." },
    ],
  },
  {
    day: 12,
    level: 4,
    theme: "Au téléphone / au travail",
    tense: "Mix",
    sentences: [
      { fr: "Je t'appelle pour le rendez-vous de demain.", es: ["Te llamo por la cita de mañana.", "Te llamo para la cita de mañana.", "Te llamo sobre la cita de mañana.", "Te estoy llamando por la cita de mañana.", "Te estoy llamando para la cita de mañana.", "Te estoy llamando sobre la cita de mañana."], tense: "présent", tip: "« la cita » = le rendez-vous (aussi amoureux)." },
      { fr: "J'ai envoyé le mail ce matin.", es: ["Envié el correo esta mañana.", "He enviado el correo esta mañana.", "Envié el correo electrónico esta mañana.", "Envié el email esta mañana.", "Envié el e-mail esta mañana.", "Envié el mail esta mañana.", "He enviado el correo electrónico esta mañana.", "He enviado el email esta mañana.", "He enviado el e-mail esta mañana.", "He enviado el mail esta mañana.", "Mandé el correo esta mañana.", "Mandé el correo electrónico esta mañana.", "Mandé el email esta mañana.", "Mandé el e-mail esta mañana.", "Mandé el mail esta mañana.", "He mandado el correo esta mañana.", "He mandado el correo electrónico esta mañana.", "He mandado el email esta mañana.", "He mandado el e-mail esta mañana.", "He mandado el mail esta mañana.", "Esta mañana envié el correo.", "Esta mañana envié el correo electrónico.", "Esta mañana envié el email.", "Esta mañana envié el e-mail.", "Esta mañana envié el mail.", "Esta mañana he enviado el correo.", "Esta mañana he enviado el correo electrónico.", "Esta mañana he enviado el email.", "Esta mañana he enviado el e-mail.", "Esta mañana he enviado el mail.", "Esta mañana mandé el correo.", "Esta mañana mandé el correo electrónico.", "Esta mañana mandé el email.", "Esta mañana mandé el e-mail.", "Esta mañana mandé el mail.", "Esta mañana he mandado el correo.", "Esta mañana he mandado el correo electrónico.", "Esta mañana he mandado el email.", "Esta mañana he mandado el e-mail.", "Esta mañana he mandado el mail."], tense: "passé", tip: "« el correo » = le mail/courrier." },
      { fr: "Est-ce qu'on peut décaler à jeudi ?", es: ["¿Podemos cambiarlo al jueves?", "¿Podemos moverlo al jueves?", "¿Podemos cambiarlo para el jueves?", "¿Podemos moverlo para el jueves?", "¿Podemos aplazarlo al jueves?", "¿Podemos aplazarlo para el jueves?", "¿Podemos pasarlo al jueves?", "¿Podemos pasarlo para el jueves?", "¿Podemos posponerlo al jueves?", "¿Podemos posponerlo para el jueves?", "¿Podemos dejarlo para el jueves?", "¿Podríamos cambiarlo al jueves?", "¿Podríamos cambiarlo para el jueves?", "¿Podríamos moverlo al jueves?", "¿Podríamos moverlo para el jueves?", "¿Podríamos aplazarlo al jueves?", "¿Podríamos aplazarlo para el jueves?", "¿Podríamos pasarlo al jueves?", "¿Podríamos pasarlo para el jueves?", "¿Podríamos posponerlo al jueves?", "¿Podríamos posponerlo para el jueves?", "¿Podríamos dejarlo para el jueves?", "¿Lo podemos cambiar al jueves?", "¿Lo podemos mover al jueves?", "¿Lo podemos mover para el jueves?", "¿Lo podemos pasar al jueves?", "¿Lo podemos dejar para el jueves?", "¿Podemos cambiar al jueves?", "¿Podemos pasar al jueves?", "¿Podemos cambiarla al jueves?"], tense: "présent", tip: "« cambiarlo » = le changer/décaler." },
      { fr: "Je te recontacterai plus tard.", es: ["Te volveré a contactar más tarde.", "Te contactaré más tarde.", "Te volveré a contactar luego.", "Te volveré a contactar después.", "Te contactaré de nuevo más tarde.", "Te contactaré de nuevo luego.", "Te contactaré de nuevo después.", "Te contactaré otra vez más tarde.", "Te contactaré otra vez luego.", "Te contactaré otra vez después.", "Te contactaré luego.", "Te contactaré después.", "Te volveré a escribir más tarde.", "Te volveré a escribir luego.", "Te volveré a escribir después.", "Volveré a contactarte más tarde.", "Volveré a contactarte luego.", "Volveré a contactarte después.", "Volveré a contactar contigo más tarde.", "Volveré a contactar contigo luego.", "Volveré a contactar contigo después.", "Contactaré contigo más tarde.", "Contactaré contigo luego.", "Contactaré contigo después.", "Me pondré en contacto contigo más tarde.", "Me pondré en contacto contigo luego.", "Me pondré en contacto contigo después.", "Me volveré a poner en contacto contigo más tarde.", "Me volveré a poner en contacto contigo luego.", "Me volveré a poner en contacto contigo después."], tense: "futur", tip: "« volveré a + infinitif » = je referai (encore)." },
      { fr: "Désolé, je n'ai pas eu le temps.", es: ["Lo siento, no tuve tiempo.", "Perdona, no he tenido tiempo.", "Lo siento, no he tenido tiempo.", "Perdona, no tuve tiempo.", "Perdón, no tuve tiempo.", "Perdón, no he tenido tiempo.", "Disculpa, no tuve tiempo.", "Disculpa, no he tenido tiempo."], tense: "passé", tip: "« no tuve tiempo » = je n'ai pas eu le temps." },
    ],
  },

  /* ---------- NIVEAU 5 — Conversation, opinions, nuances ---------- */
  {
    day: 13,
    level: 5,
    theme: "Donner son avis",
    tense: "Mix",
    sentences: [
      { fr: "Je pense que tu as raison.", es: ["Creo que tienes razón.", "Creo que llevas razón.", "Creo que estás en lo cierto.", "Pienso que tienes razón.", "Pienso que llevas razón.", "Pienso que estás en lo cierto.", "Me parece que tienes razón.", "Me parece que llevas razón.", "Me parece que estás en lo cierto."], tense: "présent", tip: "« tener razón » = avoir raison." },
      { fr: "À mon avis, c'est une bonne idée.", es: ["En mi opinión, es una buena idea.", "En mi opinión, es buena idea.", "A mi parecer, es una buena idea.", "A mi parecer, es buena idea.", "Para mí, es una buena idea.", "Para mí, es buena idea.", "A mi juicio, es una buena idea.", "A mi juicio, es buena idea.", "Es una buena idea, en mi opinión."], tense: "présent", tip: "« en mi opinión » = à mon avis." },
      { fr: "Je ne suis pas d'accord avec toi.", es: ["No estoy de acuerdo contigo."], tense: "présent", tip: "« contigo » = avec toi." },
      { fr: "Ça dépend de la situation.", es: ["Depende de la situación.", "Eso depende de la situación.", "Esto depende de la situación."], tense: "présent", tip: "« depende de » = ça dépend de." },
      { fr: "Je préférerais rester à la maison.", es: ["Preferiría quedarme en casa.", "Preferiría quedarme en mi casa.", "Preferiría permanecer en casa.", "Preferiría permanecer en mi casa."], tense: "conditionnel", tip: "« preferiría » = je préférerais (conditionnel)." },
    ],
  },
  {
    day: 14,
    level: 5,
    theme: "Faire des projets ensemble",
    tense: "Mix",
    sentences: [
      { fr: "Si j'ai le temps, j'irai te voir.", es: ["Si tengo tiempo, iré a verte.", "Si tengo tiempo, iré a visitarte.", "Si tengo tiempo, pasaré a verte.", "Si tengo tiempo, pasaré a visitarte.", "Si tengo tiempo, te iré a ver.", "Iré a verte si tengo tiempo.", "Iré a visitarte si tengo tiempo."], tense: "futur", tip: "Après « si » on garde le présent, puis futur." },
      { fr: "On pourrait se voir ce week-end.", es: ["Podríamos vernos este fin de semana.", "Nos podríamos ver este fin de semana.", "Podríamos quedar este fin de semana.", "Este fin de semana podríamos vernos.", "Este fin de semana nos podríamos ver.", "Este fin de semana podríamos quedar."], tense: "conditionnel", tip: "« podríamos » = on pourrait." },
      { fr: "J'aimerais apprendre à cuisiner.", es: ["Me gustaría aprender a cocinar.", "Me encantaría aprender a cocinar.", "Quisiera aprender a cocinar.", "Querría aprender a cocinar."], tense: "conditionnel", tip: "« me gustaría » = j'aimerais." },
      { fr: "Ça fait longtemps qu'on ne s'est pas vus.", es: ["Hace mucho que no nos vemos.", "Hace mucho que no nos hemos visto.", "Hace mucho tiempo que no nos vemos.", "Hace mucho tiempo que no nos hemos visto.", "Hace tiempo que no nos vemos.", "Hace tiempo que no nos hemos visto.", "Llevamos mucho tiempo sin vernos.", "Llevamos mucho sin vernos.", "No nos vemos desde hace mucho tiempo.", "No nos vemos desde hace mucho.", "No nos hemos visto desde hace mucho tiempo.", "No nos hemos visto desde hace mucho."], tense: "présent", tip: "« hace mucho que » = ça fait longtemps que." },
      { fr: "J'ai hâte de te revoir.", es: ["Tengo muchas ganas de verte.", "Tengo ganas de volver a verte.", "Tengo muchas ganas de volver a verte.", "Tengo muchas ganas de verte de nuevo.", "Tengo muchas ganas de verte otra vez.", "Tengo ganas de verte.", "Tengo ganas de verte de nuevo.", "Tengo ganas de verte otra vez.", "Estoy deseando verte.", "Estoy deseando volver a verte.", "Estoy deseando verte de nuevo.", "No veo la hora de verte.", "No veo la hora de volver a verte."], tense: "présent", tip: "« tener ganas de » = avoir envie / hâte de." },
    ],
  },
  {
    day: 15,
    level: 5,
    theme: "Résoudre un imprévu",
    tense: "Mix",
    sentences: [
      { fr: "J'ai perdu mon téléphone dans le métro.", es: ["He perdido el móvil en el metro.", "Perdí el móvil en el metro.", "He perdido el teléfono en el metro.", "He perdido el celular en el metro.", "He perdido el teléfono móvil en el metro.", "He perdido mi móvil en el metro.", "He perdido mi teléfono en el metro.", "He perdido mi celular en el metro.", "He perdido mi teléfono móvil en el metro.", "Perdí el teléfono en el metro.", "Perdí el celular en el metro.", "Perdí el teléfono móvil en el metro.", "Perdí mi móvil en el metro.", "Perdí mi teléfono en el metro.", "Perdí mi celular en el metro.", "Perdí mi teléfono móvil en el metro.", "Se me ha perdido el móvil en el metro.", "Se me ha perdido el teléfono en el metro.", "Se me perdió el móvil en el metro.", "Se me perdió el teléfono en el metro."], tense: "passé", tip: "En Espagne « el móvil » = le téléphone portable." },
      { fr: "Est-ce que quelqu'un l'a trouvé ?", es: ["¿Alguien lo ha encontrado?", "¿Alguien lo encontró?", "¿Lo ha encontrado alguien?", "¿Lo encontró alguien?", "¿Alguien lo ha hallado?"], tense: "passé", tip: "« alguien » = quelqu'un, « lo » = le (objet)." },
      { fr: "Je ne sais pas quoi faire.", es: ["No sé qué hacer."], tense: "présent", tip: "« no sé » = je ne sais pas." },
      { fr: "Il faudra que j'en achète un nouveau.", es: ["Tendré que comprar uno nuevo.", "Tendré que comprar otro.", "Tendré que comprarme uno nuevo.", "Tendré que comprarme otro.", "Me tendré que comprar uno nuevo.", "Me tendré que comprar otro.", "Será necesario que compre uno nuevo.", "Será necesario que me compre uno nuevo.", "Hará falta que compre uno nuevo.", "Hará falta que me compre uno nuevo."], tense: "futur", tip: "« tendré que » = il faudra que je." },
      { fr: "Heureusement, tout va bien maintenant.", es: ["Por suerte, todo va bien ahora.", "Por suerte, ahora todo va bien.", "Por suerte, todo está bien ahora.", "Por suerte, ahora todo está bien.", "Por suerte, ahora va todo bien.", "Por suerte, ahora está todo bien.", "Afortunadamente, todo va bien ahora.", "Afortunadamente, ahora todo va bien.", "Afortunadamente, todo está bien ahora.", "Afortunadamente, ahora todo está bien.", "Afortunadamente, ahora va todo bien.", "Afortunadamente, ahora está todo bien.", "Menos mal, todo va bien ahora.", "Menos mal, ahora todo va bien.", "Menos mal, todo está bien ahora.", "Menos mal, ahora todo está bien.", "Menos mal, ahora va todo bien.", "Menos mal, ahora está todo bien.", "Felizmente, todo va bien ahora.", "Felizmente, ahora todo va bien.", "Felizmente, todo está bien ahora.", "Felizmente, ahora todo está bien.", "Felizmente, ahora va todo bien.", "Felizmente, ahora está todo bien."], tense: "présent", tip: "« por suerte » = heureusement." },
    ],
  },

  /* ---------- NIVEAU 5 (suite) — vie quotidienne, débrouille ---------- */
  {
    day: 16,
    level: 5,
    theme: "Au marché / négocier",
    tense: "Mix",
    sentences: [
      { fr: "Combien coûtent les tomates ?", es: ["¿Cuánto cuestan los tomates?", "¿Cuánto valen los tomates?", "¿A cuánto están los tomates?", "¿A cómo están los tomates?", "¿Qué precio tienen los tomates?", "¿A cuánto salen los tomates?"], tense: "présent", tip: "« cuestan » = coûtent (pluriel de cuesta)." },
      { fr: "C'est trop cher pour moi.", es: ["Es demasiado caro para mí.", "Está demasiado caro para mí.", "Cuesta demasiado para mí.", "Sale demasiado caro para mí."], tense: "présent", tip: "« para mí » = pour moi (mí avec accent)." },
      { fr: "Vous pouvez me faire une remise ? (usted)", es: ["¿Me puede hacer un descuento?", "¿Me puede rebajar el precio?", "¿Me puede hacer una rebaja?", "¿Me puede dar un descuento?", "¿Me puede dar una rebaja?", "¿Me podría hacer un descuento?", "¿Me podría hacer una rebaja?", "¿Me podría dar un descuento?", "¿Me podría dar una rebaja?", "¿Puede hacerme un descuento?", "¿Puede hacerme una rebaja?", "¿Puede darme un descuento?", "¿Puede darme una rebaja?", "¿Podría hacerme un descuento?", "¿Podría hacerme una rebaja?", "¿Podría darme un descuento?", "¿Podría darme una rebaja?", "¿Me hace un descuento?", "¿Me hace una rebaja?", "¿Me haría un descuento?", "¿Me haría una rebaja?", "¿Me podría rebajar el precio?"], tense: "présent", tip: "« un descuento » = une réduction." },
      { fr: "Je vais en prendre un kilo.", es: ["Me llevo un kilo.", "Voy a llevar un kilo.", "Me llevo 1 kilo.", "Me voy a llevar un kilo.", "Me voy a llevar 1 kilo.", "Me llevaré un kilo.", "Me llevaré 1 kilo.", "Voy a llevarme un kilo.", "Voy a llevarme 1 kilo.", "Voy a coger un kilo.", "Voy a coger 1 kilo.", "Voy a tomar un kilo.", "Voy a tomar 1 kilo.", "Voy a comprar un kilo.", "Voy a comprar 1 kilo.", "Cojo un kilo."], tense: "présent", tip: "« me llevo » = j'emporte / je prends." },
      { fr: "Gardez la monnaie. (usted)", es: ["Quédese con el cambio.", "Quédese el cambio.", "Quédese la vuelta.", "Quédese el vuelto.", "Quédese las vueltas.", "Quédese con la vuelta.", "Quédese con el vuelto.", "Quédese con las vueltas.", "Guárdese el cambio.", "Guárdese la vuelta.", "Guárdese el vuelto.", "Guárdese las vueltas.", "Guarde el cambio.", "Guarde la vuelta.", "Guarde el vuelto.", "Guarde las vueltas."], tense: "présent", tip: "« el cambio » = la monnaie rendue." },
    ],
  },
  {
    day: 17,
    level: 6,
    theme: "Louer un appartement",
    tense: "Mix",
    sentences: [
      { fr: "Je cherche un appartement à louer.", es: ["Busco un piso para alquilar.", "Busco un apartamento de alquiler.", "Busco un piso de alquiler.", "Busco un piso en alquiler.", "Busco un piso para arrendar.", "Busco un piso para rentar.", "Busco un apartamento para alquilar.", "Busco un apartamento en alquiler.", "Busco un apartamento para arrendar.", "Busco un apartamento para rentar.", "Busco un departamento para alquilar.", "Busco un departamento de alquiler.", "Busco un departamento en alquiler.", "Busco un departamento para arrendar.", "Busco un departamento para rentar.", "Estoy buscando un piso para alquilar.", "Estoy buscando un piso de alquiler.", "Estoy buscando un piso en alquiler.", "Estoy buscando un piso para arrendar.", "Estoy buscando un piso para rentar.", "Estoy buscando un apartamento para alquilar.", "Estoy buscando un apartamento de alquiler.", "Estoy buscando un apartamento en alquiler.", "Estoy buscando un apartamento para arrendar.", "Estoy buscando un apartamento para rentar.", "Estoy buscando un departamento para alquilar.", "Estoy buscando un departamento de alquiler.", "Estoy buscando un departamento en alquiler.", "Estoy buscando un departamento para arrendar.", "Estoy buscando un departamento para rentar."], tense: "présent", tip: "En Espagne « el piso » = l'appartement." },
      { fr: "Combien coûte le loyer par mois ?", es: ["¿Cuánto cuesta el alquiler al mes?", "¿Cuánto cuesta el alquiler por mes?", "¿Cuánto cuesta la renta al mes?", "¿Cuánto cuesta la renta por mes?", "¿Cuánto es el alquiler al mes?", "¿Cuánto es el alquiler por mes?", "¿Cuánto es la renta al mes?", "¿Cuánto es la renta por mes?", "¿Cuánto vale el alquiler al mes?", "¿Cuánto vale el alquiler por mes?", "¿Cuánto vale la renta al mes?", "¿Cuánto vale la renta por mes?", "¿Cuánto es el alquiler mensual?"], tense: "présent", tip: "« el alquiler » = le loyer, « al mes » = par mois." },
      { fr: "Est-ce que les charges sont comprises ?", es: ["¿Los gastos están incluidos?", "¿Están incluidos los gastos?", "¿Están los gastos incluidos?", "¿Los gastos van incluidos?", "¿Incluye los gastos?", "¿Incluye gastos?"], tense: "présent", tip: "« los gastos » = les charges/frais." },
      { fr: "J'aimerais le visiter demain.", es: ["Me gustaría visitarlo mañana.", "Me gustaría verlo mañana.", "Quisiera visitarlo mañana.", "Quisiera verlo mañana.", "Querría visitarlo mañana.", "Querría verlo mañana.", "Lo quisiera visitar mañana.", "Lo querría visitar mañana."], tense: "conditionnel", tip: "« visitarlo » = le visiter (lo = l'appart)." },
      { fr: "Quand est-ce que je peux emménager ?", es: ["¿Cuándo puedo mudarme?", "¿Cuándo me puedo mudar?", "¿Cuándo puedo instalarme?", "¿Cuándo me puedo instalar?", "¿Cuándo puedo entrar a vivir?"], tense: "présent", tip: "« mudarme » = déménager/emménager." },
    ],
  },
  {
    day: 18,
    level: 6,
    theme: "Exprimer ses émotions",
    tense: "Mix",
    sentences: [
      { fr: "Je suis très content de te voir.", es: ["Estoy muy contento de verte.", "Estoy muy contenta de verte.", "Estoy muy feliz de verte.", "Me alegro mucho de verte.", "Me alegra mucho verte."], tense: "présent", tip: "« estoy contento » = état passager (ESTAR)." },
      { fr: "Ça m'a rendu triste.", es: ["Me puso triste.", "Me entristeció.", "Eso me puso triste.", "Me ha puesto triste.", "Me dejó triste.", "Me hizo sentir triste.", "Me ha entristecido.", "Me dio pena.", "Me dio tristeza."], tense: "passé", tip: "« me puso triste » = ça m'a attristé." },
      { fr: "J'ai peur de me tromper.", es: ["Tengo miedo de equivocarme.", "Tengo miedo de cometer un error.", "Tengo miedo de cometer errores.", "Tengo miedo a equivocarme.", "Tengo miedo a cometer un error.", "Tengo miedo a cometer errores.", "Me da miedo equivocarme.", "Me da miedo cometer un error.", "Me da miedo cometer errores.", "Temo equivocarme.", "Temo cometer un error.", "Temo cometer errores."], tense: "présent", tip: "« equivocarme » = me tromper." },
      { fr: "Je suis fatigué aujourd'hui.", es: ["Estoy cansado hoy.", "Estoy cansada hoy."], tense: "présent", tip: "« cansado/cansada » selon si homme/femme." },
      { fr: "Ne t'inquiète pas, tout ira bien.", es: ["No te preocupes, todo saldrá bien.", "No te preocupes, todo irá bien.", "No te preocupes, todo estará bien.", "No te preocupes, todo va a salir bien.", "No te preocupes, todo va a ir bien.", "No te preocupes, todo va a estar bien.", "No te inquietes, todo saldrá bien.", "No te inquietes, todo irá bien.", "No te inquietes, todo estará bien.", "No te inquietes, todo va a salir bien.", "No te inquietes, todo va a ir bien.", "No te inquietes, todo va a estar bien."], tense: "futur", tip: "« saldrá bien » = ça se passera bien (SALIR)." },
    ],
  },
  {
    day: 19,
    level: 6,
    theme: "Raconter une anecdote",
    tense: "Passé (mix)",
    sentences: [
      { fr: "L'autre jour, il m'est arrivé un truc drôle.", es: ["El otro día me pasó algo gracioso.", "El otro día me pasó algo divertido.", "El otro día me pasó algo chistoso.", "El otro día me pasó una cosa graciosa.", "El otro día me pasó una cosa divertida.", "El otro día me ocurrió algo gracioso.", "El otro día me ocurrió algo divertido.", "El otro día me ocurrió algo chistoso.", "El otro día me ocurrió una cosa graciosa.", "El otro día me ocurrió una cosa divertida.", "El otro día me sucedió algo gracioso.", "El otro día me sucedió algo divertido.", "El otro día me sucedió algo chistoso.", "El otro día me sucedió una cosa graciosa.", "El otro día me sucedió una cosa divertida.", "Me pasó algo gracioso el otro día.", "Me pasó algo divertido el otro día.", "Me ocurrió algo gracioso el otro día.", "Me ocurrió algo divertido el otro día."], tense: "passé", tip: "« me pasó » = il m'est arrivé, « algo » = quelque chose." },
      { fr: "Je marchais dans la rue quand je l'ai vu.", es: ["Caminaba por la calle cuando lo vi.", "Caminaba por la calle cuando le vi.", "Andaba por la calle cuando lo vi.", "Andaba por la calle cuando le vi.", "Iba caminando por la calle cuando lo vi.", "Iba caminando por la calle cuando le vi.", "Iba andando por la calle cuando lo vi.", "Iba andando por la calle cuando le vi.", "Estaba caminando por la calle cuando lo vi.", "Estaba caminando por la calle cuando le vi.", "Estaba andando por la calle cuando lo vi.", "Estaba andando por la calle cuando le vi.", "Iba por la calle cuando lo vi.", "Iba por la calle cuando le vi."], tense: "mix", tip: "Imparfait (décor) + passé simple (action ponctuelle)." },
      { fr: "Au début, je n'ai pas compris.", es: ["Al principio no entendí.", "Al principio no comprendí.", "Al principio no lo entendí.", "Al principio no lo comprendí.", "Al comienzo no entendí.", "Al comienzo no comprendí.", "Al comienzo no lo entendí.", "Al comienzo no lo comprendí.", "No entendí al principio.", "No comprendí al principio."], tense: "passé", tip: "« al principio » = au début." },
      { fr: "On a beaucoup ri après.", es: ["Nos reímos mucho después.", "Nos reímos mucho luego.", "Nos hemos reído mucho después.", "Nos hemos reído mucho luego.", "Reímos mucho después.", "Reímos mucho luego."], tense: "passé", tip: "« nos reímos » = on a ri (REÍRSE)." },
      { fr: "Je ne l'oublierai jamais.", es: ["Nunca lo olvidaré.", "No lo olvidaré nunca.", "Nunca la olvidaré.", "Jamás lo olvidaré.", "Jamás la olvidaré.", "No lo olvidaré jamás.", "No la olvidaré nunca.", "No la olvidaré jamás.", "Nunca me olvidaré de ello.", "Nunca me olvidaré de eso.", "Jamás me olvidaré de ello.", "Jamás me olvidaré de eso.", "Nunca se me olvidará."], tense: "futur", tip: "Double négation naturelle en espagnol : no... nunca." },
    ],
  },
  {
    day: 20,
    level: 6,
    theme: "Donner des conseils",
    tense: "Conditionnel",
    sentences: [
      { fr: "Tu devrais te reposer un peu.", es: ["Deberías descansar un poco.", "Deberías descansar un poquito.", "Deberías reposar un poco.", "Deberías reposar un poquito.", "Tendrías que descansar un poco.", "Tendrías que descansar un poquito.", "Tendrías que reposar un poco.", "Tendrías que reposar un poquito."], tense: "conditionnel", tip: "« deberías » = tu devrais (conseil)." },
      { fr: "À ta place, je l'appellerais. (lui)", es: ["Yo que tú, lo llamaría.", "En tu lugar, lo llamaría.", "Yo que tú, le llamaría.", "En tu lugar, le llamaría.", "Si fuera tú, lo llamaría.", "Si fuera tú, le llamaría.", "Si estuviera en tu lugar, lo llamaría.", "Si estuviera en tu lugar, le llamaría."], tense: "conditionnel", tip: "« yo que tú » = à ta place (très courant)." },
      { fr: "Il vaut mieux partir tôt.", es: ["Es mejor salir temprano.", "Es mejor salir pronto.", "Es mejor irse temprano.", "Es mejor irse pronto.", "Es mejor partir temprano.", "Es mejor partir pronto.", "Es mejor marcharse temprano.", "Es mejor marcharse pronto.", "Más vale salir temprano.", "Más vale salir pronto.", "Más vale irse temprano.", "Más vale irse pronto.", "Más vale partir temprano.", "Más vale partir pronto.", "Más vale marcharse temprano.", "Más vale marcharse pronto.", "Mejor salir temprano.", "Mejor salir pronto.", "Mejor irse temprano.", "Mejor irse pronto.", "Mejor partir temprano.", "Mejor partir pronto.", "Mejor marcharse temprano.", "Mejor marcharse pronto."], tense: "présent", tip: "« es mejor » = il vaut mieux." },
      { fr: "Tu pourrais essayer autre chose.", es: ["Podrías probar otra cosa.", "Podrías probar algo diferente.", "Podrías probar algo distinto.", "Podrías probar con otra cosa.", "Podrías intentar otra cosa.", "Podrías intentar algo diferente.", "Podrías intentar algo distinto.", "Podrías intentar con otra cosa."], tense: "conditionnel", tip: "« probar » = essayer/goûter." },
      { fr: "Je te conseille d'en parler avec elle.", es: ["Te aconsejo hablar con ella.", "Te aconsejo hablarlo con ella.", "Te aconsejo que hables con ella.", "Te aconsejo que lo hables con ella.", "Te aconsejo hablar de ello con ella.", "Te aconsejo que hables de ello con ella.", "Te aconsejo hablar de eso con ella.", "Te recomiendo hablar con ella.", "Te recomiendo hablarlo con ella.", "Te recomiendo que hables con ella.", "Te recomiendo que lo hables con ella.", "Te recomiendo hablar de ello con ella.", "Te recomiendo que hables de ello con ella.", "Te recomiendo hablar de eso con ella."], tense: "présent", tip: "« te aconsejo » = je te conseille." },
    ],
  },

  /* ---------- NIVEAU 7 — situations plus riches ---------- */
  {
    day: 21,
    level: 7,
    theme: "À l'aéroport",
    tense: "Mix",
    sentences: [
      { fr: "À quelle heure part mon vol ?", es: ["¿A qué hora sale mi vuelo?", "¿A qué hora parte mi vuelo?", "¿A qué hora despega mi vuelo?"], tense: "présent", tip: "« sale » = part (SALIR), « el vuelo » = le vol." },
      { fr: "J'ai raté ma correspondance.", es: ["He perdido la conexión.", "Perdí la conexión.", "He perdido la correspondencia.", "He perdido mi conexión.", "He perdido mi correspondencia.", "Perdí la correspondencia.", "Perdí mi conexión.", "Perdí mi correspondencia.", "He perdido el vuelo de conexión.", "He perdido mi vuelo de conexión.", "Perdí el vuelo de conexión.", "Perdí mi vuelo de conexión."], tense: "passé", tip: "« perder » sert aussi pour « rater » un transport." },
      { fr: "Où est la porte d'embarquement ?", es: ["¿Dónde está la puerta de embarque?", "¿Dónde queda la puerta de embarque?", "¿Dónde queda la puerta de abordaje?", "¿Dónde se encuentra la puerta de embarque?", "¿Dónde se encuentra la puerta de abordaje?", "¿Dónde está la puerta de abordaje?"], tense: "présent", tip: "« la puerta de embarque » = la porte d'embarquement." },
      { fr: "Ma valise n'est pas arrivée.", es: ["Mi maleta no ha llegado.", "Mi maleta no llegó.", "No ha llegado mi maleta.", "No llegó mi maleta.", "Mi maleta no me ha llegado."], tense: "passé", tip: "« la maleta » = la valise." },
      { fr: "Je dois enregistrer un bagage.", es: ["Tengo que facturar una maleta.", "Tengo que facturar equipaje.", "Tengo que facturar el equipaje.", "Tengo que documentar una maleta.", "Tengo que documentar equipaje.", "Tengo que documentar el equipaje.", "Debo facturar una maleta.", "Debo facturar equipaje.", "Debo facturar el equipaje.", "Debo documentar una maleta.", "Debo documentar equipaje.", "Debo documentar el equipaje."], tense: "présent", tip: "« facturar » = enregistrer un bagage." },
    ],
  },
  {
    day: 22,
    level: 7,
    theme: "Sport et santé",
    tense: "Mix",
    sentences: [
      { fr: "Je vais à la salle trois fois par semaine.", es: ["Voy al gimnasio tres veces por semana.", "Voy al gimnasio tres veces a la semana.", "Voy al gimnasio 3 veces por semana.", "Voy al gimnasio 3 veces a la semana.", "Voy al gym tres veces por semana.", "Voy al gym tres veces a la semana.", "Voy al gym 3 veces por semana.", "Voy al gym 3 veces a la semana.", "Tres veces por semana voy al gimnasio.", "Tres veces a la semana voy al gimnasio."], tense: "présent", tip: "« el gimnasio » = la salle de sport." },
      { fr: "Hier je me suis fait mal au genou.", es: ["Ayer me hice daño en la rodilla.", "Ayer me lastimé la rodilla.", "Ayer me lesioné la rodilla."], tense: "passé", tip: "« hacerse daño » = se faire mal, « la rodilla » = le genou." },
      { fr: "Je veux me remettre en forme.", es: ["Quiero ponerme en forma.", "Quiero volver a ponerme en forma.", "Quiero ponerme en forma de nuevo.", "Quiero ponerme en forma otra vez.", "Quiero volver a estar en forma.", "Quiero recuperar la forma.", "Me quiero poner en forma."], tense: "présent", tip: "« ponerse en forma » = se mettre en forme." },
      { fr: "Il faut boire beaucoup d'eau.", es: ["Hay que beber mucha agua.", "Hay que tomar mucha agua.", "Es necesario beber mucha agua.", "Es necesario tomar mucha agua.", "Hace falta beber mucha agua.", "Hace falta tomar mucha agua.", "Se debe beber mucha agua.", "Se debe tomar mucha agua."], tense: "présent", tip: "« hay que » = il faut (général, impersonnel)." },
      { fr: "Je cours tous les matins.", es: ["Corro todas las mañanas.", "Corro cada mañana.", "Todas las mañanas corro.", "Cada mañana corro."], tense: "présent", tip: "« corro » = je cours (CORRER)." },
    ],
  },
  {
    day: 23,
    level: 7,
    theme: "Travail et carrière",
    tense: "Mix",
    sentences: [
      { fr: "Je travaille dans une startup depuis deux ans.", es: ["Trabajo en una startup desde hace dos años.", "Trabajo en una start-up desde hace dos años.", "Llevo dos años trabajando en una startup.", "Llevo dos años trabajando en una start-up.", "Hace dos años que trabajo en una startup.", "Hace dos años que trabajo en una start-up.", "Trabajo desde hace dos años en una startup.", "Llevo trabajando en una startup dos años."], tense: "présent", tip: "« desde hace dos años » = depuis deux ans." },
      { fr: "J'aimerais changer de travail.", es: ["Me gustaría cambiar de trabajo.", "Me gustaría cambiar de empleo.", "Me gustaría cambiar de curro.", "Quisiera cambiar de trabajo.", "Quisiera cambiar de empleo.", "Quisiera cambiar de curro.", "Querría cambiar de trabajo.", "Querría cambiar de empleo.", "Querría cambiar de curro."], tense: "conditionnel", tip: "« cambiar de trabajo » = changer de boulot." },
      { fr: "Nous avons une réunion importante demain.", es: ["Tenemos una reunión importante mañana.", "Tenemos una importante reunión mañana.", "Tenemos una junta importante mañana."], tense: "présent", tip: "« la reunión » = la réunion." },
      { fr: "Mon patron m'a félicité.", es: ["Mi jefe me felicitó.", "Mi jefe me ha felicitado.", "Mi jefe me dio la enhorabuena.", "Mi jefe me ha dado la enhorabuena."], tense: "passé", tip: "« el jefe » = le patron, « felicitar » = féliciter." },
      { fr: "J'espère avoir une augmentation bientôt.", es: ["Espero tener un aumento pronto.", "Espero tener una subida de sueldo pronto.", "Espero tener un aumento de sueldo pronto.", "Espero tener un aumento de salario pronto.", "Espero conseguir un aumento pronto.", "Espero conseguir una subida de sueldo pronto.", "Espero conseguir un aumento de sueldo pronto.", "Espero conseguir un aumento de salario pronto.", "Espero recibir un aumento pronto.", "Espero recibir una subida de sueldo pronto.", "Espero recibir un aumento de sueldo pronto.", "Espero recibir un aumento de salario pronto.", "Espero obtener un aumento pronto.", "Espero obtener una subida de sueldo pronto.", "Espero obtener un aumento de sueldo pronto.", "Espero obtener un aumento de salario pronto.", "Espero que me suban el sueldo pronto.", "Espero tener pronto un aumento."], tense: "présent", tip: "« un aumento » = une augmentation." },
    ],
  },
  {
    day: 24,
    level: 7,
    theme: "Technologie du quotidien",
    tense: "Mix",
    sentences: [
      { fr: "Mon téléphone ne marche plus.", es: ["Mi móvil ya no funciona.", "Mi móvil ya no va.", "Mi teléfono ya no funciona.", "Mi teléfono ya no va.", "Mi celular ya no funciona.", "Mi celular ya no va.", "Mi teléfono móvil ya no funciona.", "Mi teléfono móvil ya no va.", "Mi móvil no funciona más.", "Mi teléfono no funciona más.", "Mi celular no funciona más."], tense: "présent", tip: "« ya no » = ne... plus." },
      { fr: "Je dois recharger la batterie.", es: ["Tengo que cargar la batería.", "Tengo que recargar la batería.", "Debo cargar la batería.", "Debo recargar la batería."], tense: "présent", tip: "« cargar » = charger." },
      { fr: "Est-ce qu'il y a du wifi ici ?", es: ["¿Hay wifi aquí?", "¿Hay wifi acá?", "¿Hay wi-fi aquí?", "¿Hay wi-fi acá?", "¿Aquí hay wifi?"], tense: "présent", tip: "« hay » = il y a." },
      { fr: "J'ai oublié mon mot de passe.", es: ["He olvidado mi contraseña.", "Olvidé mi contraseña.", "He olvidado mi clave.", "He olvidado la contraseña.", "He olvidado la clave.", "Olvidé mi clave.", "Olvidé la contraseña.", "Olvidé la clave.", "Se me ha olvidado mi contraseña.", "Se me ha olvidado mi clave.", "Se me ha olvidado la contraseña.", "Se me ha olvidado la clave.", "Se me olvidó mi contraseña.", "Se me olvidó mi clave.", "Se me olvidó la contraseña.", "Se me olvidó la clave.", "Me he olvidado de mi contraseña.", "Me he olvidado de mi clave.", "Me he olvidado de la contraseña.", "Me he olvidado de la clave.", "Me olvidé de mi contraseña.", "Me olvidé de mi clave.", "Me olvidé de la contraseña.", "Me olvidé de la clave."], tense: "passé", tip: "« la contraseña » = le mot de passe." },
      { fr: "Envoie-moi le lien par message.", es: ["Mándame el enlace por mensaje.", "Envíame el enlace por mensaje.", "Mándame el enlace en un mensaje.", "Mándame el link por mensaje.", "Mándame el link en un mensaje.", "Mándame el vínculo por mensaje.", "Mándame el vínculo en un mensaje.", "Envíame el enlace en un mensaje.", "Envíame el link por mensaje.", "Envíame el link en un mensaje.", "Envíame el vínculo por mensaje.", "Envíame el vínculo en un mensaje.", "Pásame el enlace por mensaje.", "Pásame el enlace en un mensaje.", "Pásame el link por mensaje.", "Pásame el link en un mensaje.", "Pásame el vínculo por mensaje.", "Pásame el vínculo en un mensaje."], tense: "présent", tip: "« mándame » = envoie-moi, « el enlace » = le lien." },
    ],
  },
  {
    day: 25,
    level: 7,
    theme: "Culture et sorties",
    tense: "Mix",
    sentences: [
      { fr: "On pourrait aller au cinéma ce soir.", es: ["Podríamos ir al cine esta noche.", "Esta noche podríamos ir al cine."], tense: "conditionnel", tip: "« el cine » = le cinéma." },
      { fr: "Tu as déjà vu cette série ?", es: ["¿Ya has visto esta serie?", "¿Has visto ya esta serie?", "¿Ya viste esta serie?", "¿Has visto esta serie ya?", "¿Has visto esta serie antes?"], tense: "passé", tip: "« has visto » = tu as vu (passé composé)." },
      { fr: "Le concert commence à neuf heures.", es: ["El concierto empieza a las nueve.", "El concierto empieza a las 9.", "El concierto comienza a las nueve.", "El concierto comienza a las 9."], tense: "présent", tip: "« empieza » = commence (EMPEZAR)." },
      { fr: "Je n'ai jamais essayé ce restaurant.", es: ["Nunca he probado este restaurante.", "Jamás he probado este restaurante.", "No he probado nunca este restaurante.", "No he probado jamás este restaurante.", "No he probado este restaurante nunca."], tense: "passé", tip: "« he probado » = j'ai essayé/goûté." },
      { fr: "Ça te dit de sortir samedi ?", es: ["¿Te apetece salir el sábado?", "¿Te apetece salir este sábado?", "¿Tienes ganas de salir el sábado?", "¿Tienes ganas de salir este sábado?", "¿Quieres salir el sábado?", "¿Quieres salir este sábado?", "¿Te gustaría salir el sábado?", "¿Te gustaría salir este sábado?"], tense: "présent", tip: "« te apetece » = ça te dit / tu as envie." },
    ],
  },
  {
    day: 26,
    level: 7,
    theme: "Se plaindre poliment",
    tense: "Mix",
    sentences: [
      { fr: "Excusez-moi, il y a une erreur sur l'addition. (usted)", es: ["Perdone, hay un error en la cuenta.", "Perdone, hay una equivocación en la cuenta.", "Disculpe, hay un error en la cuenta.", "Disculpe, hay una equivocación en la cuenta.", "Perdón, hay un error en la cuenta.", "Perdón, hay una equivocación en la cuenta."], tense: "présent", tip: "« perdone » = excusez-moi (vouvoiement)." },
      { fr: "Ce n'est pas ce que j'avais commandé.", es: ["Esto no es lo que había pedido.", "Esto no es lo que pedí.", "Esto no es lo que he pedido.", "Eso no es lo que había pedido.", "Eso no es lo que pedí.", "Eso no es lo que he pedido.", "No es lo que había pedido.", "No es lo que pedí.", "No es lo que he pedido."], tense: "passé", tip: "« había pedido » = j'avais commandé (plus-que-parfait)." },
      { fr: "La chambre n'est pas propre.", es: ["La habitación no está limpia.", "El cuarto no está limpio.", "El dormitorio no está limpio."], tense: "présent", tip: "« la habitación » = la chambre, « limpia » = propre." },
      { fr: "Je voudrais parler au responsable.", es: ["Me gustaría hablar con el responsable.", "Me gustaría hablar con el encargado.", "Me gustaría hablar con la responsable.", "Me gustaría hablar con la encargada.", "Me gustaría hablar con la persona responsable.", "Quisiera hablar con el responsable.", "Quisiera hablar con el encargado.", "Quisiera hablar con la responsable.", "Quisiera hablar con la encargada.", "Quisiera hablar con la persona responsable.", "Querría hablar con el responsable.", "Querría hablar con el encargado.", "Querría hablar con la responsable.", "Querría hablar con la encargada.", "Querría hablar con la persona responsable."], tense: "conditionnel", tip: "« el responsable » = le responsable." },
      { fr: "J'attends depuis une heure.", es: ["Llevo una hora esperando.", "Espero desde hace una hora.", "Estoy esperando desde hace una hora.", "Hace una hora que espero.", "Hace una hora que estoy esperando.", "Llevo esperando una hora."], tense: "présent", tip: "« llevo una hora esperando » = ça fait une heure que j'attends." },
    ],
  },

  /* ---------- NIVEAU 8 — hypothèses, subjonctif, nuances ---------- */
  {
    day: 27,
    level: 8,
    theme: "Faire des hypothèses",
    tense: "Si + conditionnel",
    sentences: [
      { fr: "Si j'avais de l'argent, je voyagerais partout.", es: ["Si tuviera dinero, viajaría por todas partes.", "Si tuviera dinero, viajaría a todas partes.", "Si tuviera dinero, viajaría por todo el mundo.", "Si tuviera dinero, viajaría por todos lados.", "Si tuviera dinero, viajaría a todos lados.", "Si tuviese dinero, viajaría por todas partes.", "Si tuviese dinero, viajaría a todas partes.", "Si tuviese dinero, viajaría por todo el mundo.", "Si tuviese dinero, viajaría por todos lados.", "Si tuviese dinero, viajaría a todos lados.", "Viajaría por todas partes si tuviera dinero."], tense: "conditionnel", tip: "« tuviera » = subjonctif imparfait, « viajaría » = conditionnel." },
      { fr: "Si j'étais toi, je ne ferais pas ça.", es: ["Si fuera tú, no haría eso.", "Yo que tú, no haría eso.", "Si fuera tú, no haría esto.", "Si fuera tú, no lo haría.", "Si fuese tú, no haría eso.", "Si fuese tú, no haría esto.", "Si fuese tú, no lo haría.", "Yo que tú, no haría esto.", "Yo que tú, no lo haría.", "En tu lugar, no haría eso.", "En tu lugar, no haría esto.", "En tu lugar, no lo haría."], tense: "conditionnel", tip: "« si fuera tú » = si j'étais toi." },
      { fr: "Qu'est-ce que tu ferais à ma place ?", es: ["¿Qué harías en mi lugar?", "¿Qué harías si fueras yo?", "¿Qué harías si estuvieras en mi lugar?"], tense: "conditionnel", tip: "« harías » = tu ferais (HACER)." },
      { fr: "Si on avait plus de temps, on resterait.", es: ["Si tuviéramos más tiempo, nos quedaríamos.", "Si tuviésemos más tiempo, nos quedaríamos.", "Nos quedaríamos si tuviéramos más tiempo."], tense: "conditionnel", tip: "« nos quedaríamos » = on resterait." },
      { fr: "J'aurais aimé venir, mais je ne pouvais pas.", es: ["Me habría gustado venir, pero no podía.", "Me habría gustado venir, pero no pude.", "Me habría gustado venir, pero no he podido.", "Me habría gustado ir, pero no podía.", "Me habría gustado ir, pero no pude.", "Me habría gustado ir, pero no he podido.", "Me hubiera gustado venir, pero no podía.", "Me hubiera gustado venir, pero no pude.", "Me hubiera gustado venir, pero no he podido.", "Me hubiera gustado ir, pero no podía.", "Me hubiera gustado ir, pero no pude.", "Me hubiera gustado ir, pero no he podido.", "Me hubiese gustado venir, pero no podía.", "Me hubiese gustado venir, pero no pude.", "Me hubiese gustado venir, pero no he podido.", "Me hubiese gustado ir, pero no podía.", "Me hubiese gustado ir, pero no pude.", "Me hubiese gustado ir, pero no he podido."], tense: "conditionnel", tip: "« me habría gustado » = j'aurais aimé." },
    ],
  },
  {
    day: 28,
    level: 8,
    theme: "Souhaits (subjonctif)",
    tense: "Subjonctif",
    sentences: [
      { fr: "J'espère que tu vas bien.", es: ["Espero que estés bien.", "Espero que te encuentres bien."], tense: "subjonctif", tip: "« espero que » déclenche le subjonctif : estés." },
      { fr: "Je veux que tu viennes avec moi.", es: ["Quiero que vengas conmigo."], tense: "subjonctif", tip: "« quiero que + subjonctif » : vengas." },
      { fr: "Pourvu qu'il fasse beau demain.", es: ["Ojalá haga buen tiempo mañana.", "Ojalá haga bueno mañana.", "Ojalá haga buen día mañana.", "Ojalá que haga buen tiempo mañana.", "Ojalá que haga bueno mañana.", "Ojalá que haga buen día mañana.", "Espero que haga buen tiempo mañana.", "Espero que haga bueno mañana.", "Espero que haga buen día mañana.", "Que haga buen tiempo mañana.", "Que haga bueno mañana.", "Que haga buen día mañana.", "Ojalá mañana haga buen tiempo.", "Ojalá mañana haga bueno."], tense: "subjonctif", tip: "« ojalá » = pourvu que, toujours + subjonctif." },
      { fr: "Il faut que je parte maintenant.", es: ["Tengo que irme ahora.", "Es necesario que me vaya ahora.", "Tengo que irme ya.", "Tengo que irme ahora mismo.", "Tengo que marcharme ahora.", "Tengo que marcharme ya.", "Tengo que marcharme ahora mismo.", "Tengo que partir ahora.", "Tengo que partir ya.", "Tengo que partir ahora mismo.", "Tengo que salir ahora.", "Tengo que salir ya.", "Tengo que salir ahora mismo.", "Debo irme ahora.", "Debo irme ya.", "Debo irme ahora mismo.", "Debo marcharme ahora.", "Debo marcharme ya.", "Debo marcharme ahora mismo.", "Debo partir ahora.", "Debo partir ya.", "Debo partir ahora mismo.", "Debo salir ahora.", "Debo salir ya.", "Debo salir ahora mismo.", "Me tengo que ir ahora.", "Me tengo que ir ya.", "Me tengo que ir ahora mismo.", "Es necesario que me marche ahora.", "Hace falta que me vaya ahora.", "Hace falta que me marche ahora."], tense: "subjonctif", tip: "« que me vaya » = que je parte (subjonctif de IR)." },
      { fr: "Je te souhaite un bon voyage.", es: ["Te deseo un buen viaje.", "Te deseo buen viaje.", "Que tengas un buen viaje.", "Que tengas buen viaje."], tense: "présent", tip: "« te deseo » = je te souhaite." },
    ],
  },
  {
    day: 29,
    level: 8,
    theme: "Probabilité et incertitude",
    tense: "Mix",
    sentences: [
      { fr: "Il doit être chez lui en ce moment.", es: ["Debe de estar en casa ahora mismo.", "Debe de estar en casa en este momento.", "Debe de estar en casa ahora.", "Debe de estar en casa en estos momentos.", "Debe de estar en su casa ahora mismo.", "Debe de estar en su casa en este momento.", "Debe de estar en su casa ahora.", "Debe de estar en su casa en estos momentos.", "Debe estar en casa ahora mismo.", "Debe estar en casa en este momento.", "Debe estar en casa ahora.", "Debe estar en casa en estos momentos.", "Debe estar en su casa ahora mismo.", "Debe estar en su casa en este momento.", "Debe estar en su casa ahora.", "Debe estar en su casa en estos momentos.", "Tiene que estar en casa ahora mismo.", "Tiene que estar en casa en este momento.", "Tiene que estar en casa ahora.", "Tiene que estar en casa en estos momentos.", "Tiene que estar en su casa ahora mismo.", "Tiene que estar en su casa en este momento.", "Tiene que estar en su casa ahora.", "Tiene que estar en su casa en estos momentos.", "Estará en casa ahora mismo.", "Estará en casa en este momento.", "Estará en casa ahora.", "Estará en su casa ahora mismo.", "Estará en su casa en este momento.", "Estará en su casa ahora."], tense: "présent", tip: "« debe de estar » = il doit être (probabilité)." },
      { fr: "Il pleuvra peut-être demain.", es: ["Quizás llueva mañana.", "Tal vez llueva mañana.", "Quizás lloverá mañana.", "Quizá llueva mañana.", "Quizá lloverá mañana.", "Tal vez lloverá mañana.", "Puede que llueva mañana.", "Puede ser que llueva mañana.", "Posiblemente llueva mañana.", "A lo mejor llueve mañana.", "A lo mejor lloverá mañana."], tense: "subjonctif", tip: "« quizás + subjonctif » exprime le doute." },
      { fr: "Je ne sais pas encore ce que je ferai.", es: ["Todavía no sé qué haré.", "Todavía no sé qué voy a hacer.", "Todavía no sé lo que haré.", "Todavía no sé lo que voy a hacer.", "Aún no sé qué haré.", "Aún no sé qué voy a hacer.", "Aún no sé lo que haré.", "Aún no sé lo que voy a hacer.", "No sé todavía qué haré.", "No sé todavía lo que haré.", "No sé aún qué haré.", "No sé aún lo que haré."], tense: "futur", tip: "« todavía no » = pas encore." },
      { fr: "On verra bien ce qui se passera.", es: ["Ya veremos qué pasa.", "Ya veremos qué pasará.", "Ya veremos qué ocurre.", "Ya veremos qué ocurrirá.", "Ya veremos qué sucede.", "Ya veremos lo que pasa.", "Ya veremos lo que pasará.", "Ya veremos lo que ocurre.", "Ya veremos lo que ocurrirá.", "Ya veremos lo que sucede.", "Veremos qué pasa.", "Veremos qué pasará.", "Veremos qué ocurre.", "Veremos qué ocurrirá.", "Veremos qué sucede.", "Veremos lo que pasa.", "Veremos lo que pasará.", "Veremos lo que ocurre.", "Veremos lo que ocurrirá.", "Veremos lo que sucede."], tense: "futur", tip: "« ya veremos » = on verra bien." },
      { fr: "Ça dépendra de la météo.", es: ["Dependerá del tiempo.", "Eso dependerá del tiempo.", "Eso dependerá del clima.", "Eso dependerá de la meteorología.", "Dependerá del clima.", "Dependerá de la meteorología."], tense: "futur", tip: "« el tiempo » = le temps qu'il fait (et le temps qui passe)." },
    ],
  },
  {
    day: 30,
    level: 8,
    theme: "Conversation libre",
    tense: "Mix",
    sentences: [
      { fr: "Ça faisait longtemps qu'on ne s'était pas parlé.", es: ["Hacía mucho que no hablábamos.", "Hacía mucho que no nos hablábamos.", "Hacía mucho que no habíamos hablado.", "Hacía mucho que no nos habíamos hablado.", "Hacía mucho tiempo que no hablábamos.", "Hacía mucho tiempo que no nos hablábamos.", "Hacía mucho tiempo que no habíamos hablado.", "Hacía mucho tiempo que no nos habíamos hablado.", "Hacía tiempo que no hablábamos.", "Hacía tiempo que no nos hablábamos.", "Hacía tiempo que no habíamos hablado.", "Hacía tiempo que no nos habíamos hablado."], tense: "imparfait", tip: "« hacía mucho que » = ça faisait longtemps que." },
      { fr: "Raconte-moi tout ce qui s'est passé.", es: ["Cuéntame todo lo que pasó.", "Cuéntame todo lo que ha pasado.", "Cuéntame todo lo que ocurrió.", "Cuéntame todo lo que ha ocurrido.", "Cuéntame todo lo que sucedió.", "Dime todo lo que pasó.", "Dime todo lo que ha pasado.", "Dime todo lo que ocurrió.", "Dime todo lo que ha ocurrido.", "Dime todo lo que sucedió."], tense: "passé", tip: "« cuéntame » = raconte-moi, « lo que » = ce que." },
      { fr: "Je suis fier de tout ce que j'ai appris.", es: ["Estoy orgulloso de todo lo que he aprendido.", "Estoy orgullosa de todo lo que he aprendido.", "Estoy orgulloso de todo lo que aprendí.", "Estoy orgullosa de todo lo que aprendí."], tense: "passé", tip: "« orgulloso de » = fier de." },
      { fr: "Maintenant je peux parler sans problème.", es: ["Ahora puedo hablar sin problema.", "Ahora puedo hablar sin problemas.", "Ahora puedo hablar sin ningún problema."], tense: "présent", tip: "« sin problema » = sans problème." },
      { fr: "Merci de m'avoir aidé à progresser.", es: ["Gracias por ayudarme a mejorar.", "Gracias por ayudarme a progresar.", "Gracias por ayudarme a avanzar.", "Gracias por haberme ayudado a mejorar.", "Gracias por haberme ayudado a progresar.", "Gracias por haberme ayudado a avanzar."], tense: "présent", tip: "« gracias por + infinitif » = merci de/pour." },
    ],
  },
];
