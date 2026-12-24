/* Beers shown inside the hero's glass-door fridge.
   Names, styles and ABVs are the brewery's; the descriptions are short general notes on each style. */

export interface Beer {
  id: string;
  can: string;
  name: string;
  style: string;
  abv: string;
  description: string;
}

export const beers: Beer[] = [
  {
    id: 'nobile',
    can: '/images/cans/nobile.webp',
    name: 'Nobile',
    style: 'Golden Ale',
    abv: '5,0%',
    description:
      'Golden ale dorata e limpida, dal corpo snello e dal finale morbido: la birra di tutti i giorni, facile e beverina.',
  },
  {
    id: 'fiji',
    can: '/images/cans/fiji.webp',
    name: 'Fiji',
    style: 'American Pale Ale',
    abv: '5,5%',
    description:
      'American pale ale profumata e agrumata, con amaro moderato e una base maltata che invita al secondo sorso.',
  },
  {
    id: 'fiera',
    can: '/images/cans/fiera.webp',
    name: 'Fiera',
    style: 'American IPA',
    abv: '6,5%',
    description: 'IPA americana dai sentori di agrumi e frutta tropicale, amaro deciso e finale asciutto.',
  },
  {
    id: 'aria',
    can: '/images/cans/aria.webp',
    name: 'Aria',
    style: 'Session IPA',
    abv: '4,6%',
    description:
      'Session IPA leggera e profumata: luppolo in primo piano, ma con una beva disinvolta e poca alcolicità.',
  },
  {
    id: 'zoe',
    can: '/images/cans/zoe.webp',
    name: 'Zoe',
    style: 'Pilsner',
    abv: '5,2%',
    description: 'Pilsner limpida e dorata, amaro erbaceo e finale secco: tanta bevibilità in ogni sorso.',
  },
  {
    id: 'glaciale',
    can: '/images/cans/glaciale.webp',
    name: 'Glaciale',
    style: 'Imperial IPA',
    abv: '7,5%',
    description: 'Imperial IPA intensa e luppolata, dal corpo pieno e dall’amaro lungo, da gustare con calma.',
  },
  {
    id: 'fuoco',
    can: '/images/cans/fuoco.webp',
    name: 'Fuoco',
    style: 'Tripel',
    abv: '8,5%',
    description: 'Tripel di ispirazione belga: dorata, speziata e calda, con un finale alcolico e asciutto.',
  },
  {
    id: 'eternal-summer',
    can: '/images/cans/eternal-summer.webp',
    name: 'Eternal Summer',
    style: 'New England IPA',
    abv: '6,3%',
    description: 'New England IPA torbida e succosa, dominata da profumi tropicali e da un amaro morbido.',
  },
];
