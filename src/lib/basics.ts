import type { Lang } from './i18n';
type Rows = [string, string][];
interface Basics { title: string; description: string; lead: string; habits: string; rules: Rows; wrong: string; fixes: Rows; out: string; swaps: Rows }

export const BASICS: Record<Lang, Basics> = {
  en: {
    title: 'Batter basics', description: 'How to make better pancakes: batter ratios, resting, pan heat, common problems and ingredient swaps.',
    lead: 'Four habits fix most pancakes. The rest of this page is for when something still goes wrong, or when you’re out of eggs.',
    habits: 'Four habits that make better pancakes',
    rules: [
      ['Stop mixing early', 'Fold wet into dry only until the flour disappears. Beating a thick batter develops gluten, which makes fluffy pancakes tough. Thin batters are more forgiving, so whisk those smooth.'],
      ['Let it rest', 'Thirty minutes lets the flour in a thin batter soak up milk and relax. Batters with baking powder need only five or ten, or they start to lose their lift.'],
      ['Go lower than you think', 'Medium-low for thick pancakes, medium-high for thin ones. A drop of water should skitter across the pan, not vanish.'],
      ['Flip once', 'Wait until the bubbles on top burst and stay open. A second flip, or a pat with the spatula, only knocks the air out.'],
    ],
    wrong: 'What went wrong?',
    fixes: [
      ['Pale and flabby', 'The pan is too cool. Give it another two minutes before the next one.'],
      ['Burnt outside, raw inside', 'The pan is too hot. Turn it down and make smaller pancakes.'],
      ['Flat, not fluffy', 'The baking powder may be old. Drop some into hot water: it should fizz hard.'],
      ['Tough or rubbery', 'The batter was overmixed. Leave the lumps in next time.'],
      ['Thin ones keep tearing', 'Either flipped too soon or the batter is too thin. Wait for the edges to lift, or whisk in a spoonful of flour.'],
      ['Sticking to the pan', 'Heat the pan first, then add fat, then batter. Wipe out burnt bits between batches.'],
    ],
    out: 'If you’ve run out',
    swaps: [
      ['Flour', 'Use a gluten-free plain blend weight for weight. Wholemeal works for up to half the flour; add a splash more milk.'],
      ['Eggs', 'For thick pancakes, replace each egg with 1 tbsp ground flaxseed stirred into 3 tbsp water and left for 10 minutes. It won’t work for soufflé pancakes or a Dutch baby.'],
      ['Milk', 'Any unsweetened plant milk works, in the same amount. Soy behaves most like dairy.'],
    ],
  },
  fr: {
    title: 'Réussir sa pâte', description: 'Comment réussir pancakes et crêpes : proportions, repos, chaleur de la poêle, problèmes courants et ingrédients de remplacement.',
    lead: 'Quatre habitudes suffisent dans la plupart des cas. Le reste de la page sert quand quelque chose coince, ou quand il n’y a plus d’œufs.',
    habits: 'Quatre habitudes pour de meilleurs pancakes',
    rules: [
      ['Mélangez peu', 'Incorporez les liquides juste jusqu’à ce que la farine disparaisse. Trop battre une pâte épaisse développe le gluten et durcit les pancakes. Les pâtes fluides sont plus tolérantes : fouettez-les bien.'],
      ['Laissez reposer', 'En trente minutes, la farine d’une pâte fluide absorbe le lait et se détend. Avec de la levure chimique, cinq à dix minutes suffisent, sinon la pâte perd son gonflant.'],
      ['Baissez le feu', 'Feu moyen-doux pour les pancakes épais, moyen-vif pour les crêpes fines. Une goutte d’eau doit danser sur la poêle, pas s’évaporer aussitôt.'],
      ['Retournez une seule fois', 'Attendez que les bulles éclatent et restent ouvertes. Retourner encore ou appuyer avec la spatule ne fait que chasser l’air.'],
    ],
    wrong: 'Qu’est-ce qui a raté ?',
    fixes: [
      ['Pâles et mous', 'La poêle n’est pas assez chaude. Attendez encore deux minutes avant le suivant.'],
      ['Brûlés dehors, crus dedans', 'La poêle est trop chaude. Baissez le feu et faites des pancakes plus petits.'],
      ['Plats au lieu de moelleux', 'La levure chimique est peut-être trop vieille. Versez-en un peu dans de l’eau chaude : elle doit mousser vivement.'],
      ['Durs ou caoutchouteux', 'La pâte a été trop travaillée. Laissez les grumeaux la prochaine fois.'],
      ['Les crêpes se déchirent', 'Elles sont retournées trop tôt ou la pâte est trop liquide. Attendez que les bords se décollent, ou ajoutez une cuillerée de farine.'],
      ['La pâte attache', 'Chauffez la poêle, ajoutez la matière grasse, puis la pâte. Essuyez les résidus brûlés entre deux fournées.'],
    ],
    out: 'S’il vous manque quelque chose',
    swaps: [
      ['Farine', 'Utilisez le même poids d’un mélange sans gluten. La farine complète peut remplacer jusqu’à la moitié ; ajoutez un peu de lait.'],
      ['Œufs', 'Pour des pancakes épais, remplacez chaque œuf par 1 c. à s. de lin moulu mélangée à 3 c. à s. d’eau, après 10 minutes de repos. Cela ne marche ni pour les pancakes soufflés ni pour le Dutch baby.'],
      ['Lait', 'Toute boisson végétale non sucrée convient, en même quantité. Le soja se comporte le plus comme le lait.'],
    ],
  },
  de: {
    title: 'Teig-Tipps', description: 'So gelingen Pfannkuchen: Mengenverhältnisse, Ruhezeit, Hitze, häufige Probleme und Ersatz für Zutaten.',
    lead: 'Vier Gewohnheiten retten die meisten Pfannkuchen. Der Rest der Seite hilft, wenn trotzdem etwas schiefgeht oder die Eier alle sind.',
    habits: 'Vier Gewohnheiten für bessere Pfannkuchen',
    rules: [
      ['Früh aufhören zu rühren', 'Die flüssigen Zutaten nur unterheben, bis kein Mehl mehr zu sehen ist. Zu viel Rühren bildet Gluten und macht dicke Pancakes zäh. Dünner Teig ist unempfindlicher, den darfst du glatt rühren.'],
      ['Ruhen lassen', 'In dreißig Minuten nimmt das Mehl im dünnen Teig die Milch auf und entspannt sich. Teig mit Backpulver braucht nur fünf bis zehn Minuten, sonst verliert er Triebkraft.'],
      ['Weniger Hitze als gedacht', 'Mittlere bis niedrige Hitze für dicke, mittlere bis hohe für dünne Pfannkuchen. Ein Wassertropfen soll über die Pfanne tanzen und nicht sofort verdampfen.'],
      ['Nur einmal wenden', 'Warte, bis die Blasen oben platzen und offen bleiben. Noch einmal wenden oder flach drücken nimmt nur die Luft heraus.'],
    ],
    wrong: 'Was ist schiefgegangen?',
    fixes: [
      ['Blass und schlaff', 'Die Pfanne ist zu kalt. Warte vor dem nächsten noch zwei Minuten.'],
      ['Außen verbrannt, innen roh', 'Die Pfanne ist zu heiß. Hitze reduzieren und kleinere Pancakes backen.'],
      ['Flach statt fluffig', 'Das Backpulver ist vielleicht zu alt. Gib etwas davon in heißes Wasser: Es sollte kräftig sprudeln.'],
      ['Zäh oder gummiartig', 'Der Teig wurde zu lange gerührt. Lass die Klümpchen beim nächsten Mal drin.'],
      ['Dünne reißen immer', 'Zu früh gewendet oder der Teig ist zu dünn. Warte, bis sich der Rand löst, oder rühre einen Löffel Mehl unter.'],
      ['Kleben an der Pfanne', 'Erst die Pfanne erhitzen, dann Fett, dann Teig hinein. Verbranntes zwischendurch auswischen.'],
    ],
    out: 'Wenn etwas fehlt',
    swaps: [
      ['Mehl', 'Eine glutenfreie Mehlmischung lässt sich im gleichen Gewicht verwenden. Vollkornmehl geht bis zur Hälfte der Menge, dann etwas mehr Milch zugeben.'],
      ['Eier', 'Für dicke Pancakes jedes Ei durch 1 EL gemahlene Leinsamen in 3 EL Wasser ersetzen und 10 Minuten quellen lassen. Für Soufflé-Pancakes und Dutch Baby klappt das nicht.'],
      ['Milch', 'Jeder ungesüßte Pflanzendrink geht in gleicher Menge. Soja verhält sich am ehesten wie Kuhmilch.'],
    ],
  },
  es: {
    title: 'Trucos de masa', description: 'Cómo hacer mejores tortitas y crepes: proporciones, reposo, temperatura, problemas habituales y sustituciones.',
    lead: 'Cuatro costumbres arreglan casi todas las tortitas. El resto de la página es para cuando algo sale mal o te has quedado sin huevos.',
    habits: 'Cuatro costumbres para hacer mejores tortitas',
    rules: [
      ['Mezcla poco', 'Integra los líquidos solo hasta que desaparezca la harina. Batir de más una masa espesa desarrolla el gluten y endurece las tortitas. Las masas finas aguantan más, así que bátelas hasta que queden lisas.'],
      ['Déjala reposar', 'En treinta minutos, la harina de una masa fina absorbe la leche y se relaja. Las masas con levadura química solo necesitan cinco o diez, o empiezan a perder fuerza.'],
      ['Baja el fuego', 'Fuego medio-bajo para las gruesas y medio-alto para las finas. Una gota de agua debe bailar en la sartén, no desaparecer.'],
      ['Dales la vuelta una sola vez', 'Espera a que las burbujas revienten y se queden abiertas. Darles otra vuelta o aplastarlas con la espátula solo les quita el aire.'],
    ],
    wrong: '¿Qué ha fallado?',
    fixes: [
      ['Pálidas y blandas', 'La sartén está poco caliente. Espera dos minutos más antes de la siguiente.'],
      ['Quemadas por fuera, crudas por dentro', 'La sartén está demasiado caliente. Baja el fuego y hazlas más pequeñas.'],
      ['Planas, nada esponjosas', 'Puede que la levadura química esté vieja. Echa un poco en agua caliente: debería burbujear con fuerza.'],
      ['Duras o gomosas', 'Has batido demasiado la masa. La próxima vez, deja los grumos.'],
      ['Las finas se rompen', 'Les das la vuelta muy pronto o la masa está muy líquida. Espera a que se levanten los bordes o añade una cucharada de harina.'],
      ['Se pegan a la sartén', 'Calienta primero la sartén, luego añade la grasa y después la masa. Limpia los restos quemados entre tandas.'],
    ],
    out: 'Si te falta algo',
    swaps: [
      ['Harina', 'Usa el mismo peso de una mezcla sin gluten. La integral sirve para sustituir hasta la mitad; añade un chorrito más de leche.'],
      ['Huevos', 'Para tortitas gruesas, cambia cada huevo por 1 cda. de lino molido mezclada con 3 cdas. de agua y 10 minutos de reposo. No sirve para las tortitas suflé ni para el Dutch baby.'],
      ['Leche', 'Vale cualquier bebida vegetal sin azúcar, en la misma cantidad. La de soja es la que más se parece a la leche.'],
    ],
  },
};
