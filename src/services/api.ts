import { Myth } from '@/types';

const MOCK: Myth[] = [
  {
    id: '1',
    question: '¿Hay que comer proteína justo después de entrenar?',
    verdict: 'a medias',
    evidence: 'media',
    reviewedAt: 'Nov 2026',
    summary:
      'La "ventana anabólica" es mucho más amplia de lo que se creía; importa más la proteína total del día.',
    category: 'Nutrición',
    studies: [
      { id: 's1', title: 'Nutrient timing revisited', authors: 'Aragon & Schoenfeld', year: 2013, journal: 'JISSN' },
    ],
  },
  {
    id: '2',
    question: '¿Hacer abdominales elimina la grasa de la barriga?',
    verdict: 'falso',
    evidence: 'media',
    reviewedAt: 'Nov 2026',
    summary:
      'No se puede perder grasa de forma localizada; el ejercicio de una zona no quema la grasa de esa zona.',
    category: 'Entrenamiento',
    studies: [
      { id: 's2', title: 'Effect of six weeks of abdominal training on abdominal fat', authors: 'Vispute et al.', year: 2011, journal: 'JSCR' },
    ],
  },
  {
    id: '3',
    question: '¿La creatina es segura en personas sanas?',
    verdict: 'verdadero',
    evidence: 'alta',
    reviewedAt: 'Nov 2026',
    summary:
      'Es uno de los suplementos más estudiados y no muestra efectos adversos relevantes en personas sanas con dosis habituales.',
    category: 'Suplementos',
    studies: [
      { id: 's3', title: 'ISSN position stand: safety and efficacy of creatine', authors: 'Kreider et al.', year: 2017, journal: 'JISSN' },
    ],
  },
];

export async function getMyths(): Promise<Myth[]> {
  return MOCK;
}

export async function getMythById(id: string): Promise<Myth | undefined> {
  return MOCK.find((m) => m.id === id);
}