/* ============================================================
   TÊTES DES PROFILS — petits portraits dessinés.
   FACE_OF : portrait attribué à un profil ; les autres profils en reçoivent un
   selon leur identifiant (toujours le même). Ajouter un portrait = une ligne dans FACES.
   ============================================================ */
const FACE_SKIN = { clair:["#edc4a3","#dca685"], dore:["#dca57b","#c58a60"], brun:["#a86f4c","#8d5839"], fonce:["#7a4c35","#623a27"] };
// bg : fond · skin : peau · hair : couleur des cheveux · cut : coupe · top : vêtement · more : barbe, lunettes, boucles
const FACES = [
  { bg:"#b9694a", skin:"clair", hair:"#3a2418", cut:"court",   top:"#f3e9d8", neck:"v",    more:["barbe"] },
  { bg:"#8d9b7c", skin:"clair", hair:"#6d3b22", cut:"long",    top:"#c98a4b", neck:"rond", more:["boucles"] },
  { bg:"#d9a75f", skin:"dore",  hair:"#2b1b14", cut:"carre",   top:"#5b6b62", neck:"v",    more:[] },
  { bg:"#6f8791", skin:"clair", hair:"#8a5a34", cut:"meche",   top:"#33424a", neck:"col",  more:["lunettes"] },
  { bg:"#c9907c", skin:"brun",  hair:"#1f1512", cut:"chignon", top:"#f3e9d8", neck:"rond", more:["boucles"] },
  { bg:"#a39a6b", skin:"fonce", hair:"#17110f", cut:"boucle",  top:"#c46a45", neck:"rond", more:[] },
  { bg:"#7d6a7a", skin:"dore",  hair:"#c9a063", cut:"long",    top:"#ead9c0", neck:"v",    more:[] },
  { bg:"#5f7f74", skin:"dore",  hair:"#241813", cut:"ras",     top:"#d8b27a", neck:"col",  more:["barbe"] },
];
const FACE_OF = { dylan:0, rebecca:1, laure:2, vincent:3, "jacques-breugne":7 };

function faceSvg(id){
  let h = 7; for(const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const f = FACES[id in FACE_OF ? FACE_OF[id] : 4 + h % (FACES.length - 4)], [s, sh] = FACE_SKIN[f.skin], H = f.hair, has = x => f.more.includes(x);
  const back = {
    long:    `<path d="M60 26C36 26 30 45 31 66c1 17-3 30-9 40 12 9 64 9 76 0-6-10-10-23-9-40 1-21-5-40-29-40Z" fill="${H}"/>`,
    carre:   `<path d="M60 26C35 26 29 44 29 62c0 12-1 20-3 28 9 5 59 5 68 0-2-8-3-16-3-28 0-18-6-36-31-36Z" fill="${H}"/>`,
    chignon: `<circle cx="60" cy="21" r="12" fill="${H}"/><path d="M60 28c-20 0-27 13-27 31h54c0-18-7-31-27-31Z" fill="${H}"/>`,
    boucle:  [[60,31,15],[43,36,13],[77,36,13],[33,50,12],[87,50,12],[31,65,10],[89,65,10]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${H}"/>`).join(""),
  }[f.cut] || "";
  const front = {
    court:   `<path d="M37 64c-5-20 1-37 23-38 17-1 28 11 23 38-2-9-4-14-7-18-11 3-24 2-32-2-4 5-6 11-7 20Z" fill="${H}"/>`,
    ras:     `<path d="M38 60c-3-19 5-30 22-30s25 11 22 30c-2-8-4-12-8-15-9-3-19-3-28 0-4 3-6 7-8 15Z" fill="${H}"/>`,
    meche:   `<path d="M37 63c-6-18-1-34 15-37 6-4 33-3 32 18 0 7 0 13-1 19-2-8-4-12-6-16-12 1-23-2-29-8-2 8-8 12-11 24Z" fill="${H}"/>`,
    long:    `<path d="M61 31c-14 0-26 10-26 36 9-7 19-18 26-33 6 15 16 26 24 33 0-26-10-36-24-36Z" fill="${H}"/>`,
    carre:   `<path d="M36 60c-3-22 9-30 24-30s27 8 24 30c-1-6-2-9-3-11-14 3-28 3-42 0-1 2-2 5-3 11Z" fill="${H}"/>`,
    chignon: `<path d="M36 62c-2-22 8-32 24-32s26 10 24 32c-3-12-11-19-24-21-13 2-21 9-24 21Z" fill="${H}"/>`,
    boucle:  [[46,42,9],[58,39,9],[70,41,9],[79,48,7],[39,49,7]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${H}"/>`).join(""),
  }[f.cut];
  const neck = {
    v:    `<path d="M48 100l12 20 12-20Z" fill="${s}"/>`,
    rond: `<path d="M46 101c3 12 25 12 28 0Z" fill="${s}"/>`,
    col:  `<path d="M50 101l10 13 10-13Z" fill="${s}"/><path d="M47 97l13 17-10 9-9-20Zm26 0L60 114l10 9 9-20Z" fill="#fff" fill-opacity=".22"/>`,
  }[f.neck];
  return `<svg class="face" viewBox="0 14 120 120" aria-hidden="true" focusable="false">
    <rect width="120" height="150" fill="${f.bg}"/><g transform="translate(0 12)">${back}
    <path d="M10 150c0-32 14-45 38-50h24c24 5 38 18 38 50Z" fill="${f.top}"/>
    <path d="M50 80h20v21c-4 7-16 7-20 0Z" fill="${s}"/>${neck}<path d="M50 88c6 6 14 6 20 0v5c-6 6-14 6-20 0Z" fill="${sh}"/>
    <circle cx="37" cy="66" r="5" fill="${sh}"/><circle cx="83" cy="66" r="5" fill="${sh}"/>
    <path d="M60 33c-16 0-23 11-23 28 0 19 10 31 23 31s23-12 23-31c0-17-7-28-23-28Z" fill="${s}"/>
    ${has("barbe") ? `<path d="M37 64c0 20 10 31 23 31s23-11 23-31c-3 8-5 11-9 12-8-3-20-3-28 0-4-1-6-4-9-12Z" fill="${H}"/>` : ""}
    <path d="M45 57c3-2 6-2 9 0M66 57c3-2 6-2 9 0" fill="none" stroke="${H}" stroke-width="2" stroke-linecap="round"/>
    <circle cx="50" cy="64" r="2.1" fill="#2a1c15"/><circle cx="70" cy="64" r="2.1" fill="#2a1c15"/>
    <path d="M60 64c-1 4-3 6-2 8 1 1 2 1 4 1" fill="none" stroke="${sh}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M53 80c4 4 10 4 14 0" fill="none" stroke="${has("barbe") ? s : "#a4553f"}" stroke-width="2.2" stroke-linecap="round"/>
    ${has("lunettes") ? `<g fill="none" stroke="#2a1c15" stroke-width="1.7"><circle cx="50" cy="64" r="7.5"/><circle cx="70" cy="64" r="7.5"/><path d="M57.500 63c2-1 3-1 5 0"/></g>` : ""}
    ${front}${has("boucles") ? `<circle cx="37" cy="75" r="2.600" fill="#e0b25c"/><circle cx="83" cy="75" r="2.600" fill="#e0b25c"/>` : ""}</g></svg>`;
}
