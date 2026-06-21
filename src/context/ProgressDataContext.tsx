import React, { useState } from 'react';
import { lessons, topics } from '../data/lessonsData';
import type { AppState, Action, LessonStatus } from '../types/Lesson';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Выносим нечистую операцию за пределы компонента
const INITIAL_PROGRESS_KEY = `student-${Date.now()}`;

const ProgressDataContext = React.createContext<{
  state: AppState;
  dispatch: (action: Action) => void;
} | undefined>(undefined);

export const ProgressProvider = ({ children }: { children: React.ReactNode }) => {
  const [progressStateKey] = useLocalStorage('student-progress-key', INITIAL_PROGRESS_KEY);

  // Инициализируем состояние, используя функцию для ленивой инициализации
  const [state, setState] = useState<AppState>(() => {
    const savedProgressStr = localStorage.getItem(progressStateKey);
    
    // Если данные есть в localStorage, парсим и возвращаем их
    if (savedProgressStr) {
      return JSON.parse(savedProgressStr);
    }

    // Если данных нет, создаем начальное состояние и сохраняем его
    const initialLessonsMap = lessons.reduce((acc, lesson) => {
      acc[lesson.id] = lesson.number === 1 ? 'unlocked' : 'locked';
      return acc;
    }, {} as Record<string, LessonStatus>);

    const initialProgressState: AppState = {
      progress: {
        currentTopicId: topics[0].id,
        lessons: initialLessonsMap,
        userAnswers: {},
        showAnswers: {},
        attempts: {} 
      },
      currentLessonId: undefined,
    };

    localStorage.setItem(progressStateKey, JSON.stringify(initialProgressState));
    return initialProgressState;
  });

  const dispatch = (action: Action) => {
    switch (action.type) {
      case 'SET_CURRENT_TOPIC':
        setState(prev => ({
          ...prev,
          progress: {
            ...prev.progress,
            currentTopicId: action.payload,
          },
        }));
        break;
      case 'SET_CURRENT_LESSON':
        setState(prev => ({
          ...prev,
          currentLessonId: action.payload,
        }));
        break;
      case 'UNLOCK_LESSON':
        setState(prev => ({
          ...prev,
          progress: {
            ...prev.progress,
            lessons: {
              ...prev.progress.lessons,
              [action.payload]: 'unlocked' as LessonStatus,
            },
          },
        }));
        break;
      case 'MARK_LESSON_COMPLETED':
        setState(prev => ({
          ...prev,
          progress: {
            ...prev.progress,
            lessons: {
              ...prev.progress.lessons,
              [action.payload]: 'completed' as LessonStatus,
            },
          },
        }));
        break;
      case 'ANSWER_QUESTION': {
        const { lessonId, questionIndex, answerIndex } = action.payload;
        setState(prev => ({
          ...prev,
          progress: {
            ...prev.progress,
            userAnswers: {
              ...prev.progress.userAnswers,
              [`${lessonId}-${questionIndex}`]: answerIndex,
            },
          },
        }));
        break;
      }
      case 'SHOW_ANSWERS': {
        const { lessonId, questionIndex } = action.payload;
        
        const currentShowAnswersForLesson = state.progress.showAnswers[lessonId] ||
          lessons.find(l => l.id === lessonId)?.questions.map(() => false) || [];

        const newShowAnswersForLesson = currentShowAnswersForLesson.map((show, idx) =>
          idx === questionIndex ? true : show
        );

        setState(prev => ({
          ...prev,
          progress: {
            ...prev.progress,
            showAnswers: {
              ...prev.progress.showAnswers,
              [lessonId]: newShowAnswersForLesson,
            },
          },
        }));
        break;
      }
      default:
        break;
    }
  };

  return (
    <ProgressDataContext.Provider value={{ state, dispatch }}>
      {children}
    </ProgressDataContext.Provider>
  );
};

export default ProgressDataContext;