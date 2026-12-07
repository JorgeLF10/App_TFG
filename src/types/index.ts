export type Verdict = 'verdadero' | 'falso' | 'a medias';
export type Evidence = 'alta' | 'media' | 'baja';
export type StudyResult = 'apoya' | 'contradice' | 'neutral';

export interface Study {
  id: string;
  title: string;
  authors: string;
  year: number;
  journal: string | null;
  url: string | null;
  result: StudyResult;
  note: string | null;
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

export interface ExerciseStudy {
  id: string;
  title: string;
  authors: string;
  year: number;
  journal: string | null;
  url: string | null;
  applicationNote: string | null;
}

export interface Exercise {
  id: string;
  name: string;
  description: string | null;
  muscleGroup: string | null;
  studies: ExerciseStudy[];
}