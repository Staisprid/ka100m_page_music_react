import React, { useEffect, useState } from 'react';
import { loadLessonWithTest } from '../types/dataService';
import { supabase } from '../lib/supabaseClient';

// Пока без авторизации — имя ученика берём отсюда.
// Когда появится вход по коду, заменим на имя вошедшего.
const CURRENT_STUDENT_NAME = 'Тестовый Ученик';

// Порог сдачи: правильно минимум 60% вопросов
const PASS_THRESHOLD = 0.6;

interface LessonData {
  id: number;
  lesson_number: number;
  title: string;
  content?: string | null;
  theoryText?: string | null;
  max_score: number;
  questions: { text: string; options: string[]; correctAnswerIndex: number }[];
}

const LessonTest: React.FC<{ topic: string; lessonNumber: number; onPassed: () => void }> = ({
  topic,
  lessonNumber,
  onPassed,
}) => {
  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [outcome, setOutcome] = useState<{ passed: boolean; correct: number; total: number; score: number } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;

    // Вся загрузка и сброс состояния — в асинхронном колбэке,
    // а не синхронно в теле эффекта (так требует линтер)
    loadLessonWithTest(topic, lessonNumber).then(l => {
      if (cancelled) return;
      setLesson(l as unknown as LessonData);
      setAnswers({});
      setOutcome(null);
    });

    return () => {
      cancelled = true;
    };
  }, [topic, lessonNumber]);

  if (!lesson) return <p>Загрузка урока...</p>;

  const checkTest = async () => {
    const correct = lesson.questions.reduce(
      (s, q, i) => s + (answers[i] === q.correctAnswerIndex ? 1 : 0),
      0
    );
    const total = lesson.questions.length;
    const passed = correct / total >= PASS_THRESHOLD;
    const score = passed
      ? Math.round((correct / total) * (lesson.max_score || 100))
      : 0;
    setOutcome({ passed, correct, total, score });

    if (!passed) return;

    // Пишем результат в базу. Дублей не будет:
    // если результат уже есть — обновляем только при лучшем результате
    setSaving(true);
    const { data: existing } = await supabase
      .from('results')
      .select('id, score')
      .eq('student_name', CURRENT_STUDENT_NAME)
      .eq('lesson_id', lesson.id);

    const prev = existing && existing.length ? existing[0] : null;
    if (prev) {
      if (score > prev.score) {
        await supabase
          .from('results')
          .update({ score, passed: true, created_at: new Date().toISOString() })
          .eq('id', prev.id);
      }
    } else {
      await supabase.from('results').insert([{
        student_name: CURRENT_STUDENT_NAME,
        lesson_id: lesson.id,
        lesson_number: lesson.lesson_number,
        score,
        total,
        passed: true,
      }]);
    }
    setSaving(false);
    onPassed(); // сообщаем странице: пройдено, можно перекрасить кружок
  };

  return (
    <div style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto' }}>
      <p style={{ marginTop: '20px', fontWeight: 700 }}>Тест:</p>
      {lesson.questions.map((q, i) => (
        <div key={i} style={{ marginTop: '14px' }}>
          <p>{i + 1}. {q.text}</p>
          {q.options.map((opt, j) => (
            <label key={j} style={{ display: 'block', marginLeft: '16px', cursor: 'pointer' }}>
              <input
                type="radio"
                name={`q${i}`}
                checked={answers[i] === j}
                onChange={() => setAnswers(a => ({ ...a, [i]: j }))}
              />{' '}
              {opt}
            </label>
          ))}
        </div>
      ))}

      {lesson.questions.length > 0 && !outcome && (
        <button
          onClick={checkTest}
          style={{
            marginTop: '20px', padding: '10px 28px', borderRadius: '10px',
            border: 'none', color: '#fff', background: '#8b7ae8', cursor: 'pointer',
          }}
        >
          Проверить
        </button>
      )}

      {outcome && (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <p style={{ fontWeight: 700 }}>
            {outcome.passed
              ? `Урок пройден! Верно ${outcome.correct} из ${outcome.total}, +${outcome.score} очков 🎉`
              : `Пока не пройдено: ${outcome.correct} из ${outcome.total}. Прочитай теорию и попробуй ещё раз.`}
          </p>
          {saving && <p>Сохраняем результат...</p>}
          {!outcome.passed && (
            <button onClick={() => setOutcome(null)}>Пройти тест снова</button>
          )}
        </div>
      )}
    </div>
  );
};

export default LessonTest;