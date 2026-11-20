export type Verdict = 'verdadero' | 'falso' | 'a medias';
export type Evidence = 'alta' | 'media' | 'baja';

export interface Study {
  id: string;
  title: string;
  authors: string;
  year: number;
  journal: string;
  url?: string;
}

export interface Myth {
  id: string;
  question: string;
  verdict: Verdict;
  evidence: Evidence;
  reviewedAt: string;
  summary: string;
  category: string;
  studies: Study[];
}