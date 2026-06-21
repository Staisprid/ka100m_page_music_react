
export type LessonStatus = 'locked' | 'unlocked' | 'completed';

export interface Lesson {
  id: string; // Уникальный ID, например "basics-1"
  topicId: string; // ID темы, например "basics"
  number: number; // Номер урока (1, 2, 3...)
  title: string;
  imageSrc: string; // Путь к картинке материала
  questions: {
    text: string;
    options: string[];
    correctAnswerIndex: number;
  }[];
}

export interface ProgressState {
  currentTopicId: string;
  lessons: Record<string, LessonStatus>;
  userAnswers: Record<string, number>; // { "lessonId-questionIndex": answerIndex }
  showAnswers: Record<string, boolean[]>; // { "lessonId": [false, true, false] }
  attempts: Record<string, number>; 
}

// Тип для всего глобального состояния приложения (AppState)
export type AppState = {
  progress: ProgressState;
  currentLessonId?: string; // Может быть undefined, если урок не выбран
};
export type Action =
  | { type: 'SET_CURRENT_TOPIC'; payload: string }
  | { type: 'SET_CURRENT_LESSON'; payload: string | undefined }
  | { type: 'UNLOCK_LESSON'; payload: string }
  | { type: 'MARK_LESSON_COMPLETED'; payload: string }
  | {
      type: 'ANSWER_QUESTION';
      payload: { lessonId: string; questionIndex: number; answerIndex: number };
    }
  | {
      type: 'SHOW_ANSWERS';
      payload: { lessonId: string; questionIndex: number };
    }
  | {
      type: 'RESET_LESSON'; // Действие для сброса урока
      payload: string; // ID урока
    };;

export type ProgressContextValue = {
  state: AppState;
  dispatch: React.Dispatch<Action>;
};