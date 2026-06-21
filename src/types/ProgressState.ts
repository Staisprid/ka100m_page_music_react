import type { LessonStatus } from '../types/Lesson';

// Добавляем поля для хранения ответов и состояния показа ответов
export interface ProgressState {
  currentTopicId: string;
  lessons: Record<string, LessonStatus>;
  userAnswers: Record<string, number>; // { "lessonId-questionIndex": selectedOptionIndex }
  showAnswers: Record<string, boolean[]>; // { "lessonId": [false, true, false] } 
  attempts: Record<string, number>; 
}