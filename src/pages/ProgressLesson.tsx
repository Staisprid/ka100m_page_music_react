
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

import React, { useState, useEffect } from 'react';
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

const UNLOCKED_COUNT = 3;

// Пока без авторизации — имя ученика берём отсюда.
// Когда появится вход по коду, заменим на имя вошедшего.
const CURRENT_STUDENT_NAME = 'Тестовый Ученик';

const tabStyle = (active: boolean): React.CSSProperties => ({
  padding: '28px 20px',
  minWidth: '150px',
  textAlign: 'center' as const,
  borderRadius: '10px',
  color: '#fff',
  fontWeight: active ? 700 : 400,
  fontSize: '17px',
  background: active ? '#8b7ae8' : '#6a1fd0',
  border: 'none',
  cursor: 'pointer',
});

type Status = 'completed' | 'available' | 'locked';

const circleColors: Record<Status, string> = {
  completed: '#2ecc71',
  available: '#3aa0ff',
  locked: '#55516b',
};

const ProgressLesson: React.FC = () => {
  const { topic } = useParams<{ topic: string }>();
  const selectedTopic = topic ? decodeURIComponent(topic) : '';
  const navigate = useNavigate();

  const [topics, setTopics] = useState<string[]>([]);
  const [lessons, setLessons] = useState<LessonRow[]>([]);
  const [completedIds, setCompletedIds] = useState<number[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<LessonRow | null>(null);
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

  // Уроки выбранной темы
  useEffect(() => {
    if (!selectedTopic) return;
    const fetchLessons = async () => {
      setLoading(true);
      setSelectedLesson(null);
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .eq('topic_group', selectedTopic)
        .order('lesson_number');

      console.log('TOPIC:', selectedTopic, 'LESSONS:', data, 'ERROR:', error);
      setLessons(data || []);
      setLoading(false);
    };
    fetchLessons();
  }, [selectedTopic]);

  // Уже пройденные уроки ученика (для зелёных кружков)
  useEffect(() => {
    supabase
      .from('results')
      .select('lesson_id, passed')
      .eq('student_name', CURRENT_STUDENT_NAME)
      .then(({ data }) =>
        setCompletedIds((data || []).filter(r => r.passed).map(r => r.lesson_id))
      );
  }, []);

  const statusOf = (lesson: LessonRow, idx: number): Status => {
    if (completedIds.includes(lesson.id)) return 'completed';
    if (idx < UNLOCKED_COUNT) return 'available';
    return 'locked';
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>Обучение музыке</h1>

      {/* Табы тем */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
        {topics.map(t => (
          <button
            key={t}
            style={tabStyle(t === selectedTopic)}
            onClick={() => navigate(`/lesson/${encodeURIComponent(t)}`)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Кружки уроков */}
      <div style={{ marginBottom: '30px' }}>
        <p style={{ color: '#cfc9f2', textAlign: 'center', marginBottom: '14px' }}>
          Уроков в теме: {lessons.length}
        </p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            maxWidth: '700px',
            margin: '0 auto',
          }}
        >
          {lessons.map((l, idx) => {
            const status = statusOf(l, idx);
            return (
              <button
                key={l.id}
                disabled={status === 'locked'}
                title={status === 'locked' ? 'Урок пока закрыт — пройдите предыдущие' : l.title}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: 'none',
                  color: '#fff',
                  fontWeight: 700,
                  cursor: status === 'locked' ? 'not-allowed' : 'pointer',
                  background: circleColors[status],
                  opacity: status === 'locked' ? 0.55 : 1,
                }}
                onClick={() => status !== 'locked' && setSelectedLesson(l)}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Карточка урока: видео или текст сверху, тест под ним */}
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

        {!loading && !selectedLesson && <p>Выберите урок для начала.</p>}

        {!loading && selectedLesson && (
          <div>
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
              topic={selectedTopic}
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