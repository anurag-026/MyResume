export interface Question {
  number: number;
  text: string;
  starred: boolean;
  trap: boolean;
  subsection: string | null;
  sectionId: number;
  sectionTitle: string;
  answer: string;
  hasAnswer: boolean;
}

export interface Section {
  id: number;
  title: string;
  questions: Question[];
  extraContent?: string;
}

export interface InterviewData {
  meta: {
    title: string;
    subtitle: string;
    totalQuestions: number;
    totalWithAnswers: number;
    generatedAt: string;
  };
  intro: string;
  sections: Section[];
  allQuestions: Question[];
}

export type FilterType = 'all' | 'starred' | 'trap' | 'no-answer';
