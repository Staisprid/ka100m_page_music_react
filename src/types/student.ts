export interface Student {
  id: number;
  name: string;
  age?: number; // опционально
  level: string;
  photoUrl: string; // опционально
  averageGrade: number;
  grades: { subject: string; grade: number; progress: number; imgProgress?: string; imgShadow?: string; }[];
  completedLessons: {
    subject: string;
    lessonName: string;
    date: string;
    grade: number | null;
  }[];
}

export interface StudentShortInfo {
  id: number;
  name: string;
  photoUrl: string; // опционально
  level: string;
  averageGrade: number;
}

export interface SearchState {
  query: string;
  searchBy: 'name' | 'surname' | 'both';
}

export interface Grade {
  subject: string;
  grade: number;
  progress: number;
  photoGra?: string;
  imgProgress?: string;  
  imgShadow?: string;    
}

