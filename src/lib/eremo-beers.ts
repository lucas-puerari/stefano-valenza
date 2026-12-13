/* Birra dell'Eremo (Capodacqua di Assisi, Umbria): the bottled beers shown inside the hero's glass-door fridge.
   Names, styles and ABVs are the brewery's; the label artwork is invented in the site palette (no real trademarks),
   and the descriptions are short general notes on each style. */

export interface EremoBeer {
  id: string;
  name: string;
  style: string;
  abv: string;
  description: string;
  /** Bottle glass colour. */
  bottle: string;
  /** Label background. */
  label: string;
  /** Label text/artwork colour. */
  ink: string;
  /** Accent bands on the label. */
  band: string;
  /** Crown cap colour. */
  cap: string;
}

export const eremoBeers: EremoBeer[] = [
  {
    id: 'nobile',
    name: 'Nobile',
    style: 'Golden Ale',
    abv: '5,0%',
    description:
      'Golden ale dorata e limpida, dal corpo snello e dal finale morbido: la birra di tutti i giorni, facile e beverina.',
    bottle: '#7a5a2a',
    label: '#f7f0e8',
    ink: '#1f5f5b',
    band: '#d9a441',
    cap: '#d9a441',
  },
  {
    id: 'fiji',
    name: 'Fiji',
    style: 'American Pale Ale',
    abv: '5,5%',
    description:
      'American pale ale profumata e agrumata, con amaro moderato e una base maltata che invita al secondo sorso.',
    bottle: '#6a4a24',
    label: '#f3cdbd',
    ink: '#6a1b30',
    band: '#1f5f5b',
    cap: '#cfc8be',
  },
  {
    id: 'fiera',
    name: 'Fiera',
    style: 'American IPA',
    abv: '6,5%',
    description: 'IPA americana dai sentori di agrumi e frutta tropicale, amaro deciso e finale asciutto.',
    bottle: '#5a3418',
    label: '#f1b46c',
    ink: '#6a1b30',
    band: '#6a1b30',
    cap: '#cfc8be',
  },
  {
    id: 'aria',
    name: 'Aria',
    style: 'Session IPA',
    abv: '4,6%',
    description:
      'Session IPA leggera e profumata: luppolo in primo piano, ma con una beva disinvolta e poca alcolicità.',
    bottle: '#7a4a22',
    label: '#eef4f2',
    ink: '#1f5f5b',
    band: '#8fb3c4',
    cap: '#cfc8be',
  },
  {
    id: 'zoe',
    name: 'Zoe',
    style: 'Pilsner',
    abv: '5,2%',
    description: 'Pilsner limpida e dorata, amaro erbaceo e finale secco: tanta bevibilità in ogni sorso.',
    bottle: '#3f5a30',
    label: '#f7f0e8',
    ink: '#1f5f5b',
    band: '#d9a441',
    cap: '#cfc8be',
  },
  {
    id: 'glaciale',
    name: 'Glaciale',
    style: 'Imperial IPA',
    abv: '7,5%',
    description: 'Imperial IPA intensa e luppolata, dal corpo pieno e dall’amaro lungo, da gustare con calma.',
    bottle: '#2f2a30',
    label: '#dfe6ea',
    ink: '#1f3a6b',
    band: '#1f3a6b',
    cap: '#cfc8be',
  },
  {
    id: 'fuoco',
    name: 'Fuoco',
    style: 'Tripel',
    abv: '8,5%',
    description: 'Tripel di ispirazione belga: dorata, speziata e calda, con un finale alcolico e asciutto.',
    bottle: '#5a3418',
    label: '#6a1b30',
    ink: '#f1b46c',
    band: '#f1b46c',
    cap: '#d9a441',
  },
  {
    id: 'eternal-summer',
    name: 'Eternal Summer',
    style: 'New England IPA',
    abv: '6,3%',
    description: 'New England IPA torbida e succosa, dominata da profumi tropicali e da un amaro morbido.',
    bottle: '#6a4a24',
    label: '#f3cdbd',
    ink: '#1f5f5b',
    band: '#f1b46c',
    cap: '#cfc8be',
  },
];

let bottleCount = 0;
/** Unique SVG id prefix for each drawn bottle, stable across builds. */
export const nextBottleId = (): string => `eremo-bottle-${++bottleCount}`;
