import type { Lang } from './i18n';
/** Shown on the batter basics page and in its structured data. Lead each answer with the answer. */
export const FAQ: Record<Lang, { title: string; seo: string; items: [string, string][] }> = {
  en: { title: 'Common questions', seo: 'Pancake batter ratio, tips and fixes', items: [
    ['What is the ratio of flour, eggs and milk for pancakes?', 'For four people, thin pancakes need 120 g of flour, 2 eggs and 300 ml of milk. Fluffy pancakes need 240 g of flour, 2 eggs, 300 ml of milk and 1 tablespoon of baking powder. An oven-puffed pancake needs 100 g of flour, 4 eggs and 200 ml of milk.'],
    ['What is the difference between pancakes and crêpes?', 'American-style pancakes are thick because the batter has more flour and a raising agent such as baking powder. Crêpes and British pancakes use a thin batter with no raising agent, so they cook flat and can be rolled or folded.'],
    ['How long should pancake batter rest?', 'Rest a thin batter for 30 minutes. A batter with baking powder needs only 5 to 10 minutes, because it starts to lose its lift after that.'],
    ['Can I make pancake batter the day before?', 'Yes for thin batter: keep it covered in the fridge for up to 24 hours and whisk before using. For fluffy pancakes, keep the dry and wet ingredients apart and combine them just before cooking.'],
    ['When should I flip a pancake?', 'Flip a thick pancake when the bubbles on top burst and stay open and the edges look dry. Flip a thin one when the edges lift and the underside is freckled brown.'],
    ['Can I make pancakes without eggs or milk?', 'Yes. Unsweetened soy milk with a little cider vinegar replaces both in our fluffy vegan pancakes. In other thick pancakes, 1 tablespoon of ground flaxseed in 3 tablespoons of water replaces one egg.'],
    ['Can I freeze pancakes?', 'Yes, for up to 2 months. Cool them completely and freeze them with baking paper between each one. Reheat thick pancakes in a toaster and thin ones in a dry frying pan until hot all the way through.'],
  ] },
  fr: { title: 'Questions fréquentes', seo: 'Pâte à crêpes et à pancakes : proportions et astuces', items: [
    ['Quelles proportions de farine, d’œufs et de lait pour des crêpes ou des pancakes ?', 'Pour quatre personnes, les crêpes demandent 120 g de farine, 2 œufs et 300 ml de lait. Les pancakes moelleux demandent 240 g de farine, 2 œufs, 300 ml de lait et 1 cuillère à soupe de levure chimique. Un pancake gonflé au four demande 100 g de farine, 4 œufs et 200 ml de lait.'],
    ['Quelle est la différence entre une crêpe et un pancake ?', 'Le pancake américain est épais, car sa pâte contient plus de farine et de la levure chimique. La crêpe se fait avec une pâte fluide sans levure : elle reste plate et peut se rouler ou se plier.'],
    ['Combien de temps laisser reposer la pâte ?', 'Laissez reposer une pâte à crêpes 30 minutes. Une pâte avec de la levure chimique n’a besoin que de 5 à 10 minutes, car elle perd ensuite son gonflant.'],
    ['Peut-on préparer la pâte la veille ?', 'Oui pour la pâte à crêpes : gardez-la couverte au réfrigérateur jusqu’à 24 heures et fouettez-la avant usage. Pour les pancakes, gardez les ingrédients secs et liquides séparés et mélangez-les juste avant la cuisson.'],
    ['Quand faut-il retourner un pancake ?', 'Retournez un pancake épais quand les bulles éclatent et restent ouvertes et que les bords sont secs. Retournez une crêpe quand les bords se décollent et que le dessous est tacheté de brun.'],
    ['Peut-on faire des pancakes sans œufs ni lait ?', 'Oui. Une boisson au soja non sucrée avec un peu de vinaigre de cidre remplace les deux dans nos pancakes moelleux véganes. Dans d’autres pancakes épais, 1 cuillère à soupe de lin moulu dans 3 cuillères à soupe d’eau remplace un œuf.'],
    ['Peut-on congeler les pancakes et les crêpes ?', 'Oui, jusqu’à 2 mois. Laissez-les refroidir complètement et séparez-les avec du papier cuisson. Réchauffez les pancakes au grille-pain et les crêpes dans une poêle sèche, jusqu’à ce qu’ils soient bien chauds à cœur.'],
  ] },
  de: { title: 'Häufige Fragen', seo: 'Pfannkuchenteig: Verhältnis, Tipps und Hilfe', items: [
    ['Welches Verhältnis von Mehl, Eiern und Milch braucht Pfannkuchenteig?', 'Für vier Personen brauchen dünne Pfannkuchen 120 g Mehl, 2 Eier und 300 ml Milch. Fluffige Pancakes brauchen 240 g Mehl, 2 Eier, 300 ml Milch und 1 Esslöffel Backpulver. Ein Ofenpfannkuchen braucht 100 g Mehl, 4 Eier und 200 ml Milch.'],
    ['Was ist der Unterschied zwischen Pancakes und Crêpes?', 'Amerikanische Pancakes sind dick, weil der Teig mehr Mehl und Backpulver enthält. Crêpes bestehen aus dünnem Teig ohne Triebmittel, bleiben flach und lassen sich rollen oder falten.'],
    ['Wie lange muss Pfannkuchenteig ruhen?', 'Dünner Teig sollte 30 Minuten ruhen. Teig mit Backpulver braucht nur 5 bis 10 Minuten, denn danach verliert er Triebkraft.'],
    ['Kann ich Pfannkuchenteig am Vortag machen?', 'Ja, bei dünnem Teig: Er hält zugedeckt im Kühlschrank bis zu 24 Stunden, vor dem Backen kurz aufrühren. Für fluffige Pancakes trockene und flüssige Zutaten getrennt lassen und erst direkt vor dem Backen mischen.'],
    ['Wann muss ich einen Pfannkuchen wenden?', 'Dicke Pancakes wenden, wenn die Blasen oben platzen und offen bleiben und der Rand trocken aussieht. Dünne Pfannkuchen wenden, wenn sich der Rand löst und die Unterseite braun gesprenkelt ist.'],
    ['Kann ich Pfannkuchen ohne Ei und Milch machen?', 'Ja. In unseren fluffigen veganen Pancakes ersetzt ungesüßter Sojadrink mit etwas Apfelessig beides. In anderen dicken Pancakes ersetzt 1 Esslöffel gemahlene Leinsamen in 3 Esslöffeln Wasser ein Ei.'],
    ['Kann ich Pfannkuchen einfrieren?', 'Ja, bis zu 2 Monate. Vollständig abkühlen lassen und mit Backpapier dazwischen einfrieren. Dicke Pancakes im Toaster, dünne in einer trockenen Pfanne aufwärmen, bis sie ganz durchgewärmt sind.'],
  ] },
  es: { title: 'Preguntas frecuentes', seo: 'Masa de tortitas y crepes: proporciones y trucos', items: [
    ['¿Qué proporción de harina, huevos y leche llevan las tortitas?', 'Para cuatro personas, las crepes llevan 120 g de harina, 2 huevos y 300 ml de leche. Las tortitas esponjosas llevan 240 g de harina, 2 huevos, 300 ml de leche y 1 cucharada de levadura química. Una tortita inflada al horno lleva 100 g de harina, 4 huevos y 200 ml de leche.'],
    ['¿Qué diferencia hay entre tortitas y crepes?', 'Las tortitas americanas son gruesas porque la masa lleva más harina y levadura química. Las crepes se hacen con una masa fina sin levadura, así que quedan planas y se pueden enrollar o doblar.'],
    ['¿Cuánto tiempo debe reposar la masa?', 'Deja reposar la masa de crepes 30 minutos. La que lleva levadura química solo necesita de 5 a 10 minutos, porque después empieza a perder fuerza.'],
    ['¿Puedo hacer la masa el día anterior?', 'Sí, la de crepes: guárdala tapada en la nevera hasta 24 horas y bátela antes de usarla. Para las tortitas esponjosas, guarda por separado los ingredientes secos y los líquidos y mézclalos justo antes de cocinar.'],
    ['¿Cuándo hay que dar la vuelta a una tortita?', 'Dale la vuelta a una tortita gruesa cuando las burbujas revienten y se queden abiertas y los bordes se vean secos. A una crepe, cuando se levanten los bordes y la base tenga motas doradas.'],
    ['¿Se pueden hacer tortitas sin huevo ni leche?', 'Sí. En nuestras tortitas veganas esponjosas, la bebida de soja sin azúcar con un poco de vinagre de manzana sustituye a los dos. En otras tortitas gruesas, 1 cucharada de lino molido en 3 cucharadas de agua sustituye a un huevo.'],
    ['¿Se pueden congelar las tortitas?', 'Sí, hasta 2 meses. Deja que se enfríen del todo y congélalas con papel de horno entre una y otra. Recalienta las gruesas en la tostadora y las finas en una sartén seca, hasta que estén bien calientes por dentro.'],
  ] },
};
