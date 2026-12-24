export interface HeroStory {
  eyebrow: string;
  title: string;
  paragraphs: string[];
}

export const heroStories = {
  'fridge-base': {
    eyebrow: 'FRIGOVETRINA',
    title: 'Sotto il vetro',
    paragraphs: [
      'Le griglie del compressore lavorano in silenzio per tenere il fresco costante: la birra non ama i sbalzi di temperatura.',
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
  records: {
    eyebrow: 'IN CASA',
    title: 'I vinili',
    paragraphs: [
      'Copertine in fila e un disco lasciato di fuori: musica e birra condividono lo stesso rito, metterle sul tavolo e ascoltare.',
    ],
  },
} satisfies Record<string, HeroStory>;

export type HeroStoryKey = keyof typeof heroStories;
