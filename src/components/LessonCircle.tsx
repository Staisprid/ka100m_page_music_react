// import React from 'react';
// import type { Lesson } from '../types/Lesson';
// import { useProgress } from '../hooks/useProgress'; // Контекст создадим ниже

// interface Props {
//   lesson: Lesson;
// }

// export const LessonCircle: React.FC<Props> = ({ lesson }) => {
//   const { state, dispatch } = useProgress();
//   const lessonStatus = state.progress.lessons[lesson.id] || 'locked';

//   const isClickable = lessonStatus === 'unlocked';

//   const handleClick = () => {
//     if (isClickable) {
//       dispatch({ type: 'SET_CURRENT_LESSON', payload: lesson.id });
//     }
//   };

//   const getStyles = () => {
//     let bgColor = '#ccc'; // Default for locked (серый)
//     if (lessonStatus === 'unlocked') bgColor = '#007bff'; // Blue for unlocked
//     if (lessonStatus === 'completed') bgColor = '#28a745'; // Green for completed

//     return {
//       width: '40px',
//       height: '40px',
//       borderRadius: '50%',
//       backgroundColor: bgColor,
//       color: 'white',
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       cursor: isClickable ? 'pointer' : 'not-allowed',
//       marginRight: '10px',
//       fontSize: '18px',
//       fontWeight: 'bold',
//       border: isClickable ? `2px solid ${bgColor}` : `2px solid transparent`,
//     };
//   };

//   return (
//     <div style={getStyles()} onClick={handleClick}>
//       {lesson.number}
//     </div>
//   );
// };

import React from 'react';
import { useProgress } from '../hooks/useProgress';
import { lessons } from '../data/lessonsData';


// export const LessonCircles: React.FC = () => {
//   const { state, dispatch } = useProgress();
//   const currentTopicId = state.progress.currentTopicId;
//   // const currentLessonId = state.currentLessonId;
  

//   // Фильтруем уроки по текущей теме
//   const topicLessons = lessons.filter(lesson => lesson.topicId === currentTopicId);

//   const handleLessonClick = (lessonId: string) => {
//     dispatch({ type: 'SET_CURRENT_LESSON', payload: lessonId });
//   };

//   return (
//     <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
//       {topicLessons.map(lesson => {
//         const status = state.progress.lessons[lesson.id];
//         let bgColor = '#ccc'; // locked
//         let textColor = 'white';
//         let cursor = 'not-allowed';

//         if (status === 'unlocked') {
//           bgColor = '#007bff'; // unlocked
//           cursor = 'pointer';
//         } else if (status === 'completed') {
//           bgColor = '#28a745'; // completed
//           textColor = 'white';
//         }

//         return (
//           <div>
//           <div
//             key={lesson.id}
//             onClick={status === 'unlocked' ? () => handleLessonClick(lesson.id) : undefined}
//             style={{
//               width: '40px',
//               height: '40px',
//               borderRadius: '50%',
//               backgroundColor: bgColor,
//               color: textColor,
//               display: 'flex',
//               justifyContent: 'center',
//               alignItems: 'center',
//               cursor: cursor,
//               fontWeight: 'bold',
//               userSelect: 'none', // предотвращаем выделение текста
//             }}
//           >
//             {lesson.number}
//           </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

export const LessonCircles: React.FC = () => {
  const { state, dispatch } = useProgress();
  const currentTopicId = state.progress.currentTopicId;
  const currentLessonId = state.currentLessonId;

  // const topicLessons = lessons.filter(lesson => lesson.topicId === currentTopicId);
   const topicLessons = lessons
    .filter(lesson => lesson.topicId === currentTopicId)
    .sort((a, b) => a.number - b.number);

  const handleLessonClick = (lessonId: string) => {
    const lesson = lessons.find(l => l.id === lessonId);
  if (!lesson) return;

  const status = state.progress.lessons[lessonId];
  const isFirstLesson = lesson.number === 1;
    // dispatch({ type: 'SET_CURRENT_LESSON', payload: lessonId });
    // if (state.progress.lessons[lessonId] === 'unlocked') {
    //   dispatch({ type: 'SET_CURRENT_LESSON', payload: lessonId });
    // }
    if (status === 'unlocked') {
    dispatch({ type: 'SET_CURRENT_LESSON', payload: lessonId });
  } else if (isFirstLesson && status === 'locked') {
    // Если это первый урок темы и он заблокирован — разблокируем его
    dispatch({ type: 'UNLOCK_LESSON', payload: lessonId });
    dispatch({ type: 'SET_CURRENT_LESSON', payload: lessonId });
  }
  };
  if (topicLessons.length === 0) {
    return <div>В этой теме нет доступных уроков</div>;
  }

  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      {topicLessons.map(lesson => {
        const status = state.progress.lessons[lesson.id];
        let bgColor = '#ccc'; // locked
        let textColor = 'white';
        let cursor = 'not-allowed';
        let border = '2px solid transparent';

        if (status === 'unlocked') {
          bgColor = '#007bff'; // unlocked
          cursor = 'pointer';
        } else if (status === 'completed') {
          bgColor = '#28a745'; // completed
          textColor = 'white';
        }

        // Добавляем рамку для текущего активного урока
        if (currentLessonId === lesson.id) {
          border = '2px solid #0056b3';
        }

        return (
          <div
            key={lesson.id}
            onClick={
              status === 'unlocked' ? () => handleLessonClick(lesson.id) : undefined
            }
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: bgColor,
              color: textColor,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: cursor,
              fontWeight: 'bold',
              userSelect: 'none',
              border: border,
            }}
          >
            {lesson.number}
          </div>
        );
      })}
    </div>
  );
};