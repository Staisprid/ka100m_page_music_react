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
  lesson_results: { score: number; is_passed: boolean; created_at: string }[];
};

export default function TeacherCabinet() {
  const [rows, setRows] = useState<TeacherRow[]>([]);
  const [newName, setNewName] = useState('');
  const [newCode, setNewCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const toRows = (data: StudentFromDb[]): TeacherRow[] =>
    data.map(s => {
      const passed = (s.lesson_results || []).filter(r => r.is_passed);
      return {
        id: s.id,
        student_code: s.student_code,
        student_name: s.student_name,
        avatar_url: s.avatar_url,
        full_access: s.full_access,
        rating: passed.reduce((sum, r) => sum + (r.score || 0), 0),
        lessonsPassed: passed.length,
        lastActivity: passed.length
          ? passed.map(r => r.created_at).sort().pop() ?? null
          : null,
      };
    });

  // Обновление после действий пользователя (кнопка «Добавить»)
  const load = async () => {
    const { data, error } = await supabase
      .from('students')
      .select(`
        id, student_code, student_name, avatar_url, full_access,
        lesson_results ( score, is_passed, created_at )
      `)
      .order('student_name');

    if (error) {
      console.error(error);
      return;
    }
    setRows(toRows((data || []) as StudentFromDb[]));
  };

  // Первая загрузка при открытии страницы
  useEffect(() => {
    let alive = true;

    (async () => {
      const { data, error } = await supabase
        .from('students')
        .select(`
          id, student_code, student_name, avatar_url, full_access,
          lesson_results ( score, is_passed, created_at )
        `)
        .order('student_name');

      if (!alive) return;

      if (error) {
        console.error(error);
        setLoading(false);
        return;
      }

      setRows(toRows((data || []) as StudentFromDb[]));
      setLoading(false);
    })();

    return () => { alive = false; };
  }, []);

  const toggleFullAccess = async (row: TeacherRow) => {
    const { error } = await supabase
      .from('students')
      .update({ full_access: !row.full_access })
      .eq('id', row.id);

    if (!error) {
      setRows(prev => prev.map(r =>
        r.id === row.id ? { ...r, full_access: !row.full_access } : r));
    } else {
      console.error('Не удалось изменить доступ:', error);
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
      load();
    } else {
      console.error('Не удалось добавить ученика:', error);
    }
  };

  if (loading) return (
    <div style={{ padding: '40px', textAlign: 'center', color: '#fff' }}>
      Загрузка…
    </div>
  );

  const totalPassed = rows.reduce((s, r) => s + r.lessonsPassed, 0);
  const withFullAccess = rows.filter(r => r.full_access).length;

  return (
    <div style={{
      padding: '24px',
      color: '#fff',
      maxWidth: '1200px',
      margin: '0 auto',
    }}>
      <h1 style={{ marginTop: 0, marginBottom: '24px', fontSize: '32px' }}>
        Кабинет учителя
      </h1>

      {/* Сводка */}
      <div style={{
        marginBottom: '24px',
        padding: '16px',
        background: 'rgba(255,255,255,0.08)',
        borderRadius: '12px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
        alignItems: 'center',
      }}>
        <span style={{ fontSize: '15px' }}>Учеников: <b>{rows.length}</b></span>
        <span style={{ fontSize: '15px' }}>Уроков пройдено: <b>{totalPassed}</b></span>
        <span style={{ fontSize: '15px' }}>Полный доступ: <b>{withFullAccess}</b></span>
      </div>

      {/* Форма добавления */}
      <div style={{
        marginBottom: '24px',
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
      }}>
        <div style={{ flex: 1, minWidth: '240px' }}>
          <input
            type="text"
            value={newName}
            onChange={e => setNewName(e.target.value)}
            placeholder="Имя нового ученика"
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.2)',
              backgroundColor: 'rgba(0,0,0,0.3)',
              color: '#fff',
              boxSizing: 'border-box',
            }}
          />
        </div>
        <button
          onClick={addStudent}
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#6f42c1',
            color: '#fff',
            fontWeight: 600,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          Добавить
        </button>
      </div>

      {newCode && (
        <div style={{
          marginBottom: '24px',
          padding: '12px',
          background: 'rgba(111, 66, 193, 0.15)',
          border: '1px solid rgba(111, 66, 193, 0.3)',
          borderRadius: '8px',
          color: '#d1aaff',
        }}>
          Код ученика: <b style={{ color: '#fff' }}>{newCode}</b> — передайте его ученику для регистрации
        </div>
      )}

      {/* Таблица */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: '14px',
          minWidth: '700px',
        }}>
          <thead>
            <tr style={{ background: 'rgba(255,255,255,0.06)' }}>
              <th style={{ padding: '12px 16px', textAlign: 'left' }}>Ученик</th>
              <th style={{ padding: '12px 16px', textAlign: 'left' }}>Код</th>
              <th style={{ padding: '12px 16px', textAlign: 'right' }}>Рейтинг</th>
              <th style={{ padding: '12px 16px', textAlign: 'right' }}>Пройдено уроков</th>
              <th style={{ padding: '12px 16px', textAlign: 'right' }}>Последний тест</th>
              <th style={{ padding: '12px 16px', textAlign: 'center' }}>Полный доступ</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} style={{
                  padding: '40px',
                  textAlign: 'center',
                  color: 'rgba(255,255,255,0.5)',
                }}>
                  Пока нет учеников
                </td>
              </tr>
            ) : (
              rows.map(r => (
                <tr key={r.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <td style={{ padding: '12px 16px', verticalAlign: 'middle' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img
                        src={r.avatar_url || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(r.student_name)}
                        width={36}
                        height={36}
                        style={{ borderRadius: '50%', objectFit: 'cover' }}
                        alt=""
                      />
                      <span style={{ fontWeight: 500 }}>{r.student_name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px', verticalAlign: 'middle' }}>
                    <code style={{
                      fontFamily: 'monospace',
                      color: '#aaa',
                      backgroundColor: 'rgba(0,0,0,0.3)',
                      padding: '4px 8px',
                      borderRadius: '6px',
                    }}>
                      {r.student_code}
                    </code>
                  </td>
                  <td style={{ padding: '12px 16px', textAlign: 'right', verticalAlign: 'middle' }}>
                    {r.rating}
                  </td>
                  <td style={{ padding: '12px 16px', textAlign: 'right', verticalAlign: 'middle' }}>
                    {r.lessonsPassed}
                  </td>
                  <td style={{ padding: '12px 16px', textAlign: 'right', verticalAlign: 'middle' }}>
                    {r.lastActivity
                      ? new Date(r.lastActivity).toLocaleDateString('ru-RU')
                      : '—'}
                  </td>
                  <td style={{ padding: '12px 16px', textAlign: 'center', verticalAlign: 'middle' }}>
                    <input
                      type="checkbox"
                      checked={r.full_access}
                      onChange={() => toggleFullAccess(r)}
                      style={{ accentColor: '#6f42c1' }}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}