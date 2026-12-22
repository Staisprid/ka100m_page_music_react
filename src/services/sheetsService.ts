
// import { supabase } from '../lib/supabaseClient';
// import type { Student, StudentShortInfo, Grade } from '../types/student';
// // Страховка: если лист недоступен — показываем старые данные из Supabase
// import {
//   loadStudents as loadStudentsFromDb,
//   loadStudent as loadStudentFromDb,
// } from '../types/dataService';

// // --- КОНФИГУРАЦИЯ ---
// const SHEET_CSV_URL =
//   'https://docs.google.com/spreadsheets/d/e/2PACX-1vTGjiePmw4I2LBNPVU7u5P2YUMENCq7hrNBv-633h_6iJvQX788XvkOYKMP6rF8iSH6VmZpTVkL08Vv/pub?gid=386956936&single=true&output=csv';

// // Ключ — название темы в базе (topic_group), значение — колонка в Google Sheets
// const TOPIC_MAP: Record<string, string> = {
//   'Основы': 'основы',
//   'АЗУ': 'азу',
//   'Практика': 'ритмика', // в базе тема называется «Практика», в листе — колонка «ритмика»
//   'Теория': 'теория',
//   'Техника': 'техника',
//   'Импровизация': 'импровизация',
// };

// // --- ТИПЫ ---
// interface StudentRow {
//   id: number;
//   student_name: string;
//   avatar_url: string | null;
// }

// interface LessonRow {
//   id: string;
//   topic_group: string | null;
//   lesson_number: number | null;
//   title: string | null;
//   img_progress: string | null;
//   img_shadow: string | null;
// }

// interface ResultRow {
//   score: number | null;
//   total: number | null;
//   lesson_id: string;
//   lesson_number: number | null;
//   passed: boolean;
//   created_at: string;
// }

// interface SheetData {
//   headers: string[];
//   rows: string[][];
// }

// // --- ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ---

// function toNumber(value: string | undefined): number {
//   if (!value) return 0;
//   const clean = value.trim().replace(/\s/g, '').replace(',', '.');
//   const num = Number(clean);
//   return isNaN(num) ? 0 : num;
// }

// function parseCSV(text: string): string[][] {
//   const rows: string[][] = [];
//   let row: string[] = [];
//   let field = '';
//   let inQuotes = false;

//   for (let i = 0; i < text.length; i++) {
//     const ch = text[i];
//     if (inQuotes) {
//       if (ch === '"') {
//         if (text[i + 1] === '"') {
//           field += '"';
//           i++;
//         } else {
//           inQuotes = false;
//         }
//       } else {
//         field += ch;
//       }
//     } else {
//       if (ch === '"') {
//         inQuotes = true;
//       } else if (ch === ',' || ch === ';') {
//         row.push(field);
//         field = '';
//       } else if (ch === '\n') {
//         row.push(field);
//         rows.push(row);
//         row = [];
//         field = '';
//       } else if (ch !== '\r') {
//         field += ch;
//       }
//     }
//   }
//   if (field !== '' || row.length) {
//     row.push(field);
//     rows.push(row);
//   }
//   return rows;
// }

// function findColumnIndex(headers: string[], targetName: string): number {
//   const normalizedTarget = targetName.trim().toLowerCase();

//   for (let i = 0; i < headers.length; i++) {
//     const h = headers[i]?.trim().toLowerCase();
//     if (h === normalizedTarget) return i;
//   }
//   for (let i = 0; i < headers.length; i++) {
//     const h = headers[i]?.trim().toLowerCase();
//     if (h && h.includes(normalizedTarget)) return i;
//   }
//   return -1;
// }

// // Нормализация имени: пробелы (включая неразрывные), нижний регистр
// function normalizeName(s: string): string {
//   return s.replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
// }

// const getRank = (rating: number): string => {
//   if (rating >= 1000) return 'ДЖЕДАЙ';
//   if (rating >= 300) return 'Виртуоз';
//   if (rating >= 100) return 'Музыкант';
//   return 'Новичок';
// };

// // --- ЗАГРУЗКА ЛИСТА ---

// export async function fetchSheetData(): Promise<SheetData | null> {
//   try {
//     const res = await fetch(SHEET_CSV_URL + '&t=' + Date.now(), { cache: 'no-store' });
//     if (!res.ok) {
//       console.error('Ошибка загрузки листа:', res.status);
//       return null;
//     }
//     const text = await res.text();
//     const table = parseCSV(text);
//     if (!table.length) return null;

//     // Ищем строку с заголовками: в ней должно быть слово «фио»
//     const headerIndex = table.findIndex((r) =>
//       r.some((c) => c.trim().toLowerCase().includes('фио'))
//     );
//     if (headerIndex === -1) {
//       console.error('Не нашлась строка заголовков с колонкой ФИО');
//       return null;
//     }

//     // Строки данных — всё после заголовков, пустые выбрасываем
//     const rows = table
//       .slice(headerIndex + 1)
//       .filter((r) => r.some((c) => c.trim() !== ''));

//     return { headers: table[headerIndex], rows: rows };
//   } catch (e) {
//     console.error('Не удалось прочитать таблицу рейтинга:', e);
//     return null;
//   }
// }

// // --- БОНУСЫ ЗА ТЕСТЫ ---

// export async function loadBonusForTopic(
//   studentName: string,
//   topicGroup: string
// ): Promise<number> {
//   const { data: enabledLessons } = await supabase
//     .from('lesson_settings')
//     .select('lesson_id')
//     .eq('auto_bonus', true);

//   if (!enabledLessons || enabledLessons.length === 0) return 0;
//   const enabledIds: string[] = enabledLessons.map((l) => l.lesson_id);

//   const { data: results } = await supabase
//     .from('results')
//     .select('score, lesson_id')
//     .eq('student_name', studentName)
//     .eq('passed', true)
//     .in('lesson_id', enabledIds);

//   if (!results || results.length === 0) return 0;

//   const { data: topicLessons } = await supabase
//     .from('lessons')
//     .select('id')
//     .eq('topic_group', topicGroup);

//   if (!topicLessons || topicLessons.length === 0) return 0;
//   const topicIds = new Set(topicLessons.map((l) => l.id));

//   return results
//     .filter((r) => topicIds.has(r.lesson_id))
//     .reduce((sum, r) => sum + (r.score || 0), 0);
// }

// // --- АВТОСИНХРОНИЗАЦИЯ УЧЕНИКОВ ---

// // Добавляет в Supabase учеников из листа, которых там ещё нет.
// // Старые записи НЕ удаляет: если брат вернёт ученика в лист,
// // его фото и id сразу снова подхватятся.
// async function syncStudentsFromSheet(
//   names: string[],
//   supaStudents: StudentRow[]
// ): Promise<StudentRow[]> {
//   const known = new Set(supaStudents.map((s) => normalizeName(s.student_name)));
//   const missing = names.filter((n) => n && !known.has(normalizeName(n)));

//   if (missing.length === 0) return supaStudents;

//   const { data: inserted, error } = await supabase
//     .from('students')
//     .insert(
//       missing.map((n) => {
//         // Разбиваем имя на слова: "Тимофей Тапилин" -> ["Тимофей", "Тапилин"]
//         const parts = n.trim().toLowerCase().split(/\s+/);

//         // Если имя состоит из одного слова (редкий случай), дублируем его для формата
//         const lastName = parts.length > 1 ? parts[parts.length - 1] : parts[0];
//         const firstName = parts[0];

//         // Формируем код строго по шаблону: фамилия-имя-mxxe2nal
//         // Пример: тапилин-тимофей-mxxe2nal
//         const studentCode = `${lastName}-${firstName}-mxxe2nal`;

//         return {
//           student_name: n,
//           student_code: studentCode,
//         };
//       })
//     )
//     .select();

//   if (error) {
//     console.warn('Не удалось добавить новых учеников в Supabase:', error.message);
//     return supaStudents;
//   }

//   return [...supaStudents, ...(inserted as StudentRow[])];
// }
// // --- ТАБЛИЦА РЕЙТИНГА ---
// // Синхронизация по требованию: добавляет новеньких из листа в Supabase.
// // Вызывается из кабинета учителя при каждой загрузке.
// export async function syncNewStudentsFromSheet(): Promise<void> {
//   const sheetData = await fetchSheetData();
//   if (!sheetData) {
//     console.warn('Лист недоступен — синхронизация пропущена');
//     return;
//   }

//   const nameCol = findColumnIndex(sheetData.headers, 'ФИО');
//   if (nameCol === -1) {
//     console.error('Не найдена колонка ФИО:', sheetData.headers);
//     return;
//   }

//   const names = [
//     ...new Set(
//       sheetData.rows
//         .map((r) => (r[nameCol] || '').trim())
//         .filter((n) => n !== '')
//     ),
//   ];

//   const { data: supaStudents } = await supabase
//     .from('students')
//     .select('id, student_name');

//   await syncStudentsFromSheet(
//     names,
//     (supaStudents as StudentRow[]) || []
//   );
// }

// export async function loadRankingTable(): Promise<StudentShortInfo[]> {
//   const [sheetData, studentsRes] = await Promise.all([
//     fetchSheetData(),
//     supabase.from('students').select('*'),
//   ]);

//   if (!sheetData) {
//     console.warn('Лист недоступен, показываем данные из Supabase');
//     return loadStudentsFromDb();
//   }

//   let supaStudents: StudentRow[] = (studentsRes.data as StudentRow[]) || [];
//   const { headers, rows } = sheetData;
//   const nameCol = findColumnIndex(headers, 'ФИО');
//   const ratingCol = findColumnIndex(headers, 'РЕЙТИНГ');

//   if (nameCol === -1 || ratingCol === -1) {
//     console.error('Не найдены колонки ФИО или РЕЙТИНГ:', headers);
//     return [];
//   }

//   // Имена из листа (без пустых строк)
//    const names = [...new Set(
//     rows
//       .map((r) => (r[nameCol] || '').trim())
//       .filter((n) => n !== '')
//   )];

//   // Новенькие из листа автоматически попадают в Supabase
//   supaStudents = await syncStudentsFromSheet(names, supaStudents);

//   const result: StudentShortInfo[] = names.map((name) => {
//     const row = rows.find(
//       (r) => normalizeName(r[nameCol] || '') === normalizeName(name)
//     );
//     const supa = supaStudents.find(
//       (s) => normalizeName(s.student_name) === normalizeName(name)
//     );
//     const rating = row ? toNumber(row[ratingCol]) : 0;

//     return {
//       id: supa?.id ?? 0,
//       name: name,
//       photoUrl: supa?.avatar_url || '',
//       level: getRank(rating),
//       averageGrade: rating,
//     };
//   });

//   result.sort((a, b) => b.averageGrade - a.averageGrade);
//   return result;
// }

// // --- КАРТОЧКА УЧЕНИКА ---

// export async function loadStudentCardData(studentId: number): Promise<Student | null> {
//   const { data: student } = await supabase
//     .from('students')
//     .select('*')
//     .eq('id', studentId)
//     .single();

//   if (!student) return null;

//   const [sheetData, resultsRes, lessonsRes] = await Promise.all([
//     fetchSheetData(),
//     supabase.from('results').select('*').eq('student_name', student.student_name),
//     supabase.from('lessons').select('*'),
//   ]);

//   const allResults: ResultRow[] = (resultsRes.data as ResultRow[]) || [];
//   const allLessons: LessonRow[] = (lessonsRes.data as LessonRow[]) || [];

//   if (!sheetData) {
//     console.warn('Лист недоступен, показываем карточку из Supabase');
//     return loadStudentFromDb(studentId);
//   }

//   const { headers, rows } = sheetData;
//   const nameCol = findColumnIndex(headers, 'ФИО');
//   if (nameCol === -1) {
//     console.error('Не найдена колонка ФИО:', headers);
//     return loadStudentFromDb(studentId);
//   }

//   const row = rows.find(
//     (r) => normalizeName(r[nameCol] || '') === normalizeName(student.student_name)
//   );
//   if (!row) {
//     console.warn('Ученик не найден в листе:', student.student_name);
//     return loadStudentFromDb(studentId);
//   }

//   const uniqueTopics = [
//     ...new Set(allLessons.map((l) => l.topic_group).filter((t): t is string => Boolean(t))),
//   ];

//   const grades: Grade[] = [];
//   let totalBonus = 0;

//   for (const topic of uniqueTopics) {
//     const sheetColName = TOPIC_MAP[topic];
//     if (!sheetColName) continue;

//     const colIndex = findColumnIndex(headers, sheetColName);

//     let baseScore = 0;
//     if (colIndex !== -1) {
//       baseScore = toNumber(row[colIndex]);
//     } else {
//       console.warn('Колонка для темы "' + topic + '" не найдена в листе.');
//     }

//     const bonusScore = await loadBonusForTopic(student.student_name, topic);
//     totalBonus += bonusScore;
//     const finalScore = baseScore + bonusScore;

//     // Прогресс: если в листе есть колонка «Прогресс: <тема>» — из листа,
//     // иначе — доля пройденных уроков этой темы из Supabase
//     const progressColIndex = findColumnIndex(headers, 'Прогресс: ' + topic);
//     const topicLessons = allLessons.filter((l) => l.topic_group === topic);
//     const passedCount = topicLessons.filter((l) =>
//       allResults.some((r) => r.passed && r.lesson_id === l.id)
//     ).length;

//     const progress =
//       progressColIndex !== -1
//         ? Math.min(100, toNumber(row[progressColIndex]))
//         : topicLessons.length
//           ? Math.round((passedCount / topicLessons.length) * 100)
//           : 0;

//     grades.push({
//       subject: topic,
//       grade: finalScore, // число над гитарой
//       progress: progress,
//       imgProgress: topicLessons[0]?.img_progress
//         ? 'images/' + topicLessons[0].img_progress
//         : 'images/progress.jpg',
//       imgShadow: topicLessons[0]?.img_shadow
//         ? 'images/' + topicLessons[0].img_shadow
//         : 'images/progress-shadow.jpg',
//     });
//   }

//   // Общий рейтинг для зелёной полосы: колонка «рейтинг» из листа + бонусы за тесты
//   const ratingColIndex = findColumnIndex(headers, 'РЕЙТИНГ');
//   const sheetTotalRating = ratingColIndex !== -1 ? toNumber(row[ratingColIndex]) : 0;
//   const totalRating = sheetTotalRating + totalBonus;

//   const completedLessons = allResults
//     .filter((r) => r.passed)
//     .map((r) => {
//       const lesson = allLessons.find((l) => l.id === r.lesson_id);
//       return {
//         subject: lesson?.topic_group || '',
//         lessonName: lesson?.title || 'Урок ' + (r.lesson_number ?? ''),
//         date: new Date(r.created_at).toLocaleDateString('ru-RU'),
//         grade: r.total ? Math.round(((r.score || 0) / r.total) * 5) : null,
//       };
//     });

//   return {
//     id: student.id,
//     name: student.student_name,
//     photoUrl: student.avatar_url || '',
//     level: getRank(totalRating),
//     averageGrade: totalRating, // зелёная полоса (УРОК x/1000)
//     grades: grades,
//     completedLessons: completedLessons,
//   };
// }

import { supabase } from '../lib/supabaseClient';
import type { Student, StudentShortInfo, Grade } from '../types/student';
// Страховка: если лист недоступен — показываем старые данные из Supabase
import {
  loadStudents as loadStudentsFromDb,
  loadStudent as loadStudentFromDb,
} from '../types/dataService';

// --- КОНФИГУРАЦИЯ ---
const SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTGjiePmw4I2LBNPVU7u5P2YUMENCq7hrNBv-633h_6iJvQX788XvkOYKMP6rF8iSH6VmZpTVkL08Vv/pub?gid=386956936&single=true&output=csv';

// Ключ — название темы в базе (topic_group), значение — колонка в Google Sheets
const TOPIC_MAP: Record<string, string> = {
  'Основы': 'основы',
  'АЗУ': 'азу',
  'Практика': 'ритмика', // в базе тема называется «Практика», в листе — колонка «ритмика»
  'Теория': 'теория',
  'Техника': 'техника',
  'Импровизация': 'импровизация',
};

// --- ТИПЫ ---
interface StudentRow {
  id: number;
  student_name: string;
  avatar_url: string | null;
}

interface LessonRow {
  id: string;
  topic_group: string | null;
  lesson_number: number | null;
  title: string | null;
  img_progress: string | null;
  img_shadow: string | null;
}

interface ResultRow {
  score: number | null;
  total: number | null;
  lesson_id: string;
  lesson_number: number | null;
  passed: boolean;
  created_at: string;
}

interface SheetData {
  headers: string[];
  rows: string[][];
}

// --- ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ---

function toNumber(value: string | undefined): number {
  if (!value) return 0;
  const clean = value.trim().replace(/\s/g, '').replace(',', '.');
  const num = Number(clean);
  return isNaN(num) ? 0 : num;
}

function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',' || ch === ';') {
        row.push(field);
        field = '';
      } else if (ch === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else if (ch !== '\r') {
        field += ch;
      }
    }
  }
  if (field !== '' || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function findColumnIndex(headers: string[], targetName: string): number {
  const normalizedTarget = targetName.trim().toLowerCase();

  for (let i = 0; i < headers.length; i++) {
    const h = headers[i]?.trim().toLowerCase();
    if (h === normalizedTarget) return i;
  }
  for (let i = 0; i < headers.length; i++) {
    const h = headers[i]?.trim().toLowerCase();
    if (h && h.includes(normalizedTarget)) return i;
  }
  return -1;
}

// Нормализация имени: пробелы (включая неразрывные), нижний регистр
export function normalizeName(s: string): string {
  return s.replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
}

const getRank = (rating: number): string => {
  if (rating >= 1000) return 'ДЖЕДАЙ';
  if (rating >= 300) return 'Виртуоз';
  if (rating >= 100) return 'Музыкант';
  return 'Новичок';
};

// --- ЗАГРУЗКА ЛИСТА ---

export async function fetchSheetData(): Promise<SheetData | null> {
  try {
    const res = await fetch(SHEET_CSV_URL + '&t=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) {
      console.error('Ошибка загрузки листа:', res.status);
      return null;
    }
    const text = await res.text();
    const table = parseCSV(text);
    if (!table.length) return null;

    // Ищем строку с заголовками: в ней должно быть слово «фио»
    const headerIndex = table.findIndex((r) =>
      r.some((c) => c.trim().toLowerCase().includes('фио'))
    );
    if (headerIndex === -1) {
      console.error('Не нашлась строка заголовков с колонкой ФИО');
      return null;
    }

    // Строки данных — всё после заголовков, пустые выбрасываем
    const rows = table
      .slice(headerIndex + 1)
      .filter((r) => r.some((c) => c.trim() !== ''));

    return { headers: table[headerIndex], rows: rows };
  } catch (e) {
    console.error('Не удалось прочитать таблицу рейтинга:', e);
    return null;
  }
}

// --- БОНУСЫ ЗА ТЕСТЫ ---

export async function loadBonusForTopic(
  studentName: string,
  topicGroup: string
): Promise<number> {
  const { data: enabledLessons } = await supabase
    .from('lesson_settings')
    .select('lesson_id')
    .eq('auto_bonus', true);

  if (!enabledLessons || enabledLessons.length === 0) return 0;
  const enabledIds: string[] = enabledLessons.map((l) => l.lesson_id);

  const { data: results } = await supabase
    .from('results')
    .select('score, lesson_id')
    .eq('student_name', studentName)
    .eq('passed', true)
    .in('lesson_id', enabledIds);

  if (!results || results.length === 0) return 0;

  const { data: topicLessons } = await supabase
    .from('lessons')
    .select('id')
    .eq('topic_group', topicGroup);

  if (!topicLessons || topicLessons.length === 0) return 0;
  const topicIds = new Set(topicLessons.map((l) => l.id));

  return results
    .filter((r) => topicIds.has(r.lesson_id))
    .reduce((sum, r) => sum + (r.score || 0), 0);
}

// --- ЕДИНЫЙ РЕЙТИНГ ДЛЯ КАБИНЕТА ---

// Рейтинг = колонка «РЕЙТИНГ» из листа + бонусы за тесты (как на карточке ученика).
// Ключ карты — нормализованное имя ученика.
// Если лист недоступен — считаем как раньше: сумма баллов пройденных тестов.
export async function loadTeacherRatings(): Promise<Map<string, number>> {
  const [sheetData, enabledRes, resultsRes] = await Promise.all([
    fetchSheetData(),
    supabase.from('lesson_settings').select('lesson_id').eq('auto_bonus', true),
    supabase.from('results').select('student_name, score, passed, lesson_id'),
  ]);

  const enabledIds = new Set(
    (enabledRes.data || []).map((l: { lesson_id: string }) => l.lesson_id)
  );

  // Бонусы за тесты: сумма баллов за пройденные уроки с включённым бонусом
  const bonus = new Map<string, number>();
  // Запасная метрика (сумма всех пройденных тестов) — на случай, если лист недоступен
  const resultsSum = new Map<string, number>();

  for (const r of (resultsRes.data || []) as {
    student_name: string;
    score: number | null;
    passed: boolean;
    lesson_id: string;
  }[]) {
    if (!r.passed) continue;
    const key = normalizeName(r.student_name);
    resultsSum.set(key, (resultsSum.get(key) || 0) + (r.score || 0));
    if (enabledIds.has(r.lesson_id)) {
      bonus.set(key, (bonus.get(key) || 0) + (r.score || 0));
    }
  }

  const ratings = new Map<string, number>();

  if (!sheetData) {
    console.warn('Лист недоступен — рейтинг в кабинете считается по результатам');
    for (const [key, sum] of resultsSum) ratings.set(key, sum);
    return ratings;
  }

  const nameCol = findColumnIndex(sheetData.headers, 'ФИО');
  const ratingCol = findColumnIndex(sheetData.headers, 'РЕЙТИНГ');
  if (nameCol === -1 || ratingCol === -1) {
    console.error('Не найдены колонки ФИО или РЕЙТИНГ:', sheetData.headers);
    for (const [key, sum] of resultsSum) ratings.set(key, sum);
    return ratings;
  }

  for (const row of sheetData.rows) {
    const name = (row[nameCol] || '').trim();
    if (!name) continue;
    const key = normalizeName(name);
    ratings.set(
      key,
      toNumber(row[ratingCol]) + (bonus.get(key) || 0)
    );
  }

  return ratings;
}

// --- АВТОСИНХРОНИЗАЦИЯ УЧЕНИКОВ ---

// Синхронизация по требованию: добавляет новеньких из листа в Supabase.
// Вызывается из кабинета учителя при каждой загрузке.
export async function syncNewStudentsFromSheet(): Promise<void> {
  const sheetData = await fetchSheetData();
  if (!sheetData) {
    console.warn('Лист недоступен — синхронизация пропущена');
    return;
  }

  const nameCol = findColumnIndex(sheetData.headers, 'ФИО');
  if (nameCol === -1) {
    console.error('Не найдена колонка ФИО:', sheetData.headers);
    return;
  }

  const names = [
    ...new Set(
      sheetData.rows
        .map((r) => (r[nameCol] || '').trim())
        .filter((n) => n !== '')
    ),
  ];

  const { data: supaStudents } = await supabase
    .from('students')
    .select('id, student_name');

  await syncStudentsFromSheet(names, (supaStudents as StudentRow[]) || []);
}

// Добавляет в Supabase учеников из листа, которых там ещё нет.
// Старые записи НЕ удаляет: если брат вернёт ученика в лист,
// его фото и id сразу снова подхватятся.
async function syncStudentsFromSheet(
  names: string[],
  supaStudents: StudentRow[]
): Promise<StudentRow[]> {
  const known = new Set(supaStudents.map((s) => normalizeName(s.student_name)));
  const missing = names.filter((n) => n && !known.has(normalizeName(n)));

  if (missing.length === 0) return supaStudents;

  const { data: inserted, error } = await supabase
    .from('students')
    .insert(
      missing.map((n) => {
        // Разбиваем имя на слова: "Тимофей Тапилин" -> ["Тимофей", "Тапилин"]
        const parts = n.trim().toLowerCase().split(/\s+/);

        // Если имя состоит из одного слова (редкий случай), дублируем его для формата
        const lastName = parts.length > 1 ? parts[parts.length - 1] : parts[0];
        const firstName = parts[0];

        // Формируем код строго по шаблону: фамилия-имя-mxxe2nal
        // Пример: тапилин-тимофей-mxxe2nal
        const studentCode = `${lastName}-${firstName}-mxxe2nal`;

        return {
          student_name: n,
          student_code: studentCode,
        };
      })
    )
    .select();

  if (error) {
    console.warn('Не удалось добавить новых учеников в Supabase:', error.message);
    return supaStudents;
  }

  return [...supaStudents, ...(inserted as StudentRow[])];
}

// --- ТАБЛИЦА РЕЙТИНГА ---

export async function loadRankingTable(): Promise<StudentShortInfo[]> {
  const [sheetData, studentsRes] = await Promise.all([
    fetchSheetData(),
    supabase.from('students').select('*'),
  ]);

  if (!sheetData) {
    console.warn('Лист недоступен, показываем данные из Supabase');
    return loadStudentsFromDb();
  }

  let supaStudents: StudentRow[] = (studentsRes.data as StudentRow[]) || [];
  const { headers, rows } = sheetData;
  const nameCol = findColumnIndex(headers, 'ФИО');
  const ratingCol = findColumnIndex(headers, 'РЕЙТИНГ');

  if (nameCol === -1 || ratingCol === -1) {
    console.error('Не найдены колонки ФИО или РЕЙТИНГ:', headers);
    return [];
  }

  // Имена из листа (без пустых строк)
  const names = [...new Set(
    rows
      .map((r) => (r[nameCol] || '').trim())
      .filter((n) => n !== '')
  )];

  // Новенькие из листа автоматически попадают в Supabase
  supaStudents = await syncStudentsFromSheet(names, supaStudents);

  const result: StudentShortInfo[] = names.map((name) => {
    const row = rows.find(
      (r) => normalizeName(r[nameCol] || '') === normalizeName(name)
    );
    const supa = supaStudents.find(
      (s) => normalizeName(s.student_name) === normalizeName(name)
    );
    const rating = row ? toNumber(row[ratingCol]) : 0;

    return {
      id: supa?.id ?? 0,
      name: name,
      photoUrl: supa?.avatar_url || '',
      level: getRank(rating),
      averageGrade: rating,
    };
  });

  result.sort((a, b) => b.averageGrade - a.averageGrade);
  return result;
}

// --- КАРТОЧКА УЧЕНИКА ---

export async function loadStudentCardData(studentId: number): Promise<Student | null> {
  const { data: student } = await supabase
    .from('students')
    .select('*')
    .eq('id', studentId)
    .single();

  if (!student) return null;

  const [sheetData, resultsRes, lessonsRes] = await Promise.all([
    fetchSheetData(),
    supabase.from('results').select('*').eq('student_name', student.student_name),
    supabase.from('lessons').select('*'),
  ]);

  const allResults: ResultRow[] = (resultsRes.data as ResultRow[]) || [];
  const allLessons: LessonRow[] = (lessonsRes.data as LessonRow[]) || [];

  if (!sheetData) {
    console.warn('Лист недоступен, показываем карточку из Supabase');
    return loadStudentFromDb(studentId);
  }

  const { headers, rows } = sheetData;
  const nameCol = findColumnIndex(headers, 'ФИО');
  if (nameCol === -1) {
    console.error('Не найдена колонка ФИО:', headers);
    return loadStudentFromDb(studentId);
  }

  const row = rows.find(
    (r) => normalizeName(r[nameCol] || '') === normalizeName(student.student_name)
  );
  if (!row) {
    console.warn('Ученик не найден в листе:', student.student_name);
    return loadStudentFromDb(studentId);
  }

  const uniqueTopics = [
    ...new Set(allLessons.map((l) => l.topic_group).filter((t): t is string => Boolean(t))),
  ];

  const grades: Grade[] = [];
  let totalBonus = 0;

  for (const topic of uniqueTopics) {
    const sheetColName = TOPIC_MAP[topic];
    if (!sheetColName) continue;

    const colIndex = findColumnIndex(headers, sheetColName);

    let baseScore = 0;
    if (colIndex !== -1) {
      baseScore = toNumber(row[colIndex]);
    } else {
      console.warn('Колонка для темы "' + topic + '" не найдена в листе.');
    }

    const bonusScore = await loadBonusForTopic(student.student_name, topic);
    totalBonus += bonusScore;
    const finalScore = baseScore + bonusScore;

    // Прогресс: если в листе есть колонка «Прогресс: <тема>» — из листа,
    // иначе — доля пройденных уроков этой темы из Supabase
    const progressColIndex = findColumnIndex(headers, 'Прогресс: ' + topic);
    const topicLessons = allLessons.filter((l) => l.topic_group === topic);
    const passedCount = topicLessons.filter((l) =>
      allResults.some((r) => r.passed && r.lesson_id === l.id)
    ).length;

    const progress =
      progressColIndex !== -1
        ? Math.min(100, toNumber(row[progressColIndex]))
        : topicLessons.length
          ? Math.round((passedCount / topicLessons.length) * 100)
          : 0;

    grades.push({
      subject: topic,
      grade: finalScore, // число над гитарой
      progress: progress,
      imgProgress: topicLessons[0]?.img_progress
        ? 'images/' + topicLessons[0].img_progress
        : 'images/progress.jpg',
      imgShadow: topicLessons[0]?.img_shadow
        ? 'images/' + topicLessons[0].img_shadow
        : 'images/progress-shadow.jpg',
    });
  }

  // Общий рейтинг для зелёной полосы: колонка «рейтинг» из листа + бонусы за тесты
  const ratingColIndex = findColumnIndex(headers, 'РЕЙТИНГ');
  const sheetTotalRating = ratingColIndex !== -1 ? toNumber(row[ratingColIndex]) : 0;
  const totalRating = sheetTotalRating + totalBonus;

  const completedLessons = allResults
    .filter((r) => r.passed)
    .map((r) => {
      const lesson = allLessons.find((l) => l.id === r.lesson_id);
      return {
        subject: lesson?.topic_group || '',
        lessonName: lesson?.title || 'Урок ' + (r.lesson_number ?? ''),
        date: new Date(r.created_at).toLocaleDateString('ru-RU'),
        grade: r.total ? Math.round(((r.score || 0) / r.total) * 5) : null,
      };
    });

  return {
    id: student.id,
    name: student.student_name,
    photoUrl: student.avatar_url || '',
    level: getRank(totalRating),
    averageGrade: totalRating, // зелёная полоса (УРОК x/1000)
    grades: grades,
    completedLessons: completedLessons,
  };
}