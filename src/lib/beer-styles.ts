/* Beer styles shown as cans on the home hero shelf, with the copy for their detail modal.
   Can colours use the site palette; descriptions are general style notes (no real breweries).
   Order matters: the first 5 cans show on phones, all from `sm`. */

export type CanPattern = 'sunset' | 'bands' | 'waves' | 'diamonds' | 'chevron' | 'hop' | 'pinstripes' | 'polka';

export interface BeerStyle {
  id: string;
  label: string;
  name: string;
  /** Painted can colour (the base, visible above and below the label). */
  body: string;
  /** Label background. */
  panel: string;
  /** Label artwork and text colour. */
  ink: string;
  pattern: CanPattern;
  tall: boolean;
  description: string;
  abv: string;
  bitterness: string;
  colour: string;
  pairing: string;
}

const BORDEAUX = '#6a1b30';
const PETROL = '#1f5f5b';
const BLUSH = '#f3cdbd';
const CREAM = '#f7f0e8';
const INK = '#1f1013';
const AMBER = '#f1b46c';
const COPPER = '#c8693a';

export const beerStyles: BeerStyle[] = [
  {
    id: 'ipa',
    label: 'IPA',
    name: 'India Pale Ale',
    body: PETROL,
    panel: BLUSH,
    ink: PETROL,
    pattern: 'sunset',
    tall: true,
    description:
      'Nata in Inghilterra e reinventata negli Stati Uniti, è la birra del luppolo per eccellenza: profumi di agrumi, frutta tropicale e resina, con un finale amaro e asciutto.',
    abv: '5,5–7,5%',
    bitterness: 'Alto',
    colour: 'Dorato, ambrato chiaro',
    pairing: 'Cucina speziata, burger, formaggi stagionati',
  },
  {
    id: 'lager',
    label: 'LAGER',
    name: 'Lager',
    body: BORDEAUX,
    panel: CREAM,
    ink: BORDEAUX,
    pattern: 'bands',
    tall: false,
    description:
      'Bassa fermentazione e lunga maturazione al freddo ("lagern" in tedesco vuol dire conservare): il risultato è una birra pulita, limpida e facilissima da bere.',
    abv: '4–5,5%',
    bitterness: 'Basso',
    colour: 'Giallo paglierino',
    pairing: 'Pizza, fritti, piatti leggeri',
  },
  {
    id: 'stout',
    label: 'STOUT',
    name: 'Stout',
    body: INK,
    panel: AMBER,
    ink: INK,
    pattern: 'waves',
    tall: true,
    description:
      'Scura e cremosa, deve il suo carattere a malti e orzo tostati: caffè, cacao e liquirizia, con una schiuma color nocciola che non se ne va.',
    abv: '4–8%',
    bitterness: 'Medio',
    colour: 'Nero, riflessi rubino',
    pairing: 'Ostriche, dolci al cioccolato, carni brasate',
  },
  {
    id: 'sour',
    label: 'SOUR',
    name: 'Sour',
    body: BLUSH,
    panel: PETROL,
    ink: BLUSH,
    pattern: 'diamonds',
    tall: false,
    description:
      'Una famiglia più che uno stile: birre acidule grazie a batteri lattici o fermentazioni spontanee, spesso con frutta. Fresche, vivaci, sorprendenti.',
    abv: '3–7%',
    bitterness: 'Molto basso',
    colour: 'Variabile, dipende dalla frutta',
    pairing: 'Formaggi freschi, aperitivo, dessert alla frutta',
  },
  {
    id: 'apa',
    label: 'APA',
    name: 'American Pale Ale',
    body: AMBER,
    panel: BORDEAUX,
    ink: AMBER,
    pattern: 'chevron',
    tall: true,
    description:
      'La sorella più equilibrata della IPA, nata con la rivoluzione craft americana degli anni ’80: luppoli americani agrumati su una base maltata morbida.',
    abv: '4,5–6,2%',
    bitterness: 'Medio',
    colour: 'Dorato, ambrato',
    pairing: 'Pollo alla griglia, cucina messicana, insalate',
  },
  {
    id: 'weiss',
    label: 'WEISS',
    name: 'Weissbier',
    body: CREAM,
    panel: COPPER,
    ink: INK,
    pattern: 'hop',
    tall: false,
    description:
      'Birra bavarese di frumento, torbida e vellutata. Il lievito regala note di banana e chiodo di garofano; si serve nel classico bicchiere alto.',
    abv: '4,3–5,6%',
    bitterness: 'Basso',
    colour: 'Giallo torbido',
    pairing: 'Würstel bianchi e brezel, insalate, frutti di mare',
  },
  {
    id: 'pils',
    label: 'PILS',
    name: 'Pilsner',
    body: PETROL,
    panel: CREAM,
    ink: PETROL,
    pattern: 'pinstripes',
    tall: false,
    description:
      'Nata a Plzeň, in Boemia, nel 1842: la lager chiara che ha conquistato il mondo. Amaro deciso ed erbaceo, profumo di luppolo nobile, finale secco.',
    abv: '4,2–5,4%',
    bitterness: 'Medio-alto',
    colour: 'Dorato brillante',
    pairing: 'Salumi, pesce fritto, cucina tradizionale',
  },
  {
    id: 'gose',
    label: 'GOSE',
    name: 'Gose',
    body: CREAM,
    panel: PETROL,
    ink: CREAM,
    pattern: 'polka',
    tall: true,
    description:
      'Antico stile tedesco di Goslar e Lipsia: birra di frumento leggermente acidula, con sale e coriandolo. Sapida e dissetante, quasi un aperitivo.',
    abv: '4,2–4,8%',
    bitterness: 'Molto basso',
    colour: 'Giallo pallido, velato',
    pairing: 'Frutti di mare, ceviche, insalate estive',
  },
];

let canCount = 0;
/** Unique SVG id prefix for each drawn can (gradients and clip paths), stable across builds. */
export const nextCanId = (): string => `beer-can-${++canCount}`;
