export type Page = 'dashboard' | 'quiz' | 'analyzer' | 'pathfinder';

export interface QuizQuestion {
  id: number;
  text: string;
  category: 'R' | 'I' | 'A' | 'S' | 'E' | 'C';
}

export interface QuizResult {
  R: number;
  I: number;
  A: number;
  S: number;
  E: number;
  C: number;
}
