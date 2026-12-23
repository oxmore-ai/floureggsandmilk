import type { TAGS } from './tags';

/** English lives at the root; every other language gets its own folder, like /fr/. */
export const LANGS = { en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español' } as const;
export type Lang = keyof typeof LANGS;
type Tag = (typeof TAGS)[number];
type Pair = [one: string, many: string];

export interface Words {
  units: { tsp: string; tbsp: string; oz: string; cup: Pair; pinch: Pair; hour: string; min: string };
  skip: string; mainNav: string; footerNav: string; language: string; recipes: string; basics: string; strap: string;
  tags: Record<Tag, string>;
  homeTitle: string; homeDescription: string; heading: string; flour: string; eggs: string; milk: string; heroAlt: string;
  lead: (n: number) => string; browse: string; workOut: string; start: string; all: (n: number) => string;
  ratioTitle: string; ratioText: string; style: string; styles: { thin: string; fluffy: string; puffed: string };
  notes: { thin: Pair; fluffy: Pair; puffed: Pair };
  people: (n: number) => string; peopleLabel: string; fewerPeople: string; morePeople: string;
  listTitle: string; listDescription: string; listHeading: string; search: string; placeholder: string; show: string; any: string;
  count: (n: number) => string; none: string; clear: string;
  prep: string; rest: string; cook: string; total: string; picture: (t: string) => string;
  ingredients: string; servings: string; fewer: string; more: string; serves: (n: number) => string; batches: (n: number) => string; seoRecipe: (t: string) => string; home: string; path: string; unitsLabel: string;
  metric: string; us: string; makes: (s: string) => string; method: string; awake: string; print: string;
  timer: (d: string) => string; left: (t: string) => string; done: string; finished: (d: string) => string;
  tip: string; next: string; untranslated: string; category: string;
  lostTitle: string; lost: string; lostText: string;
}

const en: Words = {
  units: { tsp: 'tsp', tbsp: 'tbsp', oz: 'oz', cup: ['cup', 'cups'], pinch: ['pinch', 'pinches'], hour: 'hr', min: 'min' },
  skip: 'Skip to content', mainNav: 'Main', footerNav: 'Footer', language: 'Language', recipes: 'Recipes', basics: 'Batter basics',
  strap: 'Pancake recipes, thick, thin and everything in between.',
  tags: { Fluffy: 'Fluffy', Thin: 'Thin', Oven: 'Oven', Savoury: 'Savoury', Vegan: 'Vegan', 'Gluten-free': 'Gluten-free', 'Dog-friendly': 'Dog-friendly' },
  homeTitle: 'Pancake recipes', homeDescription: 'Pancake recipes from fluffy buttermilk stacks to thin crêpes and Dutch babies, with amounts that scale to your table.',
  heading: 'Flour, eggs and milk', flour: 'Flour', eggs: 'Eggs', milk: 'Milk',
  heroAlt: 'A tall stack of pancakes with butter and syrup, between a sack of flour, some eggs and a bottle of milk',
  lead: (n) => `Three things you probably have already, and ${n} good reasons to get the pan out.`,
  browse: 'Browse recipes', workOut: 'Work out my batter', start: 'Good places to start', all: (n) => `All ${n} recipes`,
  ratioTitle: 'Same three ingredients, very different pancakes',
  ratioText: 'More milk makes a batter run thin. More flour makes it stand tall. More egg makes it puff. Pick a style and we’ll do the sums.',
  style: 'Style', styles: { thin: 'Thin', fluffy: 'Fluffy', puffed: 'Oven-puffed' },
  notes: {
    thin: ['Add a pinch of salt and rest for 30 minutes. Try it with ', 'lemon and sugar'],
    fluffy: ['Add 1½ tsp of baking powder for every 120 g of flour. For more detail, see the ', 'blueberry pancakes'],
    puffed: ['Bake in a very hot, well-buttered skillet, one pan for every four people. The full method is in the ', 'Dutch baby'],
  },
  people: (n) => `${n} people`, peopleLabel: 'Number of people', fewerPeople: 'Fewer people', morePeople: 'More people',
  listTitle: 'All pancake recipes', listDescription: 'Browse every pancake recipe: fluffy, thin, oven-baked, savoury, vegan and gluten-free.',
  listHeading: 'Pancake recipes', search: 'Search by name or ingredient', placeholder: 'Try buckwheat or cherries', show: 'Show', any: 'All',
  count: (n) => `${n} ${n === 1 ? 'recipe' : 'recipes'}`, none: 'Nothing matches that. Try a different word, or start again.', clear: 'Show all recipes',
  seoRecipe: (t) => `${t} recipe`, home: 'Home', path: 'Breadcrumb',
  prep: 'Prep', rest: 'Rest', cook: 'Cook', total: 'Total', picture: (t) => `Illustration of ${t}`,
  ingredients: 'Ingredients', servings: 'Servings', fewer: 'Fewer servings', more: 'More servings', serves: (n) => `Serves ${n}`, batches: (n) => `${n} ${n === 1 ? 'batch' : 'batches'}`, unitsLabel: 'Units',
  metric: 'Metric', us: 'US cups', makes: (s) => `Makes ${s}`, method: 'Method', awake: 'Keep screen on', print: 'Print',
  timer: (d) => `Start ${d} timer`, left: (t) => `${t} left. Stop`, done: 'Time’s up. Start again', finished: (d) => `Your ${d} timer has finished.`,
  tip: 'Worth knowing', next: 'Make these next', untranslated: '', category: 'Pancakes',
  lostTitle: 'Page not found', lost: 'This one stuck to the pan', lostText: 'We can’t find that page. It may have moved, or the link may be wrong.',
};

const fr: Words = {
  units: { tsp: 'c. à c.', tbsp: 'c. à s.', oz: 'oz', cup: ['tasse', 'tasses'], pinch: ['pincée', 'pincées'], hour: 'h', min: 'min' },
  skip: 'Aller au contenu', mainNav: 'Navigation principale', footerNav: 'Pied de page', language: 'Langue', recipes: 'Recettes', basics: 'Réussir sa pâte',
  strap: 'Des recettes de pancakes et de crêpes, des plus épais aux plus fines.',
  tags: { Fluffy: 'Moelleux', Thin: 'Fin', Oven: 'Au four', Savoury: 'Salé', Vegan: 'Végan', 'Gluten-free': 'Sans gluten', 'Dog-friendly': 'Pour chiens' },
  homeTitle: 'Recettes de pancakes et de crêpes', homeDescription: 'Des recettes de pancakes et de crêpes, du pancake moelleux au babeurre au Dutch baby, avec des quantités adaptées à votre tablée.',
  heading: 'Farine, œufs et lait', flour: 'Farine', eggs: 'Œufs', milk: 'Lait',
  heroAlt: 'Une haute pile de pancakes au beurre et au sirop, entre un sac de farine, des œufs et une bouteille de lait',
  lead: (n) => `Trois ingrédients que vous avez sans doute déjà, et ${n} bonnes raisons de sortir la poêle.`,
  browse: 'Voir les recettes', workOut: 'Calculer ma pâte', start: 'Pour bien commencer', all: (n) => `Les ${n} recettes`,
  ratioTitle: 'Trois mêmes ingrédients, des résultats très différents',
  ratioText: 'Plus de lait donne une pâte fluide. Plus de farine donne de l’épaisseur. Plus d’œufs font gonfler. Choisissez un style, on s’occupe du calcul.',
  style: 'Style', styles: { thin: 'Fin', fluffy: 'Moelleux', puffed: 'Gonflé au four' },
  notes: {
    thin: ['Ajoutez une pincée de sel et laissez reposer 30 minutes. À essayer avec ', 'du citron et du sucre'],
    fluffy: ['Ajoutez 1½ c. à c. de levure chimique pour 120 g de farine. Pour plus de détails, voyez ', 'les pancakes aux myrtilles'],
    puffed: ['Faites cuire dans une poêle très chaude et bien beurrée, une poêle pour quatre personnes. Toutes les étapes sont dans ', 'la recette du Dutch baby'],
  },
  people: (n) => `${n} pers.`, peopleLabel: 'Nombre de personnes', fewerPeople: 'Moins de personnes', morePeople: 'Plus de personnes',
  listTitle: 'Toutes les recettes', listDescription: 'Toutes nos recettes de pancakes et de crêpes : moelleuses, fines, au four, salées, véganes et sans gluten.',
  listHeading: 'Pancakes et crêpes', search: 'Chercher par nom ou par ingrédient', placeholder: 'Par exemple sarrasin ou cerises', show: 'Afficher', any: 'Tout',
  count: (n) => `${n} ${n < 2 ? 'recette' : 'recettes'}`, none: 'Aucun résultat. Essayez un autre mot ou repartez de zéro.', clear: 'Voir toutes les recettes',
  seoRecipe: (t) => `${t} : la recette`, home: 'Accueil', path: 'Fil d’Ariane',
  prep: 'Préparation', rest: 'Repos', cook: 'Cuisson', total: 'Total', picture: (t) => `Illustration : ${t}`,
  ingredients: 'Ingrédients', servings: 'Portions', fewer: 'Moins de portions', more: 'Plus de portions', serves: (n) => `${n} pers.`, batches: (n) => `${n} ${n < 2 ? 'fournée' : 'fournées'}`, unitsLabel: 'Unités',
  metric: 'Métrique', us: 'Tasses US', makes: (s) => `Quantité : ${s}`, method: 'Préparation', awake: 'Garder l’écran allumé', print: 'Imprimer',
  timer: (d) => `Lancer le minuteur (${d})`, left: (t) => `Encore ${t}. Arrêter`, done: 'C’est prêt. Relancer', finished: (d) => `Le minuteur de ${d} est terminé.`,
  tip: 'Bon à savoir', next: 'À essayer ensuite', untranslated: 'Cette recette n’est pas encore traduite. La voici en anglais.', category: 'Pancakes et crêpes',
  lostTitle: 'Page introuvable', lost: 'Celle-ci a attaché à la poêle', lostText: 'Cette page est introuvable. Elle a peut-être été déplacée, ou le lien est incorrect.',
};

const de: Words = {
  units: { tsp: 'TL', tbsp: 'EL', oz: 'oz', cup: ['Cup', 'Cups'], pinch: ['Prise', 'Prisen'], hour: 'Std.', min: 'Min.' },
  skip: 'Zum Inhalt springen', mainNav: 'Hauptmenü', footerNav: 'Fußzeile', language: 'Sprache', recipes: 'Rezepte', basics: 'Teig-Tipps',
  strap: 'Pfannkuchenrezepte: dick, dünn und alles dazwischen.',
  tags: { Fluffy: 'Fluffig', Thin: 'Dünn', Oven: 'Aus dem Ofen', Savoury: 'Herzhaft', Vegan: 'Vegan', 'Gluten-free': 'Glutenfrei', 'Dog-friendly': 'Für Hunde' },
  homeTitle: 'Pfannkuchenrezepte', homeDescription: 'Pfannkuchenrezepte von fluffigen Buttermilch-Pancakes bis zu dünnen Crêpes und Dutch Baby, mit Mengen passend für deinen Tisch.',
  heading: 'Mehl, Eier und Milch', flour: 'Mehl', eggs: 'Eier', milk: 'Milch',
  heroAlt: 'Ein hoher Stapel Pancakes mit Butter und Sirup zwischen einem Sack Mehl, Eiern und einer Flasche Milch',
  lead: (n) => `Drei Zutaten, die du wahrscheinlich schon hast, und ${n} gute Gründe, die Pfanne rauszuholen.`,
  browse: 'Rezepte ansehen', workOut: 'Teig berechnen', start: 'Gut für den Anfang', all: (n) => `Alle ${n} Rezepte`,
  ratioTitle: 'Drei gleiche Zutaten, ganz andere Pfannkuchen',
  ratioText: 'Mehr Milch macht den Teig dünn. Mehr Mehl macht ihn dick. Mehr Ei lässt ihn aufgehen. Such dir einen Stil aus, wir rechnen.',
  style: 'Stil', styles: { thin: 'Dünn', fluffy: 'Fluffig', puffed: 'Im Ofen aufgegangen' },
  notes: {
    thin: ['Eine Prise Salz zugeben und 30 Minuten ruhen lassen. Probier dazu ', 'Zitrone und Zucker'],
    fluffy: ['Pro 120 g Mehl 1½ TL Backpulver zugeben. Mehr dazu im Rezept für ', 'Blaubeer-Pancakes'],
    puffed: ['In einer sehr heißen, gut gebutterten Pfanne backen, eine Pfanne für vier Personen. Die ganze Anleitung steht im Rezept für ', 'Dutch Baby'],
  },
  people: (n) => `${n} Pers.`, peopleLabel: 'Anzahl der Personen', fewerPeople: 'Weniger Personen', morePeople: 'Mehr Personen',
  listTitle: 'Alle Pfannkuchenrezepte', listDescription: 'Alle Pfannkuchenrezepte: fluffig, dünn, aus dem Ofen, herzhaft, vegan und glutenfrei.',
  listHeading: 'Pfannkuchen-Rezepte', search: 'Nach Name oder Zutat suchen', placeholder: 'Zum Beispiel Buchweizen', show: 'Anzeigen', any: 'Alle',
  count: (n) => `${n} ${n === 1 ? 'Rezept' : 'Rezepte'}`, none: 'Dazu gibt es nichts. Versuch ein anderes Wort oder fang neu an.', clear: 'Alle Rezepte zeigen',
  seoRecipe: (t) => `${t}: Rezept`, home: 'Startseite', path: 'Brotkrümelnavigation',
  prep: 'Vorbereitung', rest: 'Ruhezeit', cook: 'Kochzeit', total: 'Gesamt', picture: (t) => `Illustration: ${t}`,
  ingredients: 'Zutaten', servings: 'Portionen', fewer: 'Weniger Portionen', more: 'Mehr Portionen', serves: (n) => `${n} Pers.`, batches: (n) => `${n} ${n === 1 ? 'Teigmenge' : 'Teigmengen'}`, unitsLabel: 'Einheiten',
  metric: 'Metrisch', us: 'US-Cups', makes: (s) => `Ergibt ${s}`, method: 'Zubereitung', awake: 'Bildschirm anlassen', print: 'Drucken',
  timer: (d) => `Timer starten (${d})`, left: (t) => `Noch ${t}. Stopp`, done: 'Fertig. Neu starten', finished: (d) => `Der Timer (${d}) ist abgelaufen.`,
  tip: 'Gut zu wissen', next: 'Als Nächstes ausprobieren', untranslated: 'Dieses Rezept ist noch nicht übersetzt. Hier ist es auf Englisch.', category: 'Pfannkuchen',
  lostTitle: 'Seite nicht gefunden', lost: 'Die hier klebt an der Pfanne', lostText: 'Wir können diese Seite nicht finden. Vielleicht wurde sie verschoben oder der Link stimmt nicht.',
};

const es: Words = {
  units: { tsp: 'cdta.', tbsp: 'cda.', oz: 'oz', cup: ['taza', 'tazas'], pinch: ['pizca', 'pizcas'], hour: 'h', min: 'min' },
  skip: 'Ir al contenido', mainNav: 'Menú principal', footerNav: 'Pie de página', language: 'Idioma', recipes: 'Recetas', basics: 'Trucos de masa',
  strap: 'Recetas de tortitas y crepes, gruesas, finas y todo lo que hay en medio.',
  tags: { Fluffy: 'Esponjosas', Thin: 'Finas', Oven: 'Al horno', Savoury: 'Saladas', Vegan: 'Veganas', 'Gluten-free': 'Sin gluten', 'Dog-friendly': 'Para perros' },
  homeTitle: 'Recetas de tortitas y crepes', homeDescription: 'Recetas de tortitas y crepes, desde las esponjosas de suero de leche hasta el Dutch baby, con cantidades a la medida de tu mesa.',
  heading: 'Harina, huevos y leche', flour: 'Harina', eggs: 'Huevos', milk: 'Leche',
  heroAlt: 'Una torre de tortitas con mantequilla y sirope, entre un saco de harina, unos huevos y una botella de leche',
  lead: (n) => `Tres cosas que seguramente ya tienes y ${n} buenas razones para sacar la sartén.`,
  browse: 'Ver recetas', workOut: 'Calcular mi masa', start: 'Para empezar', all: (n) => `Las ${n} recetas`,
  ratioTitle: 'Tres ingredientes iguales, resultados muy distintos',
  ratioText: 'Más leche da una masa fina. Más harina le da altura. Más huevo la hace subir. Elige un estilo y nosotros hacemos las cuentas.',
  style: 'Estilo', styles: { thin: 'Finas', fluffy: 'Esponjosas', puffed: 'Infladas al horno' },
  notes: {
    thin: ['Añade una pizca de sal y deja reposar 30 minutos. Pruébalas con ', 'limón y azúcar'],
    fluffy: ['Añade 1½ cdta. de levadura química por cada 120 g de harina. Tienes más detalles en ', 'las tortitas de arándanos'],
    puffed: ['Hornea en una sartén muy caliente y con bastante mantequilla, una por cada cuatro personas. El método completo está en ', 'la receta del Dutch baby'],
  },
  people: (n) => `${n} personas`, peopleLabel: 'Número de personas', fewerPeople: 'Menos personas', morePeople: 'Más personas',
  listTitle: 'Todas las recetas', listDescription: 'Todas las recetas de tortitas y crepes: esponjosas, finas, al horno, saladas, veganas y sin gluten.',
  listHeading: 'Tortitas y crepes', search: 'Buscar por nombre o ingrediente', placeholder: 'Por ejemplo, sarraceno', show: 'Mostrar', any: 'Todas',
  count: (n) => `${n} ${n === 1 ? 'receta' : 'recetas'}`, none: 'No hay resultados. Prueba con otra palabra o empieza de nuevo.', clear: 'Ver todas las recetas',
  seoRecipe: (t) => `${t}: receta`, home: 'Inicio', path: 'Ruta de navegación',
  prep: 'Preparación', rest: 'Reposo', cook: 'Cocción', total: 'Total', picture: (t) => `Ilustración: ${t}`,
  ingredients: 'Ingredientes', servings: 'Raciones', fewer: 'Menos raciones', more: 'Más raciones', serves: (n) => `${n} pers.`, batches: (n) => `${n} ${n === 1 ? 'tanda' : 'tandas'}`, unitsLabel: 'Unidades',
  metric: 'Métrico', us: 'Tazas US', makes: (s) => `Cantidad: ${s}`, method: 'Elaboración', awake: 'Mantener pantalla encendida', print: 'Imprimir',
  timer: (d) => `Iniciar temporizador (${d})`, left: (t) => `Quedan ${t}. Parar`, done: 'Listo. Volver a empezar', finished: (d) => `El temporizador de ${d} ha terminado.`,
  tip: 'Conviene saber', next: 'Prueba después', untranslated: 'Esta receta aún no está traducida. Aquí la tienes en inglés.', category: 'Tortitas y crepes',
  lostTitle: 'Página no encontrada', lost: 'Esta se ha pegado a la sartén', lostText: 'No encontramos esa página. Puede que se haya movido o que el enlace no sea correcto.',
};

export const WORDS: Record<Lang, Words> = { en, fr, de, es };
export const isLang = (s?: string): s is Lang => !!s && s in LANGS;
export const toLang = (s?: string): Lang => (isLang(s) ? s : 'en');
/** url('fr', '/recipes/') → '/fr/recipes/' */
export const url = (lang: Lang, path: string) => (lang === 'en' ? path : `/${lang}${path}`);
/** One route per language, for pages under src/pages/[...lang]/. */
export const langPaths = () => (Object.keys(LANGS) as Lang[]).map((l) => ({ params: { lang: l === 'en' ? undefined : l } }));
/** Lower case without accents, so "crepe" finds "crêpe". */
export const plain = (s: string) => s.toLowerCase().replace(/œ/g, 'oe').replace(/ß/g, 'ss').normalize('NFD').replace(/\p{M}/gu, '');
