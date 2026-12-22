// import { useEffect, useState } from 'react';
// import { supabase } from '../lib/supabaseClient';

// type TeacherRow = {
//   id: number;
//   student_code: string;
//   student_name: string;
//   avatar_url: string | null;
//   full_access: boolean;
//   rating: number;
//   lessonsPassed: number;
//   lastActivity: string | null;
// };

// export default function TeacherCabinet() {
//   const [rows, setRows] = useState<TeacherRow[]>([]);
//   const [newName, setNewName] = useState('');
//   const [newCode, setNewCode] = useState<string | null>(null);
//   const [loading, setLoading] = useState(true);

//   // Загрузка данных — используется и эффектом, и кнопкой «Добавить»
//   const load = async () => {
//     const { data, error } = await supabase
//       .from('students')
//       .select(`
//         id, student_code, student_name, avatar_url, full_access,
//         lesson_results ( score, is_passed, created_at )
//       `)
//       .order('student_name');

//     if (error) {
//       console.error(error);
//       setLoading(false);
//       return;
//     }

//     setRows((data || []).map(s => {
//       const passed = (s.lesson_results || []).filter(r => r.is_passed);
//       return {
//         id: s.id,
//         student_code: s.student_code,
//         student_name: s.student_name,
//         avatar_url: s.avatar_url,
//         full_access: s.full_access,
//         rating: passed.reduce((sum, r) => sum + (r.score || 0), 0),
//         lessonsPassed: passed.length,
//         lastActivity: passed.length
//           ? passed.map(r => r.created_at).sort().pop() ?? null
//           : null,
//       };
//     }));
//     setLoading(false);
//   };

//   // Первая загрузка при открытии страницы
//   useEffect(() => {
//     let alive = true; // если страницу закрыли до ответа — ответ игнорируем

//     (async () => {
//       const { data, error } = await supabase
//         .from('students')
//         .select(`
//           id, student_code, student_name, avatar_url, full_access,
//           lesson_results ( score, is_passed, created_at )
//         `)
//         .order('student_name');

//       if (!alive) return;

//       if (error) {
//         console.error(error);
//         setLoading(false);
//         return;
//       }

//       setRows((data || []).map(s => {
//         const passed = (s.lesson_results || []).filter(r => r.is_passed);
//         return {
//           id: s.id,
//           student_code: s.student_code,
//           student_name: s.student_name,
//           avatar_url: s.avatar_url,
//           full_access: s.full_access,
//           rating: passed.reduce((sum, r) => sum + (r.score || 0), 0),
//           lessonsPassed: passed.length,
//           lastActivity: passed.length
//             ? passed.map(r => r.created_at).sort().pop() ?? null
//             : null,
//         };
//       }));
//       setLoading(false);
//     })();

//     return () => { alive = false; };
//   }, []);

//   // Переключить полный доступ ученику
//   const toggleFullAccess = async (row: TeacherRow) => {
//     const { error } = await supabase
//       .from('students')
//       .update({ full_access: !row.full_access })
//       .eq('id', row.id);

//     if (!error) {
//       setRows(prev => prev.map(r =>
//         r.id === row.id ? { ...r, full_access: !row.full_access } : r));
//     } else {
//       console.error('Не удалось изменить доступ:', error);
//     }
//   };

//   // Добавить нового ученика
//   const addStudent = async () => {
//     const name = newName.trim();
//     if (!name) return;

//     // Код вида ST-4821 — случайный, чтобы не угадывали
//     const code = `ST-${Math.floor(1000 + Math.random() * 9000)}`;

//     const { data, error } = await supabase
//       .from('students')
//       .insert([{ student_code: code, student_name: name }])
//       .select()
//       .single();

//     if (!error && data) {
//       setNewCode(code);
//       setNewName('');
//       load();
//     } else {
//       console.error('Не удалось добавить ученика:', error);
//     }
//   };

//   if (loading) return <p>Загрузка…</p>;

//   const totalPassed = rows.reduce((s, r) => s + r.lessonsPassed, 0);
//   const withFullAccess = rows.filter(r => r.full_access).length;

//   return (
//     <div>
//       <h1>Кабинет учителя</h1>

//       {/* Сводка */}
//       <p>
//         Учеников: {rows.length} · Уроков пройдено: {totalPassed} ·
//         Полный доступ: {withFullAccess}
//       </p>

//       {/* Добавление ученика */}
//       <div>
//         <input
//           value={newName}
//           onChange={e => setNewName(e.target.value)}
//           placeholder="Имя нового ученика"
//         />
//         <button onClick={addStudent}>Добавить</button>
//         {newCode && (
//           <p>
//             Код ученика: <b>{newCode}</b> — передайте его ученику для регистрации
//           </p>
//         )}
//       </div>

//       {/* Таблица учеников */}
//       <table>
//         <thead>
//           <tr>
//             <th>Ученик</th>
//             <th>Код</th>
//             <th>Рейтинг</th>
//             <th>Пройдено уроков</th>
//             <th>Последний тест</th>
//             <th>Полный доступ</th>
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map(r => (
//             <tr key={r.id}>
//               <td>
//                 <img
//                   src={r.avatar_url || '/images/default-avatar.png'}
//                   width={32}
//                   height={32}
//                   style={{ borderRadius: '50%' }}
//                   alt=""
//                 />{' '}
//                 {r.student_name}
//               </td>
//               <td>{r.student_code}</td>
//               <td>{r.rating}</td>
//               <td>{r.lessonsPassed}</td>
//               <td>
//                 {r.lastActivity
//                   ? new Date(r.lastActivity).toLocaleDateString('ru-RU')
//                   : '—'}
//               </td>
//               <td>
//                 <input
//                   type="checkbox"
//                   checked={r.full_access}
//                   onChange={() => toggleFullAccess(r)}
//                 />
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { LessonSettingsPanel } from '../components/LessonSettingsPanel';
import { Toggle } from '../components/Toggle';
// Синхронизация с Google Sheets и единый рейтинг — из файла сервиса
import {
  loadTeacherRatings,
  normalizeName,
  syncNewStudentsFromSheet,
} from '../services/sheetsService';

type TeacherRow = {
  id: number;
  student_code: string;
  student_name: string;
  avatar_url: string | null;
  full_access: boolean;
  rating: number;
  lessonsPassed: number;
  lastActivity: string | null;
};

type StudentFromDb = {
  id: number;
  student_code: string;
  student_name: string;
  avatar_url: string | null;
  full_access: boolean;
  results: { score: number; passed: boolean; created_at: string }[];
};

const NO_TOPIC = 'Без темы';

const C = {
  card: 'rgba(30, 42, 58, 0.6)',
  green: '#4cd990',
  greenBorder: 'rgba(76, 217, 144, 0.3)',
  text: '#dff5e8',
  dim: '#8fa89b',
  violet: '#9c4dcc',
};

export default function TeacherCabinet() {
  const [rows, setRows] = useState<TeacherRow[]>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const [access, setAccess] = useState<Map<number, Set<string>>>(new Map());
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [newName, setNewName] = useState('');
  const [newCode, setNewCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const toRows = (data: StudentFromDb[], ratings: Map<string, number>): TeacherRow[] =>
    data.map(s => {
      const passed = (s.results || []).filter(r => r.passed);
      return {
        id: s.id,
        student_code: s.student_code,
        student_name: s.student_name,
        avatar_url: s.avatar_url,
        full_access: s.full_access,
        // Единый рейтинг: «РЕЙТИНГ» из листа + бонусы (как на карточке ученика)
        rating: ratings.get(normalizeName(s.student_name)) ?? 0,
        lessonsPassed: passed.length,
        lastActivity: passed.length
          ? passed.map(r => r.created_at).sort().pop() ?? null
          : null,
      };
    });

  const load = async () => {
    // Сначала подтягиваем новеньких из Google Sheets
    await syncNewStudentsFromSheet();

    const [ratingsMap, studentsRes, lessonsRes, accessRes] = await Promise.all([
      loadTeacherRatings(),
      supabase
        .from('students')
        .select(
          `id, student_code, student_name, avatar_url, full_access,
           results ( score, passed, created_at )`
        )
        .order('student_name'),
      supabase.from('lessons').select('topic_group'),
      supabase.from('student_topics').select('student_id, topic_group'),
    ]);

    if (studentsRes.error) console.error('students:', studentsRes.error.message);
    if (lessonsRes.error) console.error('lessons:', lessonsRes.error.message);
    if (accessRes.error) console.error('student_topics:', accessRes.error.message);

    if (studentsRes.error || lessonsRes.error || accessRes.error) {
      setLoading(false);
      return;
    }

    const students = (studentsRes.data || []) as StudentFromDb[];
    setRows(toRows(students, ratingsMap));

    // Список тем из базы
    const topicSet = new Set<string>();
    for (const l of (lessonsRes.data || []) as { topic_group: string | null }[]) {
      topicSet.add(l.topic_group || NO_TOPIC);
    }
    const sorted = Array.from(topicSet).sort((a, b) => a.localeCompare(b, 'ru'));
    if (sorted.includes(NO_TOPIC)) {
      sorted.splice(sorted.indexOf(NO_TOPIC), 1);
      sorted.push(NO_TOPIC);
    }
    setTopics(sorted);

    // Доступ по темам
    const map = new Map<number, Set<string>>();
    for (const a of (accessRes.data || []) as {
      student_id: number;
      topic_group: string;
    }[]) {
      const set = map.get(a.student_id) || new Set<string>();
      set.add(a.topic_group);
      map.set(a.student_id, set);
    }
    setAccess(map);
    setLoading(false);
  };

  useEffect(() => {
    // setState внутри load выполняются только после await — асинхронно
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleFullAccess = async (row: TeacherRow) => {
    const { error } = await supabase
      .from('students')
      .update({ full_access: !row.full_access })
      .eq('id', row.id);

    if (error) {
      alert('Не удалось изменить доступ');
      return;
    }
    setRows(prev =>
      prev.map(r =>
        r.id === row.id ? { ...r, full_access: !row.full_access } : r
      )
    );
  };

  const toggleTopicAccess = async (
    studentId: number,
    topic: string,
    value: boolean
  ) => {
    setAccess(prev => {
      const next = new Map(prev);
      const set = new Set(next.get(studentId) || []);
      if (value) {
        set.add(topic);
      } else {
        set.delete(topic);
      }
      next.set(studentId, set);
      return next;
    });

    if (value) {
      const { error } = await supabase
        .from('student_topics')
        .upsert({ student_id: studentId, topic_group: topic });
      if (error) {
        alert('Не удалось сохранить доступ к теме');
        await load();
      }
    } else {
      const { error } = await supabase
        .from('student_topics')
        .delete()
        .eq('student_id', studentId)
        .eq('topic_group', topic);
      if (error) {
        alert('Не удалось сохранить доступ к теме');
        await load();
      }
    }
  };

  const addStudent = async () => {
    const name = newName.trim();
    if (!name) return;

    const code = `ST-${Math.floor(1000 + Math.random() * 9000)}`;

    const { data, error } = await supabase
      .from('students')
      .insert([{ student_code: code, student_name: name }])
      .select()
      .single();

    if (!error && data) {
      setNewCode(code);
      setNewName('');
      await load();
    } else {
      alert('Не удалось добавить ученика');
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', color: '#fff' }}>
        Загрузка…
      </div>
    );
  }

  const totalPassed = rows.reduce((s, r) => s + r.lessonsPassed, 0);
  const withFullAccess = rows.filter(r => r.full_access).length;

  const statCard = (
    label: string,
    value: number,
    bg: string,
    border: string,
    labelColor: string
  ) => (
    <div
      style={{
        background: bg,
        padding: '16px 20px',
        borderRadius: '12px',
        border: `1px solid ${border}`,
      }}
    >
      <div
        style={{
          fontSize: '12px',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          color: labelColor,
          marginBottom: '6px',
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: '26px', fontWeight: 700, color: '#fff' }}>
        {value}
      </div>
    </div>
  );

  return (
    <div
      style={{
        padding: '24px',
        color: '#fff',
        maxWidth: '1400px',
        margin: '0 auto',
      }}
    >
      {/* Заголовок и статистика */}
      <div style={{ marginBottom: '28px' }}>
        <h1
          style={{
            margin: 0,
            fontSize: '32px',
            fontWeight: 700,
            letterSpacing: '-0.5px',
            marginBottom: '6px',
          }}
        >
          Кабинет учителя
        </h1>
        <p style={{ color: C.dim, margin: 0, fontSize: '15px' }}>
          Управление учениками и доступом к урокам
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '14px',
            marginTop: '22px',
          }}
        >
          {statCard(
            'Всего учеников',
            rows.length,
            'rgba(76, 217, 144, 0.08)',
            C.greenBorder,
            C.green
          )}
          {statCard(
            'Полный доступ',
            withFullAccess,
            'rgba(156, 77, 204, 0.1)',
            'rgba(156, 77, 204, 0.3)',
            '#b366e6'
          )}
          {statCard(
            'Пройдено уроков',
            totalPassed,
            'rgba(255, 140, 0, 0.08)',
            'rgba(255, 140, 0, 0.25)',
            '#ffab4d'
          )}
        </div>
      </div>

      {/* Форма добавления */}
      <div
        style={{
          background: 'rgba(255,255,255,0.03)',
          padding: '18px 20px',
          borderRadius: '16px',
          marginBottom: '24px',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          <input
            type="text"
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addStudent()}
            placeholder="Имя нового ученика"
            style={{
              flex: 1,
              minWidth: '250px',
              padding: '12px 16px',
              borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.12)',
              backgroundColor: 'rgba(0,0,0,0.35)',
              color: '#fff',
              fontSize: '15px',
              boxSizing: 'border-box',
              outline: 'none',
            }}
          />
          <button
            onClick={addStudent}
            style={{
              padding: '12px 26px',
              borderRadius: '10px',
              border: 'none',
              backgroundColor: C.violet,
              color: '#fff',
              fontWeight: 600,
              fontSize: '15px',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            + Добавить ученика
          </button>
        </div>
        {newCode && (
          <div
            style={{
              marginTop: '14px',
              padding: '12px 16px',
              background: 'rgba(156, 77, 204, 0.15)',
              borderRadius: '10px',
              borderLeft: `4px solid ${C.violet}`,
              fontSize: '14px',
              color: '#d1aaff',
            }}
          >
            Код для регистрации:{' '}
            <code
              style={{
                background: 'rgba(0,0,0,0.35)',
                padding: '4px 10px',
                borderRadius: '6px',
                color: '#fff',
                fontWeight: 700,
                fontFamily: 'monospace',
              }}
            >
              {newCode}
            </code>{' '}
            — передайте его ученику
          </div>
        )}
      </div>

      {/* Список учеников */}
      <div style={{ display: 'grid', gap: '14px', marginBottom: '32px' }}>
        {rows.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '40px',
              color: C.dim,
              background: C.card,
              borderRadius: '16px',
            }}
          >
            Пока нет учеников
          </div>
        ) : (
          rows.map(r => {
            const allowed = access.get(r.id);
            const expanded = expandedId === r.id;
            const isFull = r.full_access;

            return (
              <div
                key={r.id}
                style={{
                  background: C.card,
                  borderRadius: '16px',
                  padding: '18px 20px',
                  border: isFull
                    ? `1px solid ${C.green}`
                    : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {/* Верхняя строка: аватар, имя, бейджи */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    flexWrap: 'wrap',
                  }}
                >
                  <img
                    src={
                      r.avatar_url ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        r.student_name
                      )}&background=34c979&color=fff`
                    }
                    width={44}
                    height={44}
                    style={{ borderRadius: '12px', objectFit: 'cover' }}
                    alt=""
                  />
                  <div style={{ flex: 1, minWidth: '180px' }}>
                    <div style={{ fontSize: '17px', fontWeight: 600 }}>
                      {r.student_name}
                    </div>
                    <div
                      style={{ fontSize: '12px', color: C.dim, marginTop: '3px' }}
                    >
                      Код:{' '}
                      <code
                        style={{
                          fontFamily: 'monospace',
                          color: '#cfd8d3',
                          background: 'rgba(0,0,0,0.3)',
                          padding: '2px 8px',
                          borderRadius: '5px',
                          fontSize: '11px',
                        }}
                      >
                        {r.student_code}
                      </code>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: '10px',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      style={{
                        background: 'rgba(76, 217, 144, 0.15)',
                        border: `1px solid ${C.greenBorder}`,
                        padding: '5px 14px',
                        borderRadius: '20px',
                        fontSize: '13px',
                        color: C.green,
                        fontWeight: 600,
                      }}
                    >
                      {r.rating} баллов
                    </span>
                    <span
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        padding: '5px 14px',
                        borderRadius: '20px',
                        fontSize: '13px',
                        color: C.text,
                      }}
                    >
                      {r.lessonsPassed} пройдено
                    </span>
                    <span
                      style={{
                        fontSize: '13px',
                        color: C.dim,
                      }}
                    >
                      {r.lastActivity
                        ? new Date(r.lastActivity).toLocaleDateString('ru-RU')
                        : 'тестов не было'}
                    </span>
                  </div>
                </div>

                {/* Действия */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px',
                    marginTop: '14px',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <button
                    onClick={() => setExpandedId(expanded ? null : r.id)}
                    style={{
                      padding: '8px 18px',
                      borderRadius: '8px',
                      border: 'none',
                      background: expanded ? C.green : 'rgba(255,255,255,0.06)',
                      color: expanded ? '#0b1a12' : '#fff',
                      fontWeight: 600,
                      fontSize: '13px',
                      cursor: 'pointer',
                    }}
                  >
                    {expanded ? 'Свернуть темы ▲' : 'Настроить темы ▼'}
                  </button>

                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      color: isFull ? C.green : C.text,
                    }}
                  >
                    Полный доступ
                    <Toggle
                      on={isFull}
                      onChange={() => toggleFullAccess(r)}
                      ariaLabel={`Полный доступ для ${r.student_name}`}
                    />
                  </label>
                </div>

                {/* Блок тем */}
                {expanded && (
                  <div
                    style={{
                      marginTop: '14px',
                      paddingTop: '14px',
                      borderTop: '1px dashed rgba(255,255,255,0.1)',
                    }}
                  >
                    {isFull ? (
                      <div
                        style={{
                          background: 'rgba(76, 217, 144, 0.1)',
                          padding: '12px 16px',
                          borderRadius: '10px',
                          border: `1px solid ${C.greenBorder}`,
                          color: C.green,
                          fontSize: '14px',
                        }}
                      >
                        Полный доступ активен — ученик видит все уроки,
                        переключатели тем не действуют.
                      </div>
                    ) : (
                      <>
                        <div
                          style={{
                            fontSize: '13px',
                            color: C.dim,
                            marginBottom: '10px',
                          }}
                        >
                          {allowed && allowed.size > 0
                            ? `Выбрано тем: ${allowed.size} — ученику открыты только они.`
                            : 'Ни одна тема не выбрана — открыты все открытые уроки.'}
                        </div>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns:
                              'repeat(auto-fill, minmax(220px, 1fr))',
                            gap: '10px',
                          }}
                        >
                          {topics.map(t => {
                            const hasAccess = allowed ? allowed.has(t) : false;
                            return (
                              <div
                                key={t}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  gap: '10px',
                                  padding: '10px 14px',
                                  background: hasAccess
                                    ? 'rgba(76, 217, 144, 0.12)'
                                    : 'rgba(255,255,255,0.04)',
                                  borderRadius: '10px',
                                  border: hasAccess
                                    ? `1px solid ${C.greenBorder}`
                                    : '1px solid rgba(255,255,255,0.06)',
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: '14px',
                                    color: hasAccess ? C.green : C.text,
                                    fontWeight: hasAccess ? 600 : 400,
                                  }}
                                >
                                  {t}
                                </span>
                                <Toggle
                                  on={hasAccess}
                                  onChange={(v: boolean) =>
                                    toggleTopicAccess(r.id, t, v)
                                  }
                                  ariaLabel={`Доступ к теме ${t}`}
                                />
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <LessonSettingsPanel />
    </div>
  );
}