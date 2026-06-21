// import React, { createContext, useReducer, useEffect } from 'react';
// import { lessons, topics } from '../data/lessonsData';
// import  type {ProgressState} from '../types/ProgressState';
// import { useLocalStorage } from '../hooks/useLocalStorage';
// import type { LessonStatus } from '@/types/Lesson';
// import type { AppState } from '@/types/Lesson';

// const INITIAL_PROGRESS_KEY = `student-${Date.now()}`;
// // --- ТИПЫ ДЕЙСТВИЙ (ACTION) ---
// type Action =
//   | { type: 'INITIALIZE_PROGRESS'; payload: ProgressState }
//   | { type: 'SET_CURRENT_TOPIC'; payload: string }
//   | { type: 'SET_CURRENT_LESSON'; payload: string }
//   | { type: 'UNLOCK_LESSON'; payload: string }
//   | { type: 'MARK_LESSON_COMPLETED'; payload: string }
//   | { type: 'ANSWER_QUESTION'; payload: { lessonId: string; questionIndex: number; answerIndex: number } }
//   | { type: 'SHOW_ANSWERS'; payload: { lessonId: string; questionIndex: number } };

// // --- REDUCER ---
// const reducer = (state: AppState, action: Action): AppState => {
//   let lessonId: string;
//   let questionIndex: number;
//    switch (action.type) {
//     case 'INITIALIZE_PROGRESS':
//       // Возвращаем новый объект AppState
//       return {
//         ...state,
//         progress: action.payload,
//       };

//     case 'SET_CURRENT_TOPIC':
//       return {
//         ...state,
//         progress: {
//           ...state.progress,
//           currentTopicId: action.payload,
//         },
//       };

//     case 'SET_CURRENT_LESSON':
//       // Возвращаем новый объект AppState с обновленным currentLessonId
//       return {
//         ...state,
//         currentLessonId: action.payload,
//       };

//     case 'UNLOCK_LESSON':
//       return {
//         ...state,
//         progress: {
//           ...state.progress,
//           lessons: {
//             ...state.progress.lessons,
//             [action.payload]: 'unlocked' as LessonStatus, // Явное приведение типа
//           },
//         },
//       };

//     case 'MARK_LESSON_COMPLETED':
//       return {
//         ...state,
//         progress: {
//           ...state.progress,
//           lessons: {
//             ...state.progress.lessons,
//             [action.payload]: 'completed' as LessonStatus, // Явное приведение типа
//           },
//         },
//       };

//     case 'ANSWER_QUESTION': {
//       const { lessonId: ansLessonId, questionIndex: ansQIndex, answerIndex } = action.payload;
//       return {
//         ...state,
//         progress: {
//           ...state.progress,
//           userAnswers: {
//             ...state.progress.userAnswers,
//             [`${ansLessonId}-${ansQIndex}`]: answerIndex,
//           },
//         },
//       };
//     }

//     case 'SHOW_ANSWERS': {
//       lessonId = action.payload.lessonId;
//       questionIndex = action.payload.questionIndex;

//       const currentLesson = lessons.find(l => l.id === lessonId);
//       const currentShowAnswersForLesson = state.progress.showAnswers[lessonId] ||
//         (currentLesson ? currentLesson.questions.map(() => false) : []);

//       const newShowAnswersForLesson = currentShowAnswersForLesson.map((show, idx) =>
//         idx === questionIndex ? true : show
//       );

//       return {
//         ...state,
//         progress: {
//           ...state.progress,
//           showAnswers: {
//             ...state.progress.showAnswers,
//             [lessonId]: newShowAnswersForLesson,
//           },
//         },
//       };
//     }

//     default:
//       // В default тоже возвращаем state корректно
//       return state;
//   }
// };

// // --- КОНТЕКСТ И ХУК ---
// const ProgressContext = createContext<{
//   state: {
//     progress: ProgressState;
//     currentLessonId?: string;
//   };
//   dispatch: React.Dispatch<Action>;
// } | undefined>(undefined);

// export const ProgressProvider = ({ children }: { children: React.ReactNode }) => {
//   const [progressStateKey] = useLocalStorage('student-progress-key', INITIAL_PROGRESS_KEY);
//   const [state, dispatch] = useReducer(reducer, {} as AppState); // Явно указываем тип initialState

//  useEffect(() => {
//   const savedProgressStr = localStorage.getItem(progressStateKey);
//   let initialProgressState;

//   if (savedProgressStr) {
//     // Если данные есть в localStorage, парсим их и отправляем в reducer
//     initialProgressState = JSON.parse(savedProgressStr);
//     dispatch({ type: 'INITIALIZE_PROGRESS', payload: initialProgressState });
//   } else {
//     // Если данных нет, создаем начальное состояние
//     const initialLessonsMap = lessons.reduce((acc, lesson) => {
//       acc[lesson.id] = lesson.number === 1 ? 'unlocked' : 'locked';
//       return acc;
//     }, {} as Record<string, LessonStatus>);

//     initialProgressState = {
//       currentTopicId: topics[0].id,
//       lessons: initialLessonsMap,
//       userAnswers: {},
//       showAnswers: {},
//     };

//     // Сохраняем начальное состояние в localStorage
//     localStorage.setItem(progressStateKey, JSON.stringify(initialProgressState));
//     // И отправляем его в reducer
//     dispatch({ type: 'INITIALIZE_PROGRESS', payload: initialProgressState });
//   }
//   // Зависимость эффекта от ключа в localStorage
// }, [progressStateKey]);

// // Убираем проверку на загрузку. Теперь компонент всегда будет пытаться отрендерить что-то.
// // Если state еще не инициализирован (например, при самом первом запуске), он будет пустым,
// // но наш reducer по умолчанию возвращает пустой объект, что безопасно.
// return (
//   <ProgressContext.Provider value={{ state, dispatch }}>
//     {children}
//   </ProgressContext.Provider>
// );
// }

// export default ProgressContext;

// import React, { createContext, useState } from 'react'; // useEffect удален из импорта
// import { lessons, topics } from '../data/lessonsData';
// import type { AppState, Action, LessonStatus } from '../types/Lesson';
// import { useLocalStorage } from '../hooks/useLocalStorage';

// // Выносим нечистую операцию за пределы компонента
// const INITIAL_PROGRESS_KEY = `student-${Date.now()}`;

// export const ProgressContext = createContext<{
//   state: AppState;
//   dispatch: (action: Action) => void;
// } | undefined>(undefined);

// export const ProgressProvider = ({ children }: { children: React.ReactNode }) => {
//   const [progressStateKey] = useLocalStorage('student-progress-key', INITIAL_PROGRESS_KEY);

//   // --- ИСПРАВЛЕНИЕ: Инициализация состояния через функцию ---
//   // Эта функция вызывается только один раз при первом рендере.
//   // Она получает начальное состояние из localStorage или создает новое.
//   const [state, setState] = useState<AppState>(() => {
//     const savedProgressStr = localStorage.getItem(progressStateKey);
//     if (savedProgressStr) {
//       return {
//         progress: JSON.parse(savedProgressProgressStr),
//         currentLessonId: undefined,
//       };
//     } else {
//       const initialLessonsMap = lessons.reduce((acc, lesson) => {
//         acc[lesson.id] = lesson.number === 1 ? 'unlocked' : 'locked';
//         return acc;
//       }, {} as Record<string, LessonStatus>);

//       const initialProgressState = {
//         currentTopicId: topics[0].id,
//         lessons: initialLessonsMap,
//         userAnswers: {},
//         showAnswers: {},
//       };

//       localStorage.setItem(progressStateKey, JSON.stringify(initialProgressState));
//       return {
//         progress: initialProgressState,
//         currentLessonId: undefined,
//       };
//     }
//   });

//   // Логика dispatch остается без изменений
//   const dispatch = (action: Action) => {
//     switch (action.type) {
//       // ... (весь код dispatch из предыдущих ответов) ...
//       default:
//         break;
//     }
//   };

//   return (
//     <ProgressContext.Provider value={{ state, dispatch }}>
//       {children}
//     </ProgressContext.Provider>
//   );
// };

import React, { createContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { lessons, topics } from '../data/lessonsData';
import type { LessonStatus } from '../data/lessonsData';
import type { AppState, Action, ProgressContextValue } from '../types/Lesson';

const INITIAL_PROGRESS_KEY = 'student-progress';

// Инициализация начального состояния с разблокировкой первых трёх уроков по каждой теме
const initialState: AppState = {
  progress: {
    currentTopicId: topics[0].id,
    // lessons: lessons.reduce((acc, lesson) => {
    //   if (lesson.number <= 3) {
    //     acc[lesson.id] = 'unlocked' as LessonStatus;
    //   } else {
    //     acc[lesson.id] = 'locked' as LessonStatus;
    //   }
    //   return acc;
    // }, {} as Record<string, LessonStatus>),
    lessons: lessons.reduce((acc, lesson) => {
  acc[lesson.id] = [1, 2, 3].includes(lesson.number) ? 'unlocked' : 'locked';
  return acc;
}, {} as Record<string, LessonStatus>),
    userAnswers: {},
    showAnswers: {},
    attempts: {},
  },
  currentLessonId: undefined,
};

const progressReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    // case 'SET_CURRENT_TOPIC':
    //   return {
    //     ...state,
    //     progress: {
    //       ...state.progress,
    //       currentTopicId: action.payload,
    //     },
    //   };
case 'RESET_LESSON': {
  const lessonId = action.payload;

  // Создаём новые состояния, исключая данные по текущему уроку
  const newUserAnswers = { ...state.progress.userAnswers };
  const newShowAnswers = { ...state.progress.showAnswers };
  const newAttempts = { ...state.progress.attempts };

  // Удаляем ответы пользователя для этого урока
  Object.keys(newUserAnswers).forEach(key => {
    if (key.startsWith(`${lessonId}-`)) {
      delete newUserAnswers[key];
    }
  });

  // Сбрасываем показ ответов
  delete newShowAnswers[lessonId];

  // Увеличиваем счётчик попыток или инициализируем
  newAttempts[lessonId] = (newAttempts[lessonId] || 0) + 1;

  return {
    ...state,
    progress: {
      ...state.progress,
      userAnswers: newUserAnswers,
      showAnswers: newShowAnswers,
      attempts: newAttempts,
      lessons: {
        ...state.progress.lessons,
        [lessonId]: 'unlocked', // Разблокируем урок для повторного прохождения
      },
    },
  };
}
    case 'SET_CURRENT_TOPIC': {
  const newTopicId = action.payload;
  let newCurrentLessonId = state.currentLessonId;

  // Проверяем, относится ли текущий урок к новой теме
  if (state.currentLessonId) {
    const currentLesson = lessons.find(l => l.id === state.currentLessonId);
    if (!currentLesson || currentLesson.topicId !== newTopicId) {
      // Если текущий урок не из новой темы, сбрасываем его
      newCurrentLessonId = undefined;

      // Автоматически выбираем первый разблокированный урок новой темы
      const firstUnlockedLesson = lessons
        .filter(l => l.topicId === newTopicId)
        .find(l => state.progress.lessons[l.id] === 'unlocked');

      if (firstUnlockedLesson) {
        newCurrentLessonId = firstUnlockedLesson.id;
      }else {
        // Если нет разблокированных уроков, разблокируем первый
        const firstLessonOfTopic = lessons
          .filter(l => l.topicId === newTopicId)
          .sort((a, b) => a.number - b.number)[0];
          if (firstLessonOfTopic) {
          newCurrentLessonId = firstLessonOfTopic.id;
          // Обновляем состояние, разблокируя первый урок
          return {
            ...state,
            progress: {
              ...state.progress,
              currentTopicId: newTopicId,
              lessons: {
                ...state.progress.lessons,
                [firstLessonOfTopic.id]: 'unlocked',
              },
            },
            currentLessonId: newCurrentLessonId,
          };
        }
      }
    }
  }

  return {
    ...state,
    progress: {
      ...state.progress,
      currentTopicId: newTopicId,
    },
    currentLessonId: newCurrentLessonId,
  }}
    case 'SET_CURRENT_LESSON':
      return {
        ...state,
        currentLessonId: action.payload,
      };
    case 'UNLOCK_LESSON':
      return {
        ...state,
        progress: {
          ...state.progress,
          lessons: {
            ...state.progress.lessons,
            [action.payload]: 'unlocked',
          },
        },
      };
    case 'MARK_LESSON_COMPLETED': {
      // Разблокируем следующий урок в теме, если он существует
      const currentLesson = lessons.find(l => l.id === action.payload);
      if (currentLesson) {
        const nextLesson = lessons.find(
          l => l.topicId === currentLesson.topicId && l.number === currentLesson.number + 1
        );
        if (nextLesson) {
          return {
            ...state,
            progress: {
              ...state.progress,
              lessons: {
                ...state.progress.lessons,
                [nextLesson.id]: 'unlocked',
              },
            },
          };
        }
      }
      return {
        ...state,
        progress: {
          ...state.progress,
          lessons: {
            ...state.progress.lessons,
            [action.payload]: 'completed',
          },
        },
      };
    }
    
    
    

    case 'ANSWER_QUESTION': {
      const { lessonId, questionIndex, answerIndex } = action.payload;
      return {
        ...state,
        progress: {
          ...state.progress,
          userAnswers: {
            ...state.progress.userAnswers,
            [`${lessonId}-${questionIndex}`]: answerIndex,
          },
        },
      };
    }
    case 'SHOW_ANSWERS': {
      const { lessonId, questionIndex } = action.payload;
      const currentShowAnswers = state.progress.showAnswers[lessonId] || [];
      const newShowAnswers = [...currentShowAnswers];
      newShowAnswers[questionIndex] = true;

      return {
        ...state,
        progress: {
          ...state.progress,
          showAnswers: {
            ...state.progress.showAnswers,
            [lessonId]: newShowAnswers,
          },
        },
      };
    }
    default:
      return state;
  }
};

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedState, setSavedState] = useLocalStorage<AppState>(INITIAL_PROGRESS_KEY, initialState);
  const [state, dispatch] = useReducer(progressReducer, savedState);

  useEffect(() => {
    setSavedState(state);
  }, [state, setSavedState]);

  return (
    <ProgressContext.Provider value={{ state, dispatch }}>
      {children}
    </ProgressContext.Provider>
  );
};
export default ProgressContext;

// export const useProgress = () => {
//   const context = useContext(ProgressDataContext);
//   if (!context) {
//     throw new Error('useProgress must be used within a ProgressProvider');
//   }
//   return context;
// };



// import React, { createContext, useContext, useReducer, useEffect } from 'react';
// import { useLocalStorage } from '../hooks/useLocalStorage';
// import { lessons, topics } from '../data/lessonsData';
// import type { LessonStatus } from '../data/lessonsData';
// import type { AppState, Action, ProgressContextValue } from '../types/Lesson';

// const INITIAL_PROGRESS_KEY = 'student-progress';

// // Инициализация начального состояния с разблокировкой первых трёх уроков по каждой теме
// const initialState: AppState = {
//   progress: {
//     currentTopicId: topics[0].id,
//     lessons: lessons.reduce((acc, lesson) => {
//       if (lesson.number <= 3) {
//         acc[lesson.id] = 'unlocked' as LessonStatus;
//       } else {
//         acc[lesson.id] = 'locked' as LessonStatus;
//       }
//       return acc;
//     }, {} as Record<string, LessonStatus>),
//     userAnswers: {},
//     showAnswers: {},
//   },
//   currentLessonId: undefined,
// };

// const progressReducer = (state: AppState, action: Action): AppState => {
//   // ... ваш существующий reducer (все case)
// };

// const ProgressDataContext = createContext<ProgressContextValue | undefined>(undefined);

// export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [savedState, setSavedState] = useLocalStorage<AppState>(INITIAL_PROGRESS_KEY, initialState);
//   const [state, dispatch] = useReducer(progressReducer, savedState);

//   useEffect(() => {
//     setSavedState(state);
//   }, [state, setSavedState]);

//   return (
//     <ProgressDataContext.Provider value={{ state, dispatch }}>
//       {children}
//     </ProgressDataContext.Provider>
//   );
// };