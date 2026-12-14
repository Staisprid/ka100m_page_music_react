// dataService.ts — «переводчик» Supabase → интерфейсы сайта
import { supabase } from '../lib/supabaseClient';
import type { Student, StudentShortInfo, Grade } from '../types/student';

// ---- ШКАЛА ЗВАНИЙ (по очкам рейтинга) ----
// Пороги меняйте с братом на свой вкус.
const RANKS = [
  { from: 0,    title: 'Новичок' },
  { from: 100,  title: 'Музыкант' },
  { from: 300,  title: 'Виртуоз' },
  { from: 1000, title: 'ДЖЕДАЙ' },
];

// Возвращает звание по накопленным очкам
function getRank(rating: number): string {
  return [...RANKS].reverse().find(r => rating >= r.from)!.title;
}

// XP на один уровень (тот самый «1000» с макета)

// ---- СПИСОК УЧЕНИКОВ (таблица рейтинга) ----
export async function loadStudents(): Promise<StudentShortInfo[]> {
  // Три запроса идут одновременно, чтобы страница не ждала друг за другом
  const [studentsRes, resultsRes, bonusRes] = await Promise.all([
    supabase.from('students').select('*'),
    supabase.from('results').select('*'),
    supabase.from('bonus_points').select('*'),
  ]);

  const students = studentsRes.data || [];
  const results = resultsRes.data || [];
  const bonus = bonusRes.data || [];

  return students
    .map(st => {
      // результаты и бонусы этого ученика — по имени
      const myResults = results.filter(r => r.student_name === st.student_name && r.passed);
      const myBonus = bonus.filter(b => b.student_name === st.student_name);

      // рейтинг = очки за зачтённые уроки + баллы за песни от учителя
      const rating =
        myResults.reduce((s, r) => s + (r.score || 0), 0) +
        myBonus.reduce((s, b) => s + (b.points || 0), 0);

      return {
        id: st.id,
        name: st.student_name,
        photoUrl: st.avatar_url || '',
        level: getRank(rating),           // звание: Новичок / Музыкант / Виртуоз / ДЖЕДАЙ
        averageGrade: rating,             // рейтинг — то же число, что и в зелёной полосе карточки
      };
    })
    .sort((a, b) => b.averageGrade - a.averageGrade); // сверху лидеры
}

// ---- КАРТОЧКА УЧЕНИКА (зелёная полоса, темы, пройденные уроки) ----
export async function loadStudent(id: number): Promise<Student | null> {
  const { data: st } = await supabase.from('students').select('*').eq('id', id).single();
  if (!st) return null;

  const [lessonsRes, resultsRes, bonusRes] = await Promise.all([
    supabase.from('lessons').select('*'),
    supabase.from('results').select('*').eq('student_name', st.student_name),
    supabase.from('bonus_points').select('*').eq('student_name', st.student_name),
  ]);

  const lessons = lessonsRes.data || [];
  const results = resultsRes.data || [];
  const bonus = bonusRes.data || [];

  // Ключ — lesson_id (уникален), а не lesson_number
  // (номер урока повторяется в каждой теме, по нему прогресс врёт бы)
  const passedIds = new Set(results.filter(r => r.passed).map(r => r.lesson_id));

  const rating =
    results.filter(r => r.passed).reduce((s, r) => s + (r.score || 0), 0) +
    bonus.reduce((s, b) => s + (b.points || 0), 0);

  // Прогресс по темам — то, что на макете «Прохождение / LvL»
  const topicNames = [...new Set(lessons.map(l => l.topic_group).filter(Boolean))];
  const grades: Grade[] = topicNames.map(topic => {
    const topicLessons = lessons.filter(l => l.topic_group === topic);
    const passedCount = topicLessons.filter(l => passedIds.has(l.id)).length;
    return {
      subject: topic,
      grade: passedCount,
      progress: topicLessons.length
        ? Math.round((passedCount / topicLessons.length) * 100)
        : 0,
      imgProgress: topicLessons[0]?.img_progress
        ? `images/${topicLessons[0].img_progress}`
        : 'images/progress.jpg',
      imgShadow: topicLessons[0]?.img_shadow
        ? `images/${topicLessons[0].img_shadow}`
        : 'images/progress-shadow.jpg',
    };
  });

  const completedLessons = results
    .filter(r => r.passed)
    .map(r => {
      const lesson = lessons.find(l => l.id === r.lesson_id);
      return {
        subject: lesson?.topic_group || '',
        lessonName: lesson?.title || 'Урок ' + r.lesson_number,
        date: new Date(r.created_at).toLocaleDateString('ru-RU'),
        grade: r.total ? Math.round((r.score / r.total) * 5) : null,
      };
    });

  return {
    id: st.id,
    name: st.student_name,
    photoUrl: st.avatar_url || '',
    level: getRank(rating),
    averageGrade: rating,
    grades,
    completedLessons,
  };
}

// ---- УРОКИ И КРУЖКИ ----
export interface TestQuestion {
  text: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface Lesson {
  id: string;
  topicId: string;
  number: number;
  title: string;
  imageSrc: string;
  videoUrl?: string;
  theoryText?: string;
  questions: {
    text: string;
    options: string[];
    correctAnswerIndex: number;
  }[];
}

// Загрузка урока с вопросами теста из базы
export async function loadLessonWithTest(topic: string, lessonNumber: number) {
  const { data: lesson, error: lessonError } = await supabase
    .from('lessons')
    .select('*')
    .eq('topic_group', topic)
    .eq('lesson_number', lessonNumber)
    .single();

  if (lessonError || !lesson) {
    console.error('Урок не найден:', lessonError);
    return null;
  }

  const { data: questions, error: qError } = await supabase
    .from('test_questions')
    .select('*')
    .eq('topic_group', topic)
    .eq('lesson_number', lessonNumber);

  if (qError) console.error('Вопросы не найдены:', qError);

  return {
    id: lesson.id,
    lesson_number: lesson.lesson_number,
    title: lesson.title,
    topic_group: lesson.topic_group,
    img_progress: lesson.img_progress,
    img_shadow: lesson.img_shadow,
    videoUrl: lesson.video_url,
    theoryText: lesson.theory_text,
    imageSrc: lesson.lesson_image,
    questions: (questions || []).map(q => ({
      text: q.question,
      options: q.options as string[],
      correctAnswerIndex: q.correct_index,
    })),
  };
}