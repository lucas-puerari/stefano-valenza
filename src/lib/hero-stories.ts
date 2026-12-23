export interface HeroStory {
  eyebrow: string;
  title: string;
  paragraphs: string[];
}

export const heroStories = {
  fridge: {
    eyebrow: 'FRIGOVETRINA',
    title: 'Il frigo delle scoperte',
    paragraphs: [
      'Tre ripiani, nove bottiglie di Birra dell’Eremo e una luce fredda che fa brillare il vetro.',
      'Clicca su una bottiglia per aprire la sua scheda con nome, stile, gradazione e carattere.',
    ],
  },
  'fridge-frame': {
    eyebrow: 'FRIGOVETRINA',
    title: 'Lo sportello',
    paragraphs: [
      'Telaio nero e guarnizione magnetica: tiene fuori il caldo e lascia intravedere le bottiglie come una vetrina di paese.',
    ],
  },
  'fridge-handle': {
    eyebrow: 'FRIGOVETRINA',
    title: 'La maniglia',
    paragraphs: [
      'Maniglia in acciaio spazzolato, sempre pronta: è il gesto più semplice della serata, quello che apre la scelta.',
    ],
  },
  'fridge-base': {
    eyebrow: 'FRIGOVETRINA',
    title: 'Sotto il vetro',
    paragraphs: [
      'Le griglie del compressore lavorano in silenzio per tenere il fresco costante: la birra non ama i sbalzi di temperatura.',
    ],
  },
  niche: {
    eyebrow: 'LA NICCHIA',
    title: 'Un posticino riservato',
    paragraphs: [
      'Un arco scavato nel muro di mattoni, illuminato da una luce calda: qui riposa la bottiglia da condividere.',
    ],
  },
  'poster-workshop': {
    eyebrow: 'LOCANDINE',
    title: 'Workshop birra 2026',
    paragraphs: [
      'Una locandina appesa al muro a ricordare i laboratori e i corsi sul mondo della birra: si impara con il naso, gli occhi e il bicchiere.',
      'Guarda la sezione Eventi per i prossimi appuntamenti.',
    ],
  },
  'poster-artis': {
    eyebrow: 'LOCANDINE',
    title: 'Degustazione autunnale Artis',
    paragraphs: [
      'Birre d’autunno, sapori più rotondi e una serata dedicata a chi ama fermarsi a raccontare ciò che beve.',
      'Le locandine dei nostri incontri sono tutte nella sezione Eventi.',
    ],
  },
  records: {
    eyebrow: 'IN CASA',
    title: 'I vinili',
    paragraphs: [
      'Copertine in fila e un disco lasciato di fuori: musica e birra condividono lo stesso rito, metterle sul tavolo e ascoltare.',
    ],
  },
  'snake-plant': {
    eyebrow: 'IN CASA',
    title: 'La sansevieria',
    paragraphs: [
      'Sempre verde, quasi indistruttibile, in un vaso di terracotta sul ripiano: l’unica cosa in casa che non chiede attenzioni.',
    ],
  },
} satisfies Record<string, HeroStory>;

export type HeroStoryKey = keyof typeof heroStories;
