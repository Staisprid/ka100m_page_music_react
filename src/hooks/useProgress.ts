// import ProgressContext from '@/context/ProgressContext';
// import { useContext } from 'react';

// // Этот хук теперь будет проверять не только наличие контекста,
// // но и корректность его структуры, чтобы избежать ошибок при инициализации.
// export const useProgress = () => {
//   const context = useContext(ProgressContext);

//   // Проверяем, что контекст вообще существует
//   if (!context) {
//     throw new Error('useProgress must be used within a ProgressProvider');
//   }

//   // Проверяем, что у контекста есть нужные нам свойства (state и dispatch)
//   // Это защитит нас от ошибки "cannot read properties of undefined"
//   if (!context.state || !context.dispatch) {
//     // Возвращаем "заглушку" или пустое состояние, пока данные не загрузятся
//     // Это предотвратит падение приложения.
//     return {
//       state: {
//         progress: {
//           currentTopicId: '', // Даем пустое значение по умолчанию
//           lessons: {},
//           userAnswers: {},
//           showAnswers: {},
//         },
//         currentLessonId: undefined,
//       },
//       dispatch: () => {
//         console.warn('Dispatch is not available during initial loading.');
//       },
//     };
//   }

//   // Если все проверки пройдены, возвращаем реальный контекст
//   return context;
// };

// import { useContext } from 'react';
// import ProgressDataContext  from '../context/ProgressDataContext';

// export const useProgress = () => {
//   const context = useContext(ProgressDataContext);
  
//   if (context === undefined) {
//     throw new Error('useProgress must be used within a ProgressProvider');
//   }
  
//   return context; // Возвращает { state, dispatch }
// };
import { useContext } from 'react';
import   ProgressDataContext   from '../context/ProgressContext';
import type{ ProgressContextValue } from '../types/Lesson';

// export const useProgress = () => {
//   const context = useContext(ProgressDataContext);
//   if (!context) {
//     throw new Error('useProgress must be used within a ProgressProvider');
//   }
//   return context;
// };

export const useProgress = (): ProgressContextValue => {
  const context = useContext(ProgressDataContext);

  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }

  return context;
};