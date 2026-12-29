'use strict';
const categories=[
 {name:'Haushalt',icon:'🧽'},
 {name:'Obst/Gemüse',icon:'🥕'},
 {name:'Gebäck',icon:'🥐'},
 {name:'Sonstiges',icon:'🛒'},
 {name:'Fleisch/Wurst',icon:'🥩'},
 {name:'Milch/Kühlregal',icon:'🥛'}
];
const fold=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss');
const rules=[
 [0,/waschmittel|weichspuler|spulmittel|geschirrspul|spulmasch|reiniger|putz|mullbeutel|mullsack|abfallsack|klopapier|toilettenpapier|kuchenrolle|kuchenpapier|papierhandtuch|taschentuch|serviette|schwamm|schwamme|alufolie|frischhaltefolie|backpapier|gefrierbeutel|seife|shampoo|duschgel|zahnpasta|zahnburste|deo\b|rasier|batterie|kerze|handcreme|haushalt|windel|katzenstreu/],
 [3,/haferflocken|haferkleie|reis|nudel|pasta|spaghetti|penne|mehl|griess|gries|zucker|salz|pfeffer|gewurz|paprikapulver|currypulver|olivenol|sonnenblumenol|rapsol|essig|honig|marmelade|konfiture|mohn|backpulver|vanillezucker|kakao|kaffee|\btee\b|wasser|saft|bier|wein|schokolade|keks|cornflakes|musli|dose|konserve|passierte tomaten|tomatenmark|ketchup|senf|mayonnaise|sojasauce|suppe(nwurfel)?|bruhwurfel|nussmus|erdnussbutter|kokosmilch|getrocknet|rosinen|tiefkuhl|\btk\b|tiefgefroren|linsen|kichererbsen|bohnen im glas|eingelegt|pizzateig trocken|paniermehl|semmelbrosel/],
 [4,/fleisch|faschiert|hackfleisch|huhn|hahnchen|huhner|pute|truthahn|rind|schwein|kalb|lamm|steak|filet|schnitzel|schinken|speck|salami|wurst|wurstel|frankfurter|bratwurst|leberkas|leberkas|leberkase|prosciutto|bacon|aufschnitt|lachs|forelle|thunfisch frisch|garnelen|fisch|seelachs/],
 [5,/milch|joghurt|yoghurt|topfen|quark|butter|margarine|sahne|schlagobers|schlagrahm|obers|sauerrahm|sauerrahm|rahm|creme fraiche|skyr|kase|mozzarella|feta|parmesan|ricotta|mascarpone|gouda|emmentaler|camembert|brie\b|frischkase|hutt enkase|huttenkase|\beier\b|\bei\b|eiprodukt|tofu|tempeh|hummus|pudding|kefir|buttermilch|blatterteig|pizzateig|gnocchi|tortellini|frische hefe|germ|aufstrich|kuhlregal/],
 [2,/\bbrot\b|vollkornbrot|roggenbrot|weissbrot|toast|semmel|weckerl|wecken|brotchen|baguette|ciabatta|croissant|kipferl|brezel|laugen|kornspitz|geb ack|geback|mohnflesserl|focaccia|fladenbrot|burgerbun|burger bun|hotdogbrot|pita/],
 [1,/apfel|apfel|birne|banane|orange|mandarine|zitrone|limette|grapefruit|traube|erdbeer|himbeer|heidelbeer|brombeer|ribisel|johannisbeer|marille|aprikose|pfirsich|nektarine|zwetsch|pflaume|melone|kiwi|mango|ananas|granatapfel|avocado|tomate|paradeiser|paprika|pepperoni|peperoni|gurke|zucchini|melanzani|aubergine|karotte|mohre|mohren|gelbe rube|rote rube|rote bete|kartoffel|erdapfel|erda p fel|erdapfel|zwiebel|knoblauch|lauch|porree|brokkoli|karfiol|blumenkohl|kohl|kraut|kurbis|sellerie|fenchel|radieschen|rettich|spargel|spinat|rucola|salat|champignon|pilz|schwammerl|petersilie|basilikum|schnittlauch|koriander|minze|ingwer|chili|susskartoffel|obst|gemuse|mais frisch|erbsen frisch|fisole|grune bohne/]
];
function classify(text){const t=fold(text);if(/thunfisch(?:\s+(?:in|aus)\b|\s*\()|sardinen|dosenfisch|trockenhefe|trockengerm|kokosmilch/.test(t))return 3; if(/\b(?:salatgurke|fleischtomate|fleischparadeiser)\b/.test(t))return 1;for(const [id,re] of rules)if(re.test(t))return id;return 3}
function parseList(raw){return String(raw).split(/\r?\n|;|,(?!\d)/).map(s=>s.trim().replace(/^\s*(?:[-–•*]|\d+[.)]|\[[ xX]\])\s+/,'').replace(/^\s*[-–•*]\s*/,'').trim()).filter(s=>s&&!/^(?:zutaten(?:liste)?|einkaufsliste|einkauf|fur \d+ portionen|ingredients)\s*:?$/i.test(fold(s))&&!/^(?:haushalt|obst\s*\/\s*gemuse|geback|sonstiges|fleisch\s*\/\s*wurst|milch\s*\/\s*kuhlregal)\s*:?$/i.test(fold(s)))}
