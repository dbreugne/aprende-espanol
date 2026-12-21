/* ============================================================
   LEARN ENGLISH — Compléments du parcours et du lexique
   Ajoutés À LA FIN de chaque jour : la progression enregistrée dépend de l'ordre des phrases,
   ne jamais insérer au milieu ni supprimer.
   Phrase : [français, [réponses acceptées, la 1re est affichée], temps, astuce]
   ============================================================ */
const EXTRA = {
  1: { notes: ["Le H de hello, house, happy se prononce : on souffle de l'air. Il est muet dans hour et honest."], sentences: [
    ["D'où viens-tu ?", ["Where are you from?", "Where do you come from?"], "présent", "FROM reste à la fin de la question."],
    ["Voici ma copine, Rebecca.", ["This is my girlfriend, Rebecca."], "présent", "Pour présenter quelqu'un : This is… (jamais « here is »)."],
    ["Que fais-tu dans la vie ?", ["What do you do?", "What do you do for a living?", "What's your job?"], "présent", "What do you do? = quel est ton métier ?"],
    ["Elle a les cheveux longs et les yeux verts.", ["She has long hair and green eyes.", "She's got long hair and green eyes.", "She has green eyes and long hair."], "présent", "L'adjectif se place avant le nom et ne prend jamais de S. Hair est singulier."],
  ]},
  2: { notes: ["A cup of tea = une tasse de thé (pleine) ; a tea cup = une tasse à thé (vide)."], sentences: [
    ["Je vais prendre un thé avec du lait.", ["I will have a tea with milk.", "I will have tea with milk.", "I am going to have a tea with milk."], "futur", "I'll have… = je vais prendre (au café, au restaurant)."],
    ["Cette table est libre ?", ["Is this table free?", "Is this table available?"], "présent", "Free = libre, et aussi gratuit."],
    ["Sur place ou à emporter ?", ["Eat in or take away?", "For here or to go?", "To eat in or take away?", "Eat in or takeaway?"], "présent", "GB : eat in or take away? US : for here or to go?"],
    ["Quelque chose à boire ?", ["Something to drink?", "Anything to drink?", "Would you like something to drink?", "Would you like anything to drink?"], "présent", "Something + TO + verbe."],
  ]},
  3: { notes: ["Les magasins : at the baker's = à la boulangerie, at the butcher's = à la boucherie."], sentences: [
    ["Je cherche le lait.", ["I am looking for the milk."], "présent continu", "Look FOR = chercher · look AT = regarder."],
    ["Vous acceptez la carte ?", ["Do you take cards?", "Do you accept cards?", "Do you take card?", "Can I pay by card?"], "présent", "Take cards = accepter la carte."],
    ["Il ne reste plus beaucoup de pain.", ["There is not much bread left.", "There isn't a lot of bread left."], "présent", "LEFT = restant : there is some bread left."],
    ["Je peux avoir un sac ?", ["Can I have a bag?", "Could I have a bag?", "Can I have a bag, please?", "Can I get a bag?"], "présent", "Can I have…? = je peux avoir… ?"],
  ]},
  4: { notes: ["Next to = à côté de · opposite = en face de · between = entre · behind = derrière · in front of = devant."], sentences: [
    ["Prenez la deuxième à gauche.", ["Take the second on the left.", "Take the second left.", "Take the second turning on the left."], "impératif", "On the left / on the right."],
    ["C'est en face de la banque.", ["It is opposite the bank.", "It is across from the bank."], "présent", "Opposite (GB), sans « of » · across from (US)."],
    ["C'est au coin de la rue.", ["It is on the corner.", "It is around the corner.", "It is on the corner of the street.", "It is on the street corner."], "présent", "On the corner = à l'angle · around the corner = tout près."],
    ["Comment je vais à la plage ?", ["How do I get to the beach?", "How can I get to the beach?", "How do you get to the beach?"], "présent", "GET TO = se rendre à."],
  ]},
  5: { notes: ["Le -ED se prononce /t/ dans worked, /d/ dans played et /id/ seulement après T ou D : wanted, needed.",
      "Get : get up = se lever, get home = rentrer, get dressed = s'habiller, get tired = se fatiguer."], sentences: [
    ["Je suis rentré à la maison à six heures.", ["I got home at six.", "I got home at six o'clock.", "I came home at six.", "I came home at six o'clock.", "I went home at six.", "I went home at six o'clock."], "prétérit", "Get home, go home : jamais « to home »."],
    ["J'ai dîné avec Rebecca.", ["I had dinner with Rebecca."], "prétérit", "Have breakfast / lunch / dinner, sans article."],
    ["Je me suis couché tard.", ["I went to bed late."], "prétérit", "Go to bed = se coucher."],
    ["Tu as bien dormi ?", ["Did you sleep well?"], "prétérit", "DID + sujet + base verbale : did you sleep (pas slept)."],
  ]},
  6: { notes: ["ON + jour : on Saturday, on Monday morning. AT the weekend (GB), ON the weekend (US)."], sentences: [
    ["Nous sommes restés à la maison dimanche.", ["We stayed at home on Sunday.", "We stayed home on Sunday.", "On Sunday, we stayed at home.", "On Sunday, we stayed home."], "prétérit", "ON devant un jour de la semaine."],
    ["J'ai gagné le tournoi de padel.", ["I won the padel tournament."], "prétérit", "Win, won, won : on gagne un match. EARN = gagner de l'argent."],
    ["Tu as passé un bon week-end ?", ["Did you have a good weekend?", "Did you have a nice weekend?"], "prétérit", "Have a good weekend = passer un bon week-end."],
    ["Nous avons vu un magnifique coucher de soleil.", ["We saw a beautiful sunset.", "We saw an amazing sunset.", "We saw a gorgeous sunset."], "prétérit", "Sunset = coucher de soleil · sunrise = lever de soleil."],
  ]},
  7: { notes: ["GROW UP = grandir : I grew up in France."], sentences: [
    ["J'ai grandi en France.", ["I grew up in France."], "prétérit", "Grow, grew, grown."],
    ["Mon grand-père nous racontait des histoires.", ["My grandfather used to tell us stories.", "My grandfather would tell us stories.", "My grandfather told us stories.", "My grandpa used to tell us stories."], "used to", "TELL + personne + chose."],
    ["J'avais un chien quand j'étais enfant.", ["I had a dog when I was a child.", "I used to have a dog when I was a child.", "I had a dog when I was a kid.", "When I was a kid, I had a dog."], "prétérit", "Have, had, had."],
    ["Nous jouions dehors jusqu'à la nuit.", ["We used to play outside until night.", "We used to play outside until dark.", "We used to play outside until it got dark.", "We played outside until dark.", "We used to play outside until nightfall."], "used to", "UNTIL = jusqu'à (temps) · as far as = jusqu'à (lieu)."],
  ]},
  8: { notes: ["Après WHEN, AS SOON AS, AFTER : présent en anglais, futur en français. When I arrive = quand j'arriverai."], sentences: [
    ["Que feras-tu à Noël ?", ["What will you do at Christmas?", "What are you going to do at Christmas?", "What are you doing at Christmas?", "What are you doing for Christmas?", "What will you do for Christmas?", "What are you going to do for Christmas?"], "futur", "AT Christmas = à Noël."],
    ["Je t'appellerai quand j'arriverai.", ["I will call you when I arrive.", "I will call you when I get there.", "When I arrive, I will call you."], "futur", "WHEN + présent, jamais WILL."],
    ["Nous ouvrirons un restaurant en mars.", ["We will open a restaurant in March.", "We are going to open a restaurant in March.", "We are opening a restaurant in March.", "In March, we will open a restaurant."], "futur", "IN + mois."],
    ["Je n'ai rien prévu demain.", ["I have nothing planned tomorrow.", "I don't have anything planned tomorrow.", "I have nothing planned for tomorrow.", "I don't have anything planned for tomorrow.", "I have no plans for tomorrow.", "I have no plans tomorrow.", "I don't have any plans for tomorrow."], "présent", "Nothing = not… anything. Jamais deux négations."],
  ]},
  9: { notes: ["Trip = un voyage · journey = le trajet · travel = voyager (verbe) : a business trip."], sentences: [
    ["Je préfère le siège côté hublot.", ["I prefer the window seat.", "I prefer a window seat.", "I would prefer a window seat."], "présent", "Window seat = hublot · aisle seat = couloir (le S d'aisle est muet)."],
    ["Combien de temps dure le trajet ?", ["How long does the journey take?", "How long is the journey?", "How long does it take?", "How long is the trip?", "How long does the trip take?"], "présent", "How long = combien de temps."],
    ["Nous cherchons un hôtel près de la plage.", ["We are looking for a hotel near the beach.", "We are looking for a hotel close to the beach."], "présent continu", "NEAR sans « of » ni « to »."],
    ["Je n'ai jamais été au Japon.", ["I have never been to Japan."], "present perfect", "Have been TO = être déjà allé à."],
  ]},
  10: { notes: ["SMELL = sentir (odeur), TASTE = avoir un goût, LOOK = avoir l'air, + adjectif : it smells good.",
      "Allergie : I'm allergic TO nuts."], sentences: [
    ["Ça sent bon !", ["It smells good!", "That smells good!", "It smells nice!", "It smells great!", "That smells great!", "It smells delicious!"], "présent", "Smell + adjectif (good, pas well)."],
    ["Je suis allergique aux noix.", ["I am allergic to nuts."], "présent", "Allergic TO."],
    ["Nous avons réservé une table pour huit heures.", ["We have booked a table for eight.", "We booked a table for eight.", "We have booked a table for eight o'clock.", "We booked a table for eight o'clock.", "We have a reservation for eight.", "We have a reservation for eight o'clock.", "We reserved a table for eight.", "We reserved a table for eight o'clock."], "present perfect", "Book (GB), reserve (US)."],
    ["Pourriez-vous nous apporter l'addition ?", ["Could you bring us the bill?", "Could you bring us the bill, please?", "Could you bring us the check?", "Could you bring us the check, please?"], "conditionnel", "BRING + personne + chose. Bill (GB), check (US)."],
  ]},
  11: { notes: ["HURT = faire mal : my back hurts. Au pluriel sans S : my feet hurt.",
      "Le corps prend un possessif : I broke MY arm (je me suis cassé LE bras)."], sentences: [
    ["J'ai mal au dos.", ["My back hurts.", "I have a backache.", "I have back pain.", "I've got backache.", "My back is hurting."], "présent", "My back hurts = mon dos fait mal."],
    ["Je me suis cassé le bras.", ["I broke my arm.", "I have broken my arm."], "prétérit", "Break, broke, broken + possessif."],
    ["Où est-ce que ça fait mal ?", ["Where does it hurt?"], "présent", "Question avec DOES + base verbale."],
    ["Il a attrapé froid.", ["He caught a cold.", "He has caught a cold.", "He's got a cold."], "prétérit", "Catch a cold = attraper un rhume."],
  ]},
  12: { notes: ["Au téléphone : Speaking = c'est moi · Hold on = ne quittez pas · I'll call you back = je te rappelle."], sentences: [
    ["Qui est à l'appareil ?", ["Who is calling?", "Who is speaking?", "Who's calling, please?", "Who is this?"], "présent continu", "Jamais « who are you? » au téléphone."],
    ["Je te rappelle dans dix minutes.", ["I will call you back in ten minutes."], "futur", "Call back = rappeler. Décision sur le moment → WILL."],
    ["Vous pouvez laisser le colis chez le voisin ?", ["Can you leave the parcel with the neighbour?", "Could you leave the parcel with the neighbour?", "Can you leave the package with the neighbor?", "Could you leave the package with the neighbor?", "Can you leave the parcel with my neighbour?", "Could you leave the parcel with my neighbour?"], "présent", "Parcel (GB), package (US)."],
    ["Je ne t'entends pas bien.", ["I can't hear you very well.", "I can't hear you well.", "I can't hear you properly.", "I can't hear you clearly."], "présent", "CAN avec les verbes de perception : I can hear, I can see."],
  ]},
  13: { notes: ["I don't mind = ça ne me dérange pas · I don't care = je m'en fiche (sec, à éviter poliment).",
      "AGREE est un verbe : I agree. Jamais « I am agree »."], sentences: [
    ["Je suis tout à fait d'accord.", ["I totally agree.", "I completely agree.", "I agree completely.", "I fully agree.", "I absolutely agree.", "I quite agree."], "présent", "AGREE est un verbe, pas d'auxiliaire BE."],
    ["Ça m'est égal.", ["I don't mind.", "I don't care.", "It doesn't matter to me.", "It's all the same to me."], "présent", "I don't mind = poli · I don't care = plus sec."],
    ["De mon point de vue, c'est trop risqué.", ["From my point of view, it is too risky.", "In my view, it is too risky."], "présent", "FROM my point of view."],
    ["C'est à toi de voir.", ["It's up to you."], "présent", "It's up to you = à toi de décider."],
  ]},
  14: { notes: ["LOOK FORWARD TO + -ING : I look forward to seeing you."], sentences: [
    ["On se retrouve à quelle heure ?", ["What time shall we meet?", "What time are we meeting?", "What time should we meet?", "When shall we meet?", "What time do we meet?"], "présent", "Shall we…? pour proposer (GB)."],
    ["Ça te va, samedi ?", ["Does Saturday work for you?", "Is Saturday OK for you?", "Is Saturday okay for you?", "Does Saturday suit you?", "Is Saturday good for you?", "How about Saturday?"], "présent", "Does it work for you? = ça te convient ?"],
    ["Je passerai te chercher à sept heures.", ["I will pick you up at seven.", "I will pick you up at seven o'clock.", "I will come and pick you up at seven."], "futur", "Pick somebody up = passer chercher quelqu'un."],
    ["J'ai hâte !", ["I can't wait!", "I am looking forward to it!"], "présent", "I can't wait = j'ai trop hâte."],
  ]},
  15: { notes: ["Police : a fine = une amende · driving licence (GB) / driver's license (US) = permis · pull over = se ranger."], sentences: [
    ["La police m'a mis une amende.", ["The police gave me a fine.", "The police fined me.", "I got a fine from the police.", "The police have given me a fine."], "prétérit", "Police est pluriel : the police ARE here."],
    ["J'ai oublié mon permis de conduire.", ["I forgot my driving licence.", "I have forgotten my driving licence.", "I forgot my driver's license.", "I have forgotten my driver's license.", "I forgot my driving license."], "prétérit", "Licence (GB), license (US)."],
    ["Ma voiture est tombée en panne.", ["My car broke down.", "My car has broken down."], "prétérit", "Break down = tomber en panne."],
    ["Pouvez-vous m'aider ?", ["Can you help me?", "Could you help me?", "Can you help me, please?", "Could you help me, please?"], "présent", "Help me, sans préposition."],
  ]},
  16: { notes: ["Cost an arm and a leg = coûter les yeux de la tête · a bargain = une bonne affaire · a rip-off = une arnaque."], sentences: [
    ["Ça coûte les yeux de la tête.", ["It costs an arm and a leg.", "It costs a fortune."], "présent", "Littéralement : ça coûte un bras et une jambe."],
    ["C'est une bonne affaire.", ["It is a bargain.", "It is a good deal.", "It's a great deal.", "That's a bargain.", "That's a good deal."], "présent", "A bargain = une super affaire."],
    ["Je peux l'essayer ?", ["Can I try it on?", "Could I try it on?", "May I try it on?"], "présent", "Try ON = essayer un vêtement."],
    ["Vous l'avez en plus grand ?", ["Do you have it in a bigger size?", "Do you have a bigger size?", "Do you have this in a bigger size?", "Do you have it in a larger size?", "Do you have a larger size?", "Do you have this in a larger size?"], "présent", "Size = taille · bigger = plus grand."],
  ]},
  17: { notes: ["Pannes : the boiler (chaudière) · a leak (fuite) · the air conditioning = la climatisation."], sentences: [
    ["La climatisation est en panne.", ["The air conditioning is broken.", "The air conditioning is not working.", "The air conditioning doesn't work.", "The AC is broken.", "The AC is not working.", "The air conditioner is broken."], "présent", "Broken = cassé, en panne."],
    ["Il y a une fuite dans la salle de bain.", ["There is a leak in the bathroom.", "There is a water leak in the bathroom."], "présent", "A leak = une fuite."],
    ["Le quartier est calme.", ["The neighbourhood is quiet.", "The area is quiet.", "The neighborhood is quiet.", "It's a quiet neighbourhood.", "It's a quiet area."], "présent", "Quiet = calme (≠ quite = assez)."],
    ["J'ai déménagé il y a trois mois.", ["I moved three months ago.", "I moved house three months ago."], "prétérit", "AGO se place après la durée et demande le prétérit."],
  ]},
  18: { notes: ["I miss you = tu me manques : c'est MOI le sujet.",
      "Expressions : exhausted / knackered (GB, familier) = crevé · speechless = sans voix · over the moon = aux anges."], sentences: [
    ["Tu me manques.", ["I miss you."], "présent", "L'inverse du français : I (sujet) miss you."],
    ["Je suis crevé.", ["I am exhausted.", "I am knackered.", "I am worn out.", "I'm shattered."], "présent", "Exhausted est déjà fort : pas de « very »."],
    ["Tu m'as fait peur !", ["You scared me!", "You frightened me!", "You gave me a fright!"], "prétérit", "Scare somebody = faire peur à quelqu'un."],
    ["Je suis fier de toi.", ["I am proud of you."], "présent", "Proud OF."],
  ]},
  19: { notes: ["SUDDENLY / all of a sudden = tout à coup : décor en past continuous, événement au prétérit."], sentences: [
    ["J'étais sur un bateau et, tout à coup, j'ai vu des dauphins.", ["I was on a boat and suddenly I saw dolphins.", "I was on a boat and suddenly I saw some dolphins.", "I was on a boat and, all of a sudden, I saw dolphins.", "I was on a boat when suddenly I saw dolphins."], "prétérit", "Le décor : I was. L'événement : I saw."],
    ["Tu ne vas pas me croire.", ["You won't believe me.", "You're not going to believe me.", "You won't believe this.", "You're not going to believe this."], "futur", "Parfait pour commencer une anecdote."],
    ["Il a découvert que c'était faux.", ["He found out it was false.", "He found out that it was false.", "He discovered that it was false.", "He found out it wasn't true.", "He found out that it wasn't true."], "prétérit", "Find out = découvrir (une information)."],
    ["Nous avons éclaté de rire.", ["We burst out laughing.", "We burst into laughter."], "prétérit", "Burst, burst, burst + out laughing."],
  ]},
  20: { notes: ["Give somebody a hand = donner un coup de main · get to the point = aller droit au but."], sentences: [
    ["Tu ferais mieux de partir maintenant.", ["You had better leave now.", "You'd better leave now.", "You had better go now.", "You'd better go now."], "conditionnel", "HAD BETTER + base verbale, sans TO."],
    ["Pourquoi tu ne l'appelles pas ?", ["Why don't you call him?", "Why don't you call her?"], "présent", "Why don't you…? sert à suggérer."],
    ["Tu peux me donner un coup de main ?", ["Can you give me a hand?", "Could you give me a hand?", "Can you help me out?"], "présent", "Give somebody a hand."],
    ["Prends ton temps.", ["Take your time."], "impératif", "Take your time = prends ton temps."],
  ]},
  21: { notes: ["Hand luggage / carry-on = bagage cabine · customs = la douane · boarding pass = carte d'embarquement."], sentences: [
    ["Avez-vous quelque chose à déclarer ?", ["Do you have anything to declare?", "Have you got anything to declare?"], "présent", "Anything dans une question."],
    ["Je voyage seulement avec un bagage cabine.", ["I am only travelling with hand luggage.", "I am travelling with hand luggage only.", "I am only traveling with hand luggage.", "I am traveling with hand luggage only.", "I am only travelling with a carry-on.", "I am only traveling with a carry-on.", "I only have hand luggage."], "présent continu", "Luggage est indénombrable : jamais « a luggage »."],
    ["L'embarquement commence dans vingt minutes.", ["Boarding starts in twenty minutes.", "Boarding begins in twenty minutes."], "présent", "Présent simple pour un horaire fixé."],
    ["Où est-ce que je récupère ma valise ?", ["Where do I collect my suitcase?", "Where can I collect my suitcase?", "Where do I pick up my suitcase?", "Where can I pick up my suitcase?", "Where can I get my suitcase?", "Where do I get my suitcase?"], "présent", "Baggage reclaim = retrait des bagages."],
  ]},
  22: { notes: ["À l'entraînement : inhale / exhale (inspirer / expirer) · squeeze (serrer) · hold (tenir) · lower (descendre)."], sentences: [
    ["Serre les abdos et respire.", ["Squeeze your abs and breathe.", "Engage your abs and breathe.", "Tighten your abs and breathe."], "impératif", "Breathe (verbe) se prononce avec un E final · breath = le souffle."],
    ["Tiens la position dix secondes.", ["Hold the position for ten seconds.", "Hold the position ten seconds.", "Hold it for ten seconds."], "impératif", "FOR + durée."],
    ["Mes jambes tremblent.", ["My legs are shaking.", "My legs are trembling."], "présent continu", "Shake, shook, shaken."],
    ["J'ai des courbatures.", ["I am sore.", "I have sore muscles.", "My muscles are sore.", "I'm aching.", "My muscles ache."], "présent", "Sore = courbaturé, douloureux."],
  ]},
  23: { notes: ["Deadline = date limite · hire = embaucher · fire = renvoyer · run a company = diriger une entreprise."], sentences: [
    ["J'ai ma propre entreprise.", ["I have my own company.", "I have my own business.", "I run my own company.", "I run my own business.", "I own my own business."], "présent", "MY OWN = mon propre."],
    ["Nous devons finir avant vendredi.", ["We have to finish before Friday.", "We must finish before Friday.", "We need to finish before Friday.", "We have to finish by Friday.", "We need to finish by Friday."], "présent", "BY Friday = pour vendredi au plus tard."],
    ["Elle a été embauchée la semaine dernière.", ["She was hired last week.", "She got hired last week."], "prétérit", "Passif : WAS + participe passé."],
    ["Je travaille depuis chez moi.", ["I work from home.", "I am working from home."], "présent", "Work FROM home = télétravailler."],
  ]},
  24: { notes: ["Phrasal verbs : turn on / turn off = allumer / éteindre · log in = se connecter · back up = sauvegarder."], sentences: [
    ["Éteins ton téléphone, s'il te plaît.", ["Turn off your phone, please.", "Turn your phone off, please.", "Please turn off your phone.", "Please turn your phone off.", "Switch off your phone, please.", "Please switch off your phone."], "impératif", "Turn off your phone / turn it off."],
    ["Je n'arrive pas à me connecter.", ["I can't log in.", "I can't connect.", "I am not able to log in."], "présent", "Log in = se connecter à un compte."],
    ["L'écran est cassé.", ["The screen is broken.", "The screen is cracked."], "présent", "Broken = cassé · cracked = fissuré."],
    ["Tu peux partager ton écran ?", ["Can you share your screen?", "Could you share your screen?"], "présent", "Share your screen = partager son écran."],
  ]},
  25: { notes: ["LISTEN TO music · WATCH a film · LOOK AT a painting · SEE = voir sans effort."], sentences: [
    ["De quoi parle le film ?", ["What is the film about?", "What is the movie about?"], "présent", "ABOUT reste à la fin."],
    ["Nous sommes allés voir une exposition d'art.", ["We went to see an art exhibition.", "We went to an art exhibition.", "We went to see an art exhibit."], "prétérit", "Exhibition, et non « exposition »."],
    ["J'écoute de la musique tous les matins.", ["I listen to music every morning.", "Every morning I listen to music."], "présent", "Listen TO."],
    ["Ça ne me dit rien ce soir.", ["I don't feel like it tonight.", "I don't fancy it tonight."], "présent", "Feel like + -ING ou nom = avoir envie de."],
  ]},
  26: { notes: ["A refund = un remboursement · a receipt = un ticket de caisse (le P est muet) · to complain = se plaindre."], sentences: [
    ["Je voudrais être remboursé.", ["I would like a refund.", "I would like to be refunded.", "I would like to get a refund.", "I'd like my money back.", "I want a refund."], "conditionnel", "A refund = un remboursement."],
    ["Il y a trop de bruit.", ["There is too much noise.", "It's too noisy.", "It is too loud."], "présent", "Too MUCH + indénombrable · too MANY + pluriel."],
    ["On m'a arnaqué.", ["I got ripped off.", "I was ripped off.", "I have been ripped off.", "I got scammed.", "I was scammed.", "I have been scammed.", "They ripped me off."], "prétérit", "« On » se traduit souvent par le passif."],
    ["Désolé de vous déranger.", ["Sorry to bother you.", "Sorry to disturb you.", "I am sorry to bother you.", "I am sorry to disturb you.", "Sorry for bothering you."], "présent", "Bother = déranger."],
  ]},
  27: { notes: ["COULD HAVE + participe = aurais pu · SHOULD HAVE + participe = aurais dû : I should have called."], sentences: [
    ["J'aurais dû t'appeler.", ["I should have called you."], "conditionnel", "SHOULD HAVE + participe passé."],
    ["Et si nous achetions une maison ?", ["What if we bought a house?"], "conditionnel", "What if + prétérit = et si…"],
    ["Que ferais-tu avec un million d'euros ?", ["What would you do with a million euros?", "What would you do with one million euros?"], "conditionnel", "WOULD + sujet + base verbale."],
    ["Ça pourrait être pire.", ["It could be worse."], "conditionnel", "Bad, worse, the worst."],
  ]},
  28: { notes: ["Vœux : Merry Christmas! · Happy New Year! · Good luck! · Congratulations! · Get well soon!"], sentences: [
    ["Joyeux Noël et bonne année !", ["Merry Christmas and a happy New Year!", "Merry Christmas and happy New Year!", "Happy Christmas and happy New Year!"], "présent", "Merry pour Noël, happy pour la nouvelle année."],
    ["Bonne chance pour ton entretien !", ["Good luck with your interview!", "Good luck for your interview!", "Good luck in your interview!", "Good luck on your interview!"], "présent", "Good luck WITH."],
    ["Félicitations !", ["Congratulations!", "Congrats!"], "présent", "Toujours au pluriel."],
    ["J'aimerais que tu sois là.", ["I wish you were here."], "prétérit", "I WISH + prétérit, avec WERE à toutes les personnes."],
  ]},
  29: { notes: ["PROBABLY se place après WILL et avant WON'T : it will probably rain, it probably won't rain."], sentences: [
    ["Il va probablement neiger.", ["It will probably snow.", "It is probably going to snow.", "It's likely to snow."], "futur", "WILL + probably + verbe."],
    ["Elle a peut-être oublié.", ["She may have forgotten.", "She might have forgotten.", "Maybe she forgot.", "Perhaps she forgot.", "Maybe she has forgotten.", "Perhaps she has forgotten."], "present perfect", "MAY / MIGHT HAVE + participe passé."],
    ["Quel temps fait-il ?", ["What is the weather like?", "How is the weather?"], "présent", "What… LIKE? pour demander une description."],
    ["Il fait de plus en plus froid.", ["It is getting colder and colder.", "It's getting colder."], "présent continu", "GET + comparatif doublé = de plus en plus."],
  ]},
  30: { notes: ["Pour relancer : Really? = ah bon ? · What about you? = et toi ? · By the way = au fait · Actually = en fait."], sentences: [
    ["Au fait, comment va ta famille ?", ["By the way, how is your family?", "By the way, how is your family doing?"], "présent", "By the way = au fait."],
    ["En fait, je ne savais pas.", ["Actually, I didn't know.", "In fact, I didn't know."], "prétérit", "Actually = en fait (faux ami : ≠ actuellement)."],
    ["Ça fait trois ans que j'apprends l'anglais.", ["I have been learning English for three years."], "present perfect", "Action qui dure encore : HAVE BEEN + -ING + FOR."],
    ["Je n'ai aucune idée de ce qu'il a dit.", ["I have no idea what he said."], "prétérit", "Question indirecte : pas d'inversion, pas de DID."],
  ]},
};
Object.entries(EXTRA).forEach(([n, x]) => {
  const d = CURRICULUM.find(c => c.day === Number(n));
  d.notes.push(...x.notes);
  x.sentences.forEach(([fr, es, tense, tip]) => d.sentences.push({ fr, es, tense, tip }));
});

/* Lexique : [anglais, français, [variantes]] */
const LEXIQUE_PLUS = [
  { id: "look", label: "Décrire quelqu'un", words: [
    ["tall", "grand (personne)"], ["short", "petit (personne)"], ["slim", "mince", ["thin"]], ["strong", "fort"], ["weak", "faible"], ["young", "jeune"],
    ["long hair", "les cheveux longs"], ["curly", "bouclé"], ["straight", "raide (cheveux)"], ["wavy", "ondulé"], ["blond", "blond", ["blonde", "fair"]], ["ginger", "roux", ["red-haired", "redhead"]],
    ["bald", "chauve"], ["beard", "la barbe"], ["glasses", "les lunettes"], ["wrinkles", "les rides"], ["pretty", "joli"], ["ugly", "laid"],
    ["kind", "gentil", ["nice"]], ["funny", "drôle"], ["shy", "timide"], ["lazy", "paresseux"], ["clever", "intelligent", ["smart", "intelligent"]], ["polite", "poli"], ["rude", "impoli", ["impolite"]],
    ["stubborn", "têtu"], ["selfish", "égoïste"], ["brave", "courageux", ["courageous"]], ["blind", "aveugle"], ["deaf", "sourd"]]},
  { id: "expr", label: "Expressions de tous les jours", words: [
    ["I have no idea", "je n'en ai aucune idée", ["no idea"]], ["it's up to you", "c'est toi qui vois", ["up to you"]], ["I can't wait", "j'ai hâte"], ["never mind", "laisse tomber", ["forget it"]],
    ["it costs an arm and a leg", "ça coûte les yeux de la tête"], ["to get to the point", "aller droit au but"], ["to give a hand", "donner un coup de main"], ["to be speechless", "être sans voix"],
    ["to go blank", "avoir un trou de mémoire"], ["to be over the moon", "être aux anges"], ["to feel under the weather", "être patraque", ["to be under the weather"]], ["a piece of cake", "un jeu d'enfant (très facile)"],
    ["to turn a blind eye", "fermer les yeux (laisser passer)"], ["to have your head in the clouds", "être dans la lune"], ["better late than never", "mieux vaut tard que jamais"], ["once in a blue moon", "tous les 36 du mois"],
    ["to break the ice", "briser la glace"], ["to call it a day", "s'arrêter là pour aujourd'hui"], ["it could be worse", "ça pourrait être pire"], ["what a relief", "quel soulagement"],
    ["to look on the bright side", "voir le bon côté des choses"], ["to pull yourself together", "se ressaisir"], ["fair enough", "ça se défend / d'accord"], ["it's not my cup of tea", "ce n'est pas mon truc"]]},
  { id: "phrasal", label: "Phrasal verbs", words: [
    ["to give up", "abandonner"], ["to find out", "découvrir (une information)"], ["to look for", "chercher"], ["to look after", "s'occuper de", ["to take care of"]], ["to pick up", "passer prendre / ramasser"], ["to put off", "remettre à plus tard", ["to postpone"]],
    ["to turn on", "allumer", ["to switch on"]], ["to turn off", "éteindre", ["to switch off"]], ["to turn up", "monter le son"], ["to turn down", "refuser / baisser le son"], ["to break down", "tomber en panne"], ["to break up", "rompre (couple)", ["to split up"]],
    ["to grow up", "grandir"], ["to run out of", "être à court de"], ["to get along", "bien s'entendre", ["to get on"]], ["to go on", "continuer", ["to carry on", "to continue"]], ["to come across", "tomber sur"], ["to fill in", "remplir (un formulaire)", ["to fill out"]],
    ["to try on", "essayer (un vêtement)"], ["to take off", "décoller / enlever"], ["to set up", "mettre en place"], ["to log in", "se connecter", ["to sign in"]], ["to hang out", "traîner, passer du temps"], ["to throw away", "jeter"],
    ["to calm down", "se calmer"], ["to hurry up", "se dépêcher"], ["to show up", "se pointer, venir"], ["to work out", "faire du sport / trouver une solution"]]},
  { id: "falsef", label: "Faux amis", words: [
    ["currently", "actuellement", ["at the moment"]], ["actually", "en fait"], ["library", "la bibliothèque"], ["bookshop", "la librairie", ["bookstore"]], ["to attend", "assister à"], ["to resume", "reprendre (après une pause)"], ["to summarise", "résumer", ["to summarize", "to sum up"]],
    ["to wait for", "attendre"], ["finally", "enfin"], ["possibly", "éventuellement"], ["sensitive", "sensible"], ["sensible", "raisonnable"], ["to rest", "se reposer"],
    ["to stay", "rester"], ["coin", "la pièce de monnaie"], ["corner", "le coin"], ["day", "le jour / la journée"], ["travel", "les voyages (en général)"], ["to be disappointed", "être déçu"],
    ["to deceive", "tromper"], ["location", "l'emplacement"], ["to rent", "louer"], ["raisin", "le raisin sec"], ["grapes", "le raisin"], ["chips", "les frites (GB)", ["fries"]], ["crisps", "les chips (GB)", ["chips"]], ["preservative", "le conservateur (aliment)"]]},
  { id: "clothes", label: "Vêtements et couleurs", words: [
    ["clothes", "les vêtements"], ["shirt", "la chemise"], ["T-shirt", "le tee-shirt", ["tshirt", "tee-shirt"]], ["jumper", "le pull", ["sweater", "pullover"]], ["trousers", "le pantalon", ["pants"]], ["jeans", "le jean"],
    ["dress", "la robe"], ["skirt", "la jupe"], ["shoes", "les chaussures"], ["trainers", "les baskets", ["sneakers"]], ["boots", "les bottes"], ["socks", "les chaussettes"], ["hat", "le chapeau"], ["gloves", "les gants"],
    ["belt", "la ceinture"], ["swimsuit", "le maillot de bain", ["swimming costume", "bathing suit"]], ["pocket", "la poche"], ["to wear", "porter (un vêtement)"], ["size", "la taille"], ["tight", "serré"], ["loose", "ample"],
    ["black", "noir"], ["white", "blanc"], ["red", "rouge"], ["blue", "bleu"], ["green", "vert"], ["yellow", "jaune"], ["pink", "rose"], ["purple", "violet"], ["brown", "marron"], ["grey", "gris", ["gray"]], ["light blue", "bleu clair"], ["dark green", "vert foncé"]]},
  { id: "house2", label: "Cuisine et objets", words: [
    ["pan", "la poêle", ["frying pan"]], ["saucepan", "la casserole", ["pot"]], ["knife", "le couteau"], ["fork", "la fourchette"], ["spoon", "la cuillère"], ["plate", "l'assiette"], ["glass", "le verre"], ["cup", "la tasse"], ["bowl", "le bol"],
    ["fridge", "le frigo", ["refrigerator"]], ["freezer", "le congélateur"], ["dishwasher", "le lave-vaisselle"], ["washing machine", "la machine à laver"], ["to peel", "éplucher"], ["to boil", "faire bouillir"], ["to fry", "faire frire"], ["to cut", "couper"], ["to mix", "mélanger"],
    ["garlic", "l'ail"], ["onion", "l'oignon"], ["pepper", "le poivre"], ["oil", "l'huile"], ["butter", "le beurre"], ["cheese", "le fromage"], ["ham", "le jambon"], ["pillow", "l'oreiller"], ["blanket", "la couverture"], ["towel", "la serviette (bain)"],
    ["mirror", "le miroir"], ["bin", "la poubelle", ["trash can", "garbage can"]], ["light", "la lumière"], ["stairs", "l'escalier"], ["ceiling", "le plafond"], ["wall", "le mur"], ["smell", "l'odeur"], ["dust", "la poussière"], ["tissue", "le mouchoir"], ["battery", "la batterie / la pile"]]},
  { id: "police", label: "Police, panne, arnaque", words: [
    ["fine", "l'amende"], ["driving licence", "le permis de conduire", ["driver's license", "driving license"]], ["insurance", "l'assurance"], ["to breathe", "respirer"], ["to pull over", "se ranger sur le côté"], ["speed limit", "la limite de vitesse"],
    ["drunk", "ivre"], ["thief", "le voleur"], ["to steal", "voler (dérober)"], ["to rob", "braquer, dévaliser"], ["scam", "l'arnaque", ["rip-off"]], ["to lie", "mentir"], ["to tell the truth", "dire la vérité"], ["true", "vrai"], ["false", "faux", ["fake"]],
    ["broken", "cassé"], ["out of order", "en panne (machine)"], ["technician", "le technicien"], ["air conditioning", "la climatisation"], ["leak", "la fuite"], ["to repair", "réparer", ["to fix", "to mend"]], ["tyre", "le pneu", ["tire"]], ["petrol", "l'essence", ["gas"]], ["traffic jam", "l'embouteillage"]]},
  { id: "xmas", label: "Noël et famille", words: [
    ["Christmas", "Noël"], ["present", "le cadeau", ["gift"]], ["to guess", "deviner"], ["to offer", "proposer"], ["to give a present", "offrir un cadeau", ["to give a gift"]], ["host", "l'hôte (qui reçoit)"], ["guest", "l'invité"], ["to invite", "inviter"],
    ["party", "la fête"], ["birthday", "l'anniversaire"], ["wedding", "le mariage"], ["christening", "le baptême", ["baptism"]], ["godmother", "la marraine"], ["godfather", "le parrain"], ["niece", "la nièce"], ["nephew", "le neveu"],
    ["aunt", "la tante"], ["uncle", "l'oncle"], ["cousin", "le cousin"], ["wife", "la femme (épouse)"], ["husband", "le mari"], ["mother-in-law", "la belle-mère"], ["childhood", "l'enfance"], ["foreigner", "l'étranger (personne)"], ["to hide", "cacher"], ["secret", "le secret"], ["to celebrate", "fêter"]]},
  { id: "links", label: "Mots de liaison et adverbes", words: [
    ["because", "parce que"], ["although", "bien que", ["though", "even though"]], ["however", "cependant"], ["so", "donc"], ["also", "aussi"], ["too", "trop / aussi"], ["enough", "assez"], ["almost", "presque", ["nearly"]],
    ["already", "déjà"], ["yet", "encore (négation)"], ["still", "toujours, encore"], ["always", "toujours"], ["never", "jamais"], ["often", "souvent"], ["sometimes", "parfois"], ["rarely", "rarement", ["seldom"]],
    ["soon", "bientôt"], ["later", "plus tard"], ["before", "avant"], ["after", "après"], ["during", "pendant"], ["while", "pendant que"], ["until", "jusqu'à", ["till"]], ["since", "depuis (date)"], ["for", "depuis (durée) / pour"],
    ["suddenly", "tout à coup", ["all of a sudden"]], ["maybe", "peut-être", ["perhaps"]], ["probably", "probablement"], ["especially", "surtout"], ["instead of", "au lieu de"], ["unless", "à moins que"], ["without", "sans"], ["everywhere", "partout"], ["somewhere", "quelque part"], ["nowhere", "nulle part"]]},
];
LEXIQUE_PLUS.forEach(l => LEXIQUE.push({ id: l.id, label: l.label, words: l.words.map(([es, fr, alt]) => ({ es, fr, alt: alt || [] })) }));
