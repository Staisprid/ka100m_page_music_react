
// import { ProgressProvider } from '../context/ProgressDataContext'; // Импортируем провайдер
// import { LessonCard } from '../components/LessonCard';
// import { TopicTab } from '../components/TopicTab';
// import { topics } from '../data/lessonsData';

// const ProgressLesson = () => {
//   return (
//     // Оборачиваем всё приложение в наш провайдер
//     <ProgressProvider>
//       <div style={{ display: "flex", height: "100vh" }}>
//         <div style={{ width: "250px", borderRight: "1px solid #eee", paddingRight: "20px" }}>
//           {topics.map(topic => <TopicTab key={topic.id} topic={topic} />)}
//         </div>
//         <div style={{ flexGrow: "1", paddingLeft: "20px" }}>
//           {/* Здесь будет динамический рендер кружочков, но для краткости убран */}
//           {/* В реальном приложении здесь был бы рендер кружочков на основе текущей темы */}
//           <LessonCard />
//         </div>
//       </div>
//     </ProgressProvider>
//   );
// };

// export default ProgressLesson;

// import React from 'react';
// import { ProgressProvider } from '../context/ProgressContext';
// import { TopicTabs } from '../components/TopicTab';
// import { LessonCircles } from '../components/LessonCircle';
// import { LessonCard } from '../components/LessonCard';
// import { topics } from '../data/lessonsData';

// import { lessons } from '../data/lessonsData'; 
// // верх удалить если не работает

// const ProgressLesson: React.FC = () => {
//   const lesson = lessons[0]; // удалить если не работает
//   return (
//     <ProgressProvider>
//       <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
//         <h1>Обучение музыке</h1>
//         <TopicTabs topics={topics} />
//         <LessonCircles/>
//         <LessonCard lesson={lesson} onBack={() => console.log('back')} />
//       </div>
//     </ProgressProvider>
//   );
// };

// export default ProgressLesson;

// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { supabase } from '../lib/supabaseClient';
// import LessonTest from '../components/LessonTest';

// interface LessonRow {
//   id: number;
//   lesson_number: number;
//   title: string;
//   topic_group: string;
//   content: string | null;
//   video_url: string | null;
// }

// const UNLOCKED_COUNT = 3;

// // Пока без авторизации — имя ученика берём отсюда.
// // Когда появится вход по коду, заменим на имя вошедшего.
// const CURRENT_STUDENT_NAME = 'Тестовый Ученик';

// const tabStyle = (active: boolean): React.CSSProperties => ({
//   padding: '28px 20px',
//   minWidth: '150px',
//   textAlign: 'center' as const,
//   borderRadius: '10px',
//   color: '#fff',
//   fontWeight: active ? 700 : 400,
//   fontSize: '17px',
//   background: active ? '#8b7ae8' : '#6a1fd0',
//   border: 'none',
//   cursor: 'pointer',
// });

// type Status = 'completed' | 'available' | 'locked';

// const circleColors: Record<Status, string> = {
//   completed: '#2ecc71',
//   available: '#3aa0ff',
//   locked: '#55516b',
// };

// const ProgressLesson: React.FC = () => {
//   const { topic } = useParams<{ topic: string }>();
//   const selectedTopic = topic ? decodeURIComponent(topic) : '';
//   const navigate = useNavigate();

//   const [topics, setTopics] = useState<string[]>([]);
//   const [lessons, setLessons] = useState<LessonRow[]>([]);
//   const [completedIds, setCompletedIds] = useState<number[]>([]);
//   const [selectedLesson, setSelectedLesson] = useState<LessonRow | null>(null);
//   const [loading, setLoading] = useState(true);

//   // Список тем
//   useEffect(() => {
//     const fetchTopics = async () => {
//       const { data } = await supabase.from('lessons').select('topic_group');
//       const unique = [
//         ...new Set(
//           (data || [])
//             .map((row: { topic_group: string }) => row.topic_group)
//             .filter(Boolean)
//         ),
//       ];
//       setTopics(unique);
//     };
//     fetchTopics();
//   }, []);

//   // Уроки выбранной темы
//   useEffect(() => {
//     if (!selectedTopic) return;
//     const fetchLessons = async () => {
//       setLoading(true);
//       setSelectedLesson(null);
//       const { data, error } = await supabase
//         .from('lessons')
//         .select('*')
//         .eq('topic_group', selectedTopic)
//         .order('lesson_number');

//       console.log('TOPIC:', selectedTopic, 'LESSONS:', data, 'ERROR:', error);
//       setLessons(data || []);
//       setLoading(false);
//     };
//     fetchLessons();
//   }, [selectedTopic]);

//   // Уже пройденные уроки ученика (для зелёных кружков)
//   useEffect(() => {
//     supabase
//       .from('results')
//       .select('lesson_id, passed')
//       .eq('student_name', CURRENT_STUDENT_NAME)
//       .then(({ data }) =>
//         setCompletedIds((data || []).filter(r => r.passed).map(r => r.lesson_id))
//       );
//   }, []);

//   const statusOf = (lesson: LessonRow, idx: number): Status => {
//     if (completedIds.includes(lesson.id)) return 'completed';
//     if (idx < UNLOCKED_COUNT) return 'available';
//     return 'locked';
//   };

//   return (
//     <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
//       <h1 style={{ textAlign: 'center' }}>Обучение музыке</h1>

//       {/* Табы тем */}
//       <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
//         {topics.map(t => (
//           <button
//             key={t}
//             style={tabStyle(t === selectedTopic)}
//             onClick={() => navigate(`/lesson/${encodeURIComponent(t)}`)}
//           >
//             {t}
//           </button>
//         ))}
//       </div>

//       {/* Кружки уроков */}
//       <div style={{ marginBottom: '30px' }}>
//         <p style={{ color: '#cfc9f2', textAlign: 'center', marginBottom: '14px' }}>
//           Уроков в теме: {lessons.length}
//         </p>
//         <div
//           style={{
//             display: 'flex',
//             justifyContent: 'center',
//             flexWrap: 'wrap',
//             gap: '12px',
//             maxWidth: '700px',
//             margin: '0 auto',
//           }}
//         >
//           {lessons.map((l, idx) => {
//             const status = statusOf(l, idx);
//             return (
//               <button
//                 key={l.id}
//                 disabled={status === 'locked'}
//                 title={status === 'locked' ? 'Урок пока закрыт — пройдите предыдущие' : l.title}
//                 style={{
//                   width: '40px',
//                   height: '40px',
//                   borderRadius: '50%',
//                   border: 'none',
//                   color: '#fff',
//                   fontWeight: 700,
//                   cursor: status === 'locked' ? 'not-allowed' : 'pointer',
//                   background: circleColors[status],
//                   opacity: status === 'locked' ? 0.55 : 1,
//                 }}
//                 onClick={() => status !== 'locked' && setSelectedLesson(l)}
//               >
//                 {idx + 1}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* Карточка урока: видео или текст сверху, тест под ним */}
//       <div
//         style={{
//           textAlign: 'center',
//           background: 'rgba(255,255,255,0.06)',
//           borderRadius: '14px',
//           padding: '24px',
//           maxWidth: '700px',
//           margin: '0 auto',
//         }}
//       >
//         {loading && <p>Загрузка...</p>}

//         {!loading && !selectedLesson && <p>Выберите урок для начала.</p>}

//         {!loading && selectedLesson && (
//           <div>
//             <p style={{ fontSize: '20px', fontWeight: 700 }}>{selectedLesson.title}</p>

//             {/* Видео, если ссылка есть */}
//             {selectedLesson.video_url ? (
//               <div
//                 style={{
//                   marginTop: '12px',
//                   position: 'relative',
//                   paddingBottom: '56.25%',
//                   height: 0,
//                   borderRadius: '12px',
//                   overflow: 'hidden',
//                 }}
//               >
//                 <iframe
//                   src={selectedLesson.video_url}
//                   title={selectedLesson.title}
//                   allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
//                   allowFullScreen
//                   frameBorder="0"
//                   style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
//                 />
//               </div>
//             ) : (
//               /* Текст, если видео ещё нет */
//               <div style={{ marginTop: '12px', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
//                 {selectedLesson.content || 'Контент урока скоро появится.'}
//               </div>
//             )}

//             {/* Тест под контентом */}
//             <LessonTest
//               topic={selectedTopic}
//               lessonNumber={selectedLesson.lesson_number}
//               onPassed={() =>
//                 setCompletedIds(ids =>
//                   ids.includes(selectedLesson.id) ? ids : [...ids, selectedLesson.id]
//                 )
//               }
//             />
//           </div>
//         )}

//         <p
//           style={{ cursor: 'pointer', marginTop: '24px', display: 'inline-block' }}
//           onClick={() => navigate(-1)}
//         >
//           Назад
//         </p>
//       </div>
//     </div>
//   );
// };

// export default ProgressLesson;

import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import LessonTest from '../components/LessonTest';

interface LessonRow {
  id: number;
  lesson_number: number;
  title: string;
  topic_group: string;
  content: string | null;
  video_url: string | null;
}

const TOTAL_CIRCLES = 10;   // сколько кружков показываем всегда
const UNLOCKED_COUNT = 3;   // сколько уроков открыто без пройденных предыдущих

// Пока без авторизации — имя ученика берём отсюда.
// Когда появится вход по коду, заменим на имя вошедшего.
const CURRENT_STUDENT_NAME = 'Тестовый Ученик';

// Ключ для запоминания "на чём остановился" (отдельно на каждую тему)
const lastLessonKey = (topic: string) => `ka100m_last_lesson_${topic}`;

// Локальные стили: анимации, hover и адаптив кружков
const componentStyles = `
  .lesson-circle {
    --circle-size: 48px;
    width: var(--circle-size);
    height: var(--circle-size);
    border-radius: 50%;
    color: #fff;
    font-weight: 700;
    font-size: calc(var(--circle-size) * 0.33);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .lesson-circle:not(:disabled):hover {
    transform: scale(1.12);
    box-shadow: 0 4px 14px rgba(139, 122, 232, 0.5);
  }
  .lesson-circle.is-selected {
    border: 3px solid #fff !important;
    box-shadow: 0 0 12px rgba(255, 255, 255, 0.6);
  }
  .lesson-fade {
    animation: lessonFadeIn 0.35s ease;
  }
  @keyframes lessonFadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @media (max-width: 640px) {
    .lesson-circle { --circle-size: 56px; }
  }
`;

type Status = 'completed' | 'available' | 'locked';

const circleColors: Record<Status, string> = {
  completed: '#8b7ae8',   // фиолетовый — пройден
  available: '#2ecc71',   // зелёный — доступен
  locked: '#55516b',      // серый — закрыт
};

const ProgressLesson: React.FC = () => {
  const { topic } = useParams<{ topic: string }>();
  const navigate = useNavigate();

  const [topics, setTopics] = useState<string[]>([]);
  const selectedTopic = topic ? decodeURIComponent(topic) : '';
  const activeTopic = selectedTopic || topics[0] || '';

  const [lessons, setLessons] = useState<LessonRow[]>([]);
  const [completedIds, setCompletedIds] = useState<number[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  // Список тем
  useEffect(() => {
    const fetchTopics = async () => {
      const { data } = await supabase.from('lessons').select('topic_group');
      const unique = [
        ...new Set(
          (data || [])
            .map((row: { topic_group: string }) => row.topic_group)
            .filter(Boolean)
        ),
      ];
      setTopics(unique);
    };
    fetchTopics();
  }, []);

  // Уроки активной темы
  useEffect(() => {
    if (!activeTopic) return;
    let cancelled = false;
    const fetchLessons = async () => {
      setLoading(true);
      const { data } = await supabase
        .from('lessons')
        .select('*')
        .eq('topic_group', activeTopic)
        .order('lesson_number');
      if (!cancelled) {
        setLessons(data || []);
        setLoading(false);
      }
    };
    fetchLessons();
    return () => {
      cancelled = true;
    };
  }, [activeTopic]);

  // Уже пройденные уроки ученика
  useEffect(() => {
    supabase
      .from('results')
      .select('lesson_id, passed')
      .eq('student_name', CURRENT_STUDENT_NAME)
      .then(({ data }) =>
        setCompletedIds((data || []).filter(r => r.passed).map(r => r.lesson_id))
      );
  }, []);

  // Выбранный урок вычисляем: клик → сохранённый → первый
  const selectedLesson = useMemo(() => {
    if (lessons.length === 0) return null;
    if (selectedId !== null) {
      const clicked = lessons.find(l => l.id === selectedId);
      if (clicked) return clicked;
    }
    const savedId = Number(localStorage.getItem(lastLessonKey(activeTopic)));
    const saved = lessons.find(l => l.id === savedId);
    return saved || lessons[0];
  }, [lessons, selectedId, activeTopic]);

  const openLesson = (l: LessonRow) => {
    setSelectedId(l.id);
    localStorage.setItem(lastLessonKey(activeTopic), String(l.id));
  };

  const statusOf = (lesson: LessonRow, idx: number): Status => {
    if (completedIds.includes(lesson.id)) return 'completed';
    if (idx < UNLOCKED_COUNT) return 'available';
    return 'locked';
  };

  return (
    <div style={{ fontFamily: 'Inter, Arial, sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <style>{componentStyles}</style>

      {/* --- ВЕРХ: заголовок + крупные фиолетовые табы тем --- */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <h1 style={{
          color: '#ffffff',
          fontSize: '40px',
          fontWeight: 700,
          marginBottom: '28px',
          textShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
          lineHeight: 1.1,
        }}>
          Обучение музыке
        </h1>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '14px',
          maxWidth: '1000px',
          margin: '0 auto',
        }}>
          {topics.map(t => {
            const isActive = t === activeTopic;
            return (
              <button
                key={t}
                onClick={() => navigate(`/lesson/${encodeURIComponent(t)}`)}
                style={{
                  padding: '24px 36px',
                  minWidth: '160px',
                  textAlign: 'center',
                  borderRadius: '14px',
                  border: isActive ? '2px solid rgba(255, 255, 255, 0.9)' : '2px solid transparent',
                  color: '#fff',
                  fontSize: '19px',
                  fontWeight: isActive ? 700 : 400,
                  letterSpacing: '0.3px',
                  cursor: 'pointer',
                  background: isActive
                    ? 'linear-gradient(135deg, #9d8bf0 0%, #8b7ae8 100%)'
                    : 'linear-gradient(135deg, #7a2ce0 0%, #5a16b8 100%)',
                  boxShadow: isActive
                    ? '0 6px 20px rgba(139, 122, 232, 0.55)'
                    : '0 4px 14px rgba(0, 0, 0, 0.25)',
                  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
                onMouseEnter={e => {
                  if (!isActive) e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* --- Кружки уроков: всегда 10 штук --- */}
      <div style={{ marginBottom: '30px' }}>
        <p style={{ color: '#cfc9f2', textAlign: 'center', marginBottom: '14px' }}>
          Уроков в теме: {lessons.length}
        </p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '14px',
            maxWidth: '700px',
            margin: '0 auto',
          }}
        >
          {Array.from({ length: TOTAL_CIRCLES }, (_, idx) => {
            const lesson = lessons[idx];

            // Заглушка: урока в базе пока нет — серый кружок без клика
            if (!lesson) {
              return (
                <button
                  key={`empty-${idx}`}
                  disabled
                  className="lesson-circle"
                  style={{
                    background: circleColors.locked,
                    opacity: 0.35,
                    cursor: 'not-allowed',
                    border: 'none',
                  }}
                >
                  {idx + 1}
                </button>
              );
            }

            const status = statusOf(lesson, idx);
            const isSelected = selectedLesson?.id === lesson.id;

            return (
              <button
                key={lesson.id}
                disabled={status === 'locked'}
                className={`lesson-circle${isSelected ? ' is-selected' : ''}`}
                title={
                  status === 'locked'
                    ? 'Урок пока закрыт — пройдите предыдущие'
                    : lesson.title
                }
                style={{
                  background: circleColors[status],
                  opacity: status === 'locked' ? 0.55 : 1,
                  cursor: status === 'locked' ? 'not-allowed' : 'pointer',
                  border: 'none',
                }}
                onClick={() => status !== 'locked' && openLesson(lesson)}
              >
                {status === 'completed' ? '✓' : idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* --- Карточка урока: видео или текст сверху, тест под ним --- */}
      <div
        style={{
          textAlign: 'center',
          background: 'rgba(255,255,255,0.06)',
          borderRadius: '14px',
          padding: '24px',
          maxWidth: '700px',
          margin: '0 auto',
        }}
      >
        {loading && <p>Загрузка...</p>}

        {!loading && !selectedLesson && activeTopic && (
          <p>В этой теме пока нет уроков.</p>
        )}

        {!loading && selectedLesson && (
          <div key={selectedLesson.id} className="lesson-fade">
            <p style={{ fontSize: '20px', fontWeight: 700 }}>{selectedLesson.title}</p>

            {/* Видео, если ссылка есть */}
            {selectedLesson.video_url ? (
              <div
                style={{
                  marginTop: '12px',
                  position: 'relative',
                  paddingBottom: '56.25%',
                  height: 0,
                  borderRadius: '12px',
                  overflow: 'hidden',
                }}
              >
                <iframe
                  src={selectedLesson.video_url}
                  title={selectedLesson.title}
                  allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                  allowFullScreen
                  frameBorder="0"
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                />
              </div>
            ) : (
              /* Текст, если видео ещё нет */
              <div style={{ marginTop: '12px', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
                {selectedLesson.content || 'Контент урока скоро появится.'}
              </div>
            )}

            {/* Тест под контентом */}
            <LessonTest
              topic={activeTopic}
              lessonNumber={selectedLesson.lesson_number}
              onPassed={() =>
                setCompletedIds(ids =>
                  ids.includes(selectedLesson.id) ? ids : [...ids, selectedLesson.id]
                )
              }
            />
          </div>
        )}

        <p
          style={{ cursor: 'pointer', marginTop: '24px', display: 'inline-block' }}
          onClick={() => navigate(-1)}
        >
          Назад
        </p>
      </div>
    </div>
  );
};

export default ProgressLesson;