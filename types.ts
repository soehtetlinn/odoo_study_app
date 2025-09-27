
export interface Flashcard {
  term: string;
  definition: string;
  topic?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

export interface StudyModule {
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
}

export interface StudyData {
  [moduleName: string]: StudyModule;
}

export type View = 'main-menu' | 'module-selection' | 'flashcards' | 'quiz';

export type Mode = 'flashcards' | 'quiz' | '';

export interface Message {
  text: string;
  type: 'success' | 'error' | '';
}
