// import React from 'react';
// import { useProgress } from '../hooks/useProgress'; // Убедитесь, что путь к хуку верен
// import { lessons } from '../data/lessonsData';


// export const LessonCard = () => {
//   // --- ХУКИ (Вызываются на верхнем уровне, без условий) ---
//   const { state, dispatch } = useProgress();
//   const [selectedAnswer, setSelectedAnswer] = React.useState<number | null>(null);

//   // --- ЛОГИКА: Получение текущего урока ---
//   if (!state.currentLessonId) {
//     return <div>Выберите урок для начала.</div>;
//   }

//   const currentLesson = lessons.find(l => l.id === state.currentLessonId);

//   if (!currentLesson) {
//     return <div>Урок не найден.</div>;
//   }

//   // Получаем состояние показа ответов для этого урока
//   const showAnswersForCurrentLesson = state.progress.showAnswers[currentLesson.id] ||
//     currentLesson.questions.map(() => false);


//   // --- ОБРАБОТЧИКИ СОБЫТИЙ ---

//   const handleOptionClick = (answerIndex: number) => {
//     // Записываем ответ пользователя только если ответы еще не показаны
//     if (!showAnswersForCurrentLesson[0]) {
//       setSelectedAnswer(answerIndex);
//     }
//   };

//   const handleCheckClick = () => {
//     if (selectedAnswer !== null) {
//       // Сохраняем ответ пользователя в глобальное состояние
//       dispatch({
//         type: 'ANSWER_QUESTION',
//         payload: {
//           lessonId: currentLesson.id,
//           questionIndex: 0,
//           answerIndex: selectedAnswer,
//         },
//       });
//       // Показываем правильные ответы для этого урока
//       dispatch({
//         type: 'SHOW_ANSWERS',
//         payload: {
//           lessonId: currentLesson.id,
//           questionIndex: 0,
//         },
//       });
//     }
//   };

//   const handleNextLesson = () => {
//     dispatch({ type: 'MARK_LESSON_COMPLETED', payload: currentLesson.id });

//     const nextLessonInTopic = lessons.find(
//       l => l.topicId === currentLesson.topicId && l.number === currentLesson.number + 1
//     );

//     if (nextLessonInTopic) {
//       dispatch({ type: 'SET_CURRENT_LESSON', payload: nextLessonInTopic.id });
//     }
//   };


//   // --- РЕНДЕРИНГ JSX ---

//   return (
//     <div>
//       <h2>{currentLesson.title}</h2>
//       <img src={currentLesson.imageSrc} alt={currentLesson.title} style={{ maxWidth: "100%" }} />
      
//       {currentLesson.questions.map((q, qIndex) => (
//         <div key={qIndex} style={{ marginTop: "20px", borderTop: "1px solid #eee", paddingTop: "20px" }}>
//           <h4>{q.text}</h4>
          
//           <div>
//             {q.options.map((option, optIndex) => {
//               const isUserAnswer = selectedAnswer === optIndex;
//               const isCorrectAnswer = optIndex === q.correctAnswerIndex;
//               const isCurrentlyShowing = showAnswersForCurrentLesson[qIndex];
              
//               let bgColor = '#fff';
//               let textColor = '#000';
//               let borderColor = '#ddd';
//               let fontWeight = 'normal';
//               let cursor = 'pointer';

//               if (isCurrentlyShowing) {
//                 cursor = 'default';
//                 if (isCorrectAnswer) {
//                   bgColor = '#d4edda'; // Зеленый для правильного ответа
//                   textColor = '#155724';
//                   borderColor = '#c3e6cb';
//                 }
//                 if (isUserAnswer && !isCorrectAnswer) {
//                   bgColor = '#f8d7da'; // Красный для неправильного ответа пользователя
//                   textColor = '#721c24';
//                   borderColor = '#f5c6cb';
//                 }
//                 if (isUserAnswer && isCorrectAnswer) {
//                   fontWeight = 'bold'; // Подчеркнем правильный выбор пользователя
//                 }
//               } else if (isUserAnswer) {
//                 bgColor = '#e9ecef'; // Серый для выбранного, но еще не проверенного ответа
//                 borderColor = '#ced4da';
//               }
              
//               // Использование React.CSSProperties для корректной работы с типами
//               const styleObject: React.CSSProperties = {
//                 marginBottom: "10px",
//                 padding: "10px",
//                 border: `1px solid ${borderColor}`,
//                 borderRadius: "5px",
//                 backgroundColor: bgColor,
//                 color: textColor,
//                 fontWeight,
//                 cursor,
//               };
              
//               return (
//                 <div
//                   key={optIndex}
//                   style={styleObject}
//                   onClick={() => handleOptionClick(optIndex)}
//                 >
//                   {option}
//                 </div>
//               );
//             })}
//           </div>
          
//           {!showAnswersForCurrentLesson[qIndex] && selectedAnswer !== null && (
//             <button onClick={handleCheckClick} style={{ marginTop: '15px' }}>Проверить</button>
//           )}
          
//         </div>
//       ))}
      
//       {showAnswersForCurrentLesson[0] && (
//         <button onClick={handleNextLesson} style={{ marginTop: '25px', padding: '10px 20px', fontSize: '16px' }}>
//           Следующий урок →
//         </button>
//       )}
//     </div>
//   );
// };



// import React, { useState } from 'react';
// import { useProgress } from '../hooks/useProgress';
// import { lessons } from '../data/lessonsData';

// export const LessonCard: React.FC = () => {
//   const { state, dispatch } = useProgress();
//   const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

//   if (!state.currentLessonId) {
//     return <div>Выберите урок для начала.</div>;
//   }

//   const currentLesson = lessons.find(l => l.id === state.currentLessonId);
//   // if (!currentLesson) {
//   //   return <div>Урок не найден.</div>;
//   // }

//    if (!currentLesson || currentLesson.topicId !== state.progress.currentTopicId) {
//     return <div>Выберите урок из текущей темы.</div>;
//   }

  
//   const showAnswersForCurrentLesson = state.progress.showAnswers[currentLesson.id] ||
//     currentLesson.questions.map(() => false);

//   const handleOptionClick = (answerIndex: number) => {
//     if (!showAnswersForCurrentLesson[0]) {
//       setSelectedAnswer(answerIndex);
//     }
//   };

//   const handleCheckClick = () => {
//     if (selectedAnswer !== null) {
//       dispatch({
//         type: 'ANSWER_QUESTION',
//         payload: {
//           lessonId: currentLesson.id,
//           questionIndex: 0,
//           answerIndex: selectedAnswer,
//         },
//       });
//       dispatch({
//         type: 'SHOW_ANSWERS',
//         payload: {
//           lessonId: currentLesson.id,
//           questionIndex: 0,
//         },
//       });
//     }
//   };

//   const handleNextLesson = () => {
//     dispatch({ type: 'MARK_LESSON_COMPLETED', payload: currentLesson.id });
//   };

//   const handleResetLesson = () => {
//     setSelectedAnswer(null);
//     dispatch({
//       type: 'RESET_LESSON',
//       payload: currentLesson.id
//     });
//   };

//   return (
//     <div>
//       <h2>{currentLesson.title}</h2>
//       <img
//         src={currentLesson.imageSrc}
//         alt={currentLesson.title}
//         style={{ width: '70%', borderRadius: '8px',padding:'5rem 0 0 15rem' }}
//       />

//       {currentLesson.questions.map((q, qIndex) => (
//         <div key={qIndex} style={{ marginTop: '20px', paddingTop: '20px' }}>
//           <h4>{q.text}</h4>

//           <div>
//             {q.options.map((option, optIndex) => {
//               const isUserAnswer = selectedAnswer === optIndex;
//               const isCorrectAnswer = optIndex === q.correctAnswerIndex;
//               const isCurrentlyShowing = showAnswersForCurrentLesson[qIndex];

//               let bgColor = '#fff';
//               let textColor = '#000';
//               let borderColor = '#ddd';
//               let fontWeight = 'normal';
//               let cursor = 'pointer';

//               if (isCurrentlyShowing) {
//                 cursor = 'default';
//                 if (isCorrectAnswer) {
//                   bgColor = '#d4edda'; // Зелёный для правильного ответа
//                   textColor = '#155724';
//                   borderColor = '#c3e6cb';
//                 }
//                 if (isUserAnswer && !isCorrectAnswer) {
//                   bgColor = '#f8d7da'; // Красный для неправильного ответа пользователя
//                   textColor = '#721c24';
//                   borderColor = '#f5c6cb';
//                 }
//                 if (isUserAnswer && isCorrectAnswer) {
//                   fontWeight = 'bold'; // Подчёркиваем правильный выбор пользователя
//                 }
//               } else if (isUserAnswer) {
//                 bgColor = '#e9ecef'; // Серый для выбранного, но ещё не проверенного ответа
//                 borderColor = '#ced4da';
//               }

//               const styleObject: React.CSSProperties = {
//                 marginBottom: '10px',
//                 padding: '10px',
//                 border: `1px solid ${borderColor}`,
//                 borderRadius: '5px',
//                 backgroundColor: bgColor,
//                 color: textColor,
//                 fontWeight,
//                 cursor,
//               };

//               return (
//                 <div
//                   key={optIndex}
//                   style={styleObject}
//                   onClick={() => handleOptionClick(optIndex)}
//                 >
//                   {option}
//                 </div>
//               );
//             })}
//           </div>

//           {!showAnswersForCurrentLesson[qIndex] && selectedAnswer !== null && (
//             <button
//               onClick={handleCheckClick}
//               style={{ marginTop: '15px', padding: '8px 16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
//             >
//               Проверить
//             </button>
//           )}
//         </div>
//       ))}

//       {showAnswersForCurrentLesson[0] && (
//         <>
//         <button
//           onClick={handleNextLesson}
//           style={{ marginTop: '25px', padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer' }}
//         >
//           Доступ по подписке →
//         </button>
//         <button
//           onClick={handleResetLesson}
//           style={{
//           marginTop: '15px',
//           padding: '10px 20px',
//           backgroundColor: '#ffc107',
//           color: 'white',
//           border: 'none',
//           borderRadius: '4px',
//           cursor: 'pointer',
//           marginLeft: '10px'
//           }}
//           >
//           Обновить (пройти заново)
//           </button>
//           </>
//       )}
//     </div>
//   );
// };
import React, { useState } from 'react';
import { useProgress } from '../hooks/useProgress';
import type { Lesson } from '../types/dataService';

interface LessonCardProps {
  lesson: Lesson;
  onBack: () => void;
}

export const LessonCard: React.FC<LessonCardProps> = ({ lesson, onBack }) => {
  const { state, dispatch } = useProgress();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  if (!lesson) {
    return <div>Урок не найден.</div>;
  }

  const lessonId = String(lesson.id); // база даёт число, прогресс-хук ждёт строку

  const showAnswersForCurrentLesson = state.progress.showAnswers[lessonId] ||
    lesson.questions.map(() => false);

  const handleOptionClick = (answerIndex: number) => {
    if (!showAnswersForCurrentLesson[0]) {
      setSelectedAnswer(answerIndex);
    }
  };

  const handleCheckClick = () => {
    if (selectedAnswer !== null) {
      dispatch({
        type: 'ANSWER_QUESTION',
        payload: {
          lessonId,
          questionIndex: 0,
          answerIndex: selectedAnswer,
        },
      });
      dispatch({
        type: 'SHOW_ANSWERS',
        payload: {
          lessonId,
          questionIndex: 0,
        },
      });
    }
  };

  const handleNextLesson = () => {
    dispatch({ type: 'MARK_LESSON_COMPLETED', payload: lessonId });
  };

  const handleResetLesson = () => {
    setSelectedAnswer(null);
    dispatch({
      type: 'RESET_LESSON',
      payload: lessonId,
    });
  };

  return (
    <div>
      <button
        onClick={onBack}
        style={{
          marginBottom: '15px',
          padding: '8px 16px',
          backgroundColor: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        ← Назад к урокам
      </button>

      <h2>{lesson.title}</h2>

      {lesson.videoUrl && (
        <iframe
          width="70%"
          height="315"
          src={lesson.videoUrl.replace('watch?v=', 'embed/')}
          title={lesson.title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          style={{ borderRadius: '8px', border: 'none' }}
        />
      )}

      {lesson.imageSrc && (
        // <img
        //   src={lesson.imageSrc}
        //   alt={lesson.title}
        //   style={{ width: '70%', borderRadius: '8px', padding: '5rem 0 0 15rem' }}
        // />
        <img
  src={`${import.meta.env.BASE_URL}images/${lesson.imageSrc}`}
  alt={lesson.title}
  style={{ width: '70%', borderRadius: '8px', padding: '5rem 0 0 15rem' }}
/>
      )}

      {lesson.theoryText && (
        <div
          style={{
            marginTop: '20px',
            padding: '15px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '1px solid #e9ecef',
          }}
        >
          <h3>Теория</h3>
          <p style={{ whiteSpace: 'pre-line' }}>{lesson.theoryText}</p>
        </div>
      )}

      {lesson.questions.map((q, qIndex) => (
        <div key={qIndex} style={{ marginTop: '20px', paddingTop: '20px' }}>
          <h4>{q.text}</h4>

          <div>
            {q.options.map((option, optIndex) => {
              const isUserAnswer = selectedAnswer === optIndex;
              const isCorrectAnswer = optIndex === q.correctAnswerIndex;
              const isCurrentlyShowing = showAnswersForCurrentLesson[qIndex];

              let bgColor = '#fff';
              let textColor = '#000';
              let borderColor = '#ddd';
              let fontWeight = 'normal';
              let cursor = 'pointer';

              if (isCurrentlyShowing) {
                cursor = 'default';
                if (isCorrectAnswer) {
                  bgColor = '#d4edda';
                  textColor = '#155724';
                  borderColor = '#c3e6cb';
                }
                if (isUserAnswer && !isCorrectAnswer) {
                  bgColor = '#f8d7da';
                  textColor = '#721c24';
                  borderColor = '#f5c6cb';
                }
                if (isUserAnswer && isCorrectAnswer) {
                  fontWeight = 'bold';
                }
              } else if (isUserAnswer) {
                bgColor = '#e9ecef';
                borderColor = '#ced4da';
              }

              const styleObject: React.CSSProperties = {
                marginBottom: '10px',
                padding: '10px',
                border: `1px solid ${borderColor}`,
                borderRadius: '5px',
                backgroundColor: bgColor,
                color: textColor,
                fontWeight,
                cursor,
              };

              return (
                <div
                  key={optIndex}
                  style={styleObject}
                  onClick={() => handleOptionClick(optIndex)}
                >
                  {option}
                </div>
              );
            })}
          </div>

          {!showAnswersForCurrentLesson[qIndex] && selectedAnswer !== null && (
            <button
              onClick={handleCheckClick}
              style={{ marginTop: '15px', padding: '8px 16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Проверить
            </button>
          )}
        </div>
      ))}

      {showAnswersForCurrentLesson[0] && (
        <>
          <button
            onClick={handleNextLesson}
            style={{ marginTop: '25px', padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer' }}
          >
            Следующий урок →
          </button>
          <button
            onClick={handleResetLesson}
            style={{
              marginTop: '15px',
              padding: '10px 20px',
              backgroundColor: '#ffc107',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginLeft: '10px',
            }}
          >
            Обновить (пройти заново)
          </button>
        </>
      )}
    </div>
  );
};