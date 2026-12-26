import type { Lang } from './i18n';

/**
 * Amazon store and Associates tag for each language, e.g. tag: 'yourname-21'.
 * Each country has its own Associates programme and its own tag. While a tag is empty,
 * links still work but earn nothing, and the affiliate notice stays hidden.
 */
export const AMAZON: Record<Lang, { store: string; tag: string }> = {
  en: { store: 'www.amazon.co.uk', tag: 'rjmlb20-21' },
  fr: { store: 'www.amazon.fr', tag: 'rjmlb20-21' },
  de: { store: 'www.amazon.de', tag: 'rjmlb20-21' },
  es: { store: 'www.amazon.es', tag: 'rjmlb20-21' },
};

/** `search` is an Amazon search, or a full product address to link to one product. */
export interface Item { name: string; text: string; search: string }
export const KIT = ['pan', 'skillet', 'spatula', 'scales', 'whisk', 'blender', 'poffertjes', 'bottle'] as const;
export type Kit = (typeof KIT)[number];
export const KIT_COLOR: Record<Kit, string> = { pan: 'butter', skillet: 'tomato', spatula: 'sky', scales: 'mint', whisk: 'pink', blender: 'berry', poffertjes: 'butter', bottle: 'sky' };

/** Which recipes really call for each item. */
export const USED_IN: Record<Kit, string[]> = {
  pan: ['lemon-and-sugar', 'buckwheat-galettes', 'japanese-souffle'],
  skillet: ['dutch-baby'],
  spatula: ['japanese-souffle', 'banana-oat'],
  scales: ['japanese-souffle', 'lemon-and-sugar'],
  whisk: ['lemon-and-sugar', 'kaiserschmarrn', 'japanese-souffle'],
  blender: ['banana-oat', 'dog-pancakes', 'dutch-baby'],
  poffertjes: ['poffertjes'],
  bottle: ['poffertjes'],
};

export function amazon(lang: Lang, search: string): string {
  const { store, tag } = AMAZON[lang];
  const link = new URL(search.startsWith('https://') ? search : `https://${store}/s`);
  if (!search.startsWith('https://')) link.searchParams.set('k', search);
  if (tag) link.searchParams.set('tag', tag);
  return link.href;
}

interface Page {
  nav: string; title: string; seo: string; description: string; lead: string; notice: string;
  items: Record<Kit, Item>; usedIn: string; buy: string; newTab: string; useful: string; skipTitle: string; skip: string;
}

export const EQUIPMENT: Record<Lang, Page> = {
  en: {
    nav: 'Equipment', title: 'Pancake equipment', seo: 'Pancake equipment: pans and tools worth having',
    description: 'What you need to make pancakes at home, what to look for in a pan, and which tools you can skip.',
    lead: 'You can make most of our recipes with a decent frying pan and a spatula. Here’s what to look for, and what each thing is for.',
    notice: 'As an Amazon Associate we earn from qualifying purchases. If you buy through the links on this page, we may earn a commission, at no extra cost to you.',
    usedIn: 'Useful for', buy: 'Find on Amazon', newTab: 'opens in a new tab', useful: 'Useful kit',
    skipTitle: 'What you don’t need', skip: 'Skip electric pancake makers, batter dispensers and shaped moulds unless you’d enjoy them. A ladle and a frying pan do the same job.',
    items: {
      pan: { name: 'Non-stick frying pan', search: 'non-stick crepe pan 28cm', text: 'The one thing worth spending on. Look for a flat, heavy base and low sides, so a spatula slides in easily. 28 cm suits crêpes and galettes. Check that it works on your hob, especially if you have induction.' },
      skillet: { name: 'Cast iron skillet', search: 'cast iron skillet 25cm', text: 'Goes from hob to oven and holds its heat, which is what makes a Dutch baby climb. Get one about 25 cm (10 inches) wide. It’s heavy, and the handle gets as hot as the pan.' },
      spatula: { name: 'Wide, thin spatula', search: 'wide thin silicone spatula turner', text: 'A thin edge gets under soft pancakes without tearing them. Choose silicone or nylon for a non-stick pan, as metal scratches the coating.' },
      scales: { name: 'Digital kitchen scales', search: 'digital kitchen scales 1g', text: 'A cup of flour can vary a lot depending on how you fill it. Scales that read to 1 g and reset to zero let you weigh everything into one bowl.' },
      whisk: { name: 'Balloon whisk', search: 'balloon whisk stainless steel', text: 'Enough for any batter. For egg whites, an electric hand whisk is far quicker and saves your arm.' },
      blender: { name: 'Blender', search: 'jug blender', text: 'Turns oats into flour and makes a smooth batter in seconds. A stick blender with a tall beaker also works for small batches.' },
      poffertjes: { name: 'Poffertjes pan', search: 'poffertjes pan', text: 'The small dimples give poffertjes their puffy shape. A pan with larger hollows, sold for æbleskiver or takoyaki, makes rounder ones that take longer to cook.' },
      bottle: { name: 'Squeezy bottle', search: 'squeeze sauce bottle wide nozzle', text: 'The tidiest way to fill a dimpled pan. Pick a wide nozzle and a wide neck, or thick batter will clog it and it will be hard to clean.' },
    },
  },
  fr: {
    nav: 'Matériel', title: 'Matériel à pancakes et à crêpes', seo: 'Matériel à crêpes et à pancakes : poêles et ustensiles utiles',
    description: 'Ce qu’il faut pour faire des crêpes et des pancakes à la maison, comment choisir une poêle et ce dont vous pouvez vous passer.',
    lead: 'Une bonne poêle et une spatule suffisent pour la plupart de nos recettes. Voici comment les choisir, et à quoi sert chaque ustensile.',
    notice: 'En tant que Partenaire Amazon, nous réalisons un bénéfice sur les achats remplissant les conditions requises. Si vous achetez via les liens de cette page, nous pouvons toucher une commission, sans frais supplémentaires pour vous.',
    usedIn: 'Utile pour', buy: 'Chercher sur Amazon', newTab: 'nouvel onglet', useful: 'Matériel utile',
    skipTitle: 'Ce dont vous pouvez vous passer', skip: 'Oubliez les appareils électriques à pancakes, les distributeurs de pâte et les moules fantaisie, sauf si cela vous amuse. Une louche et une poêle font le même travail.',
    items: {
      pan: { name: 'Poêle antiadhésive', search: 'poêle à crêpes antiadhésive 28 cm', text: 'Le seul achat qui mérite un vrai budget. Choisissez un fond plat et épais et des bords bas, pour glisser facilement la spatule. 28 cm convient aux crêpes et aux galettes. Vérifiez qu’elle va sur votre plaque, surtout à induction.' },
      skillet: { name: 'Poêle en fonte', search: 'poêle en fonte 25 cm', text: 'Elle passe du feu au four et garde la chaleur, ce qui fait grimper le Dutch baby. Prenez-la d’environ 25 cm. Elle est lourde et son manche devient aussi chaud que la poêle.' },
      spatula: { name: 'Spatule large et fine', search: 'spatule large fine silicone cuisine', text: 'Un bord fin passe sous les pancakes tendres sans les déchirer. Préférez le silicone ou le nylon avec une poêle antiadhésive, car le métal raye le revêtement.' },
      scales: { name: 'Balance de cuisine', search: 'balance de cuisine électronique 1 g', text: 'Précise à 1 g et avec une fonction tare, elle permet de tout peser dans un seul saladier. C’est surtout utile pour les petites quantités, comme dans les pancakes soufflés.' },
      whisk: { name: 'Fouet', search: 'fouet ballon inox cuisine', text: 'Il suffit pour toutes les pâtes. Pour monter des blancs en neige, un batteur électrique est bien plus rapide et moins fatigant.' },
      blender: { name: 'Blender', search: 'blender mixeur', text: 'Il transforme l’avoine en farine et donne une pâte lisse en quelques secondes. Un mixeur plongeant avec un grand gobelet convient aussi aux petites quantités.' },
      poffertjes: { name: 'Poêle à poffertjes', search: 'poêle à poffertjes', text: 'Ses petites alvéoles donnent aux poffertjes leur forme bombée. Une poêle à alvéoles plus grandes, vendue pour les æbleskiver ou les takoyaki, en fait de plus ronds et plus longs à cuire.' },
      bottle: { name: 'Flacon souple', search: 'flacon souple cuisine sauce', text: 'Le moyen le plus propre de remplir une poêle à alvéoles. Choisissez un bec et un col larges, sinon la pâte épaisse le bouche et il est difficile à laver.' },
    },
  },
  de: {
    nav: 'Zubehör', title: 'Pfannkuchen-Zubehör', seo: 'Pfannkuchen-Zubehör: Pfannen und Helfer, die sich lohnen',
    description: 'Was du für Pfannkuchen zu Hause brauchst, worauf es bei der Pfanne ankommt und worauf du verzichten kannst.',
    lead: 'Für die meisten unserer Rezepte reichen eine gute Pfanne und ein Pfannenwender. Hier steht, worauf du achten solltest und wofür was gut ist.',
    notice: 'Als Amazon-Partner verdienen wir an qualifizierten Verkäufen. Wenn du über die Links auf dieser Seite einkaufst, erhalten wir eventuell eine Provision. Für dich entstehen keine Mehrkosten.',
    usedIn: 'Praktisch für', buy: 'Bei Amazon suchen', newTab: 'öffnet einen neuen Tab', useful: 'Praktisches Zubehör',
    skipTitle: 'Was du nicht brauchst', skip: 'Elektrische Pancake-Maker, Teigspender und Motivformen kannst du dir sparen, außer du hast Spaß daran. Eine Kelle und eine Pfanne tun es genauso.',
    items: {
      pan: { name: 'Beschichtete Pfanne', search: 'Crêpepfanne beschichtet 28 cm', text: 'Hier lohnt es sich, etwas mehr auszugeben. Achte auf einen ebenen, schweren Boden und einen niedrigen Rand, damit der Pfannenwender leicht darunterkommt. 28 cm passen für Crêpes und Galettes. Prüfe, ob sie für deinen Herd geeignet ist, vor allem bei Induktion.' },
      skillet: { name: 'Gusseiserne Pfanne', search: 'Gusseisenpfanne 25 cm', text: 'Sie darf vom Herd in den Ofen und speichert Hitze, und genau das lässt ein Dutch Baby aufgehen. Etwa 25 cm sind richtig. Sie ist schwer, und der Griff wird so heiß wie die Pfanne.' },
      spatula: { name: 'Breiter, dünner Pfannenwender', search: 'Pfannenwender breit dünn Silikon', text: 'Eine dünne Kante kommt unter weiche Pancakes, ohne sie zu zerreißen. Für beschichtete Pfannen Silikon oder Nylon nehmen, denn Metall zerkratzt die Beschichtung.' },
      scales: { name: 'Digitale Küchenwaage', search: 'digitale Küchenwaage 1 g', text: 'Mit 1-g-Anzeige und Tara-Funktion kannst du alles in eine einzige Schüssel wiegen. Das hilft vor allem bei kleinen Mengen, etwa für Soufflé-Pancakes.' },
      whisk: { name: 'Schneebesen', search: 'Schneebesen Edelstahl', text: 'Reicht für jeden Teig. Für Eischnee ist ein elektrisches Handrührgerät viel schneller und schont den Arm.' },
      blender: { name: 'Standmixer', search: 'Standmixer', text: 'Macht aus Haferflocken Mehl und in Sekunden glatten Teig. Für kleine Mengen geht auch ein Stabmixer mit hohem Becher.' },
      poffertjes: { name: 'Poffertjespfanne', search: 'Poffertjespfanne', text: 'Die kleinen Mulden geben Poffertjes ihre bauchige Form. In Pfannen mit größeren Mulden, etwa für Æbleskiver oder Takoyaki, werden sie runder und brauchen länger.' },
      bottle: { name: 'Quetschflasche', search: 'Quetschflasche Küche', text: 'So füllst du eine Pfanne mit Mulden am saubersten. Nimm eine mit breiter Tülle und weitem Hals, sonst verstopft dicker Teig sie und sie lässt sich schlecht reinigen.' },
    },
  },
  es: {
    nav: 'Utensilios', title: 'Utensilios para tortitas y crepes', seo: 'Utensilios para tortitas y crepes: sartenes que valen la pena',
    description: 'Qué necesitas para hacer tortitas y crepes en casa, en qué fijarte al elegir una sartén y qué puedes ahorrarte.',
    lead: 'Con una buena sartén y una espátula puedes hacer casi todas nuestras recetas. Aquí tienes en qué fijarte y para qué sirve cada cosa.',
    notice: 'Como Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables. Si compras a través de los enlaces de esta página, podemos recibir una comisión, sin coste adicional para ti.',
    usedIn: 'Útil para', buy: 'Buscar en Amazon', newTab: 'se abre en otra pestaña', useful: 'Utensilios prácticos',
    skipTitle: 'Lo que no necesitas', skip: 'Olvídate de las máquinas eléctricas para tortitas, los dispensadores de masa y los moldes con formas, salvo que te hagan ilusión. Un cucharón y una sartén hacen lo mismo.',
    items: {
      pan: { name: 'Sartén antiadherente', search: 'sartén para crepes antiadherente 28 cm', text: 'Es lo único en lo que merece la pena gastar más. Busca una base plana y gruesa y bordes bajos, para que la espátula entre bien. 28 cm va bien para crepes y galettes. Comprueba que sirva para tu cocina, sobre todo si es de inducción.' },
      skillet: { name: 'Sartén de hierro fundido', search: 'sartén hierro fundido 25 cm', text: 'Pasa del fuego al horno y conserva el calor, que es lo que hace subir al Dutch baby. Que mida unos 25 cm. Pesa bastante, y el mango se calienta tanto como la sartén.' },
      spatula: { name: 'Espátula ancha y fina', search: 'espátula ancha fina silicona cocina', text: 'Con un borde fino entra bajo las tortitas blandas sin romperlas. Elige silicona o nailon para una sartén antiadherente, porque el metal raya el revestimiento.' },
      scales: { name: 'Báscula de cocina digital', search: 'báscula de cocina digital 1 g', text: 'Si marca de gramo en gramo y se puede poner a cero, podrás pesarlo todo en un solo bol. Ayuda sobre todo con cantidades pequeñas, como en las tortitas suflé.' },
      whisk: { name: 'Varillas de mano', search: 'varillas de mano acero inoxidable cocina', text: 'Sirven para cualquier masa. Para montar claras, una batidora de varillas eléctrica es mucho más rápida y cansa menos.' },
      blender: { name: 'Batidora de vaso', search: 'batidora de vaso', text: 'Convierte la avena en harina y deja la masa lisa en segundos. Para cantidades pequeñas también vale una batidora de mano con un vaso alto.' },
      poffertjes: { name: 'Sartén para poffertjes', search: 'sartén poffertjes', text: 'Sus huecos pequeños dan a los poffertjes su forma abombada. Las de huecos más grandes, para æbleskiver o takoyaki, los hacen más redondos y tardan más.' },
      bottle: { name: 'Biberón de cocina', search: 'biberón de cocina salsas', text: 'Es la forma más limpia de llenar una sartén con huecos. Elígelo con boquilla y cuello anchos, o la masa espesa lo atascará y costará lavarlo.' },
    },
  },
};
