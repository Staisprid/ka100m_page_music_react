// import { useEffect, useState } from 'react'
// import { supabase } from '../lib/supabaseClient'

// interface Student {
//   student_code: string
//   full_name: string
//   rating: number | null
//   achievements: string | null
// }

// export function StudentList() {
//   const [students, setStudents] = useState<Student[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const { data, error } = await supabase.from('students').select('*')

//         if (error) {
//           console.error('Ошибка Supabase:', error)
//           throw error
//         }

//         console.log('Получены ученики:', data)
//         setStudents((data as Student[]) || [])
//       } catch (err) {
//         if (err instanceof Error) {
//           setError(err.message)
//         } else {
//           setError('Неизвестная ошибка')
//         }
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchStudents()
//   }, [])

//   if (loading) return <p>Загрузка...</p>
//   if (error) return <p style={{ color: 'red' }}>Ошибка: {error}</p>

//   return (
//     <div>
//       <h2>Список учеников</h2>
//       {students.length === 0 ? (
//         <p>Учеников пока нет</p>
//       ) : (
//         students.map((s) => (
//           <div
//             key={s.student_code}
//             style={{
//               border: '1px solid #ccc',
//               padding: 12,
//               margin: '8px 0',
//               borderRadius: 6,
//             }}
//           >
//             <h3>{s.full_name}</h3>
//             <p>
//               Код: {s.student_code} · Рейтинг: {s.rating ?? 0}
//             </p>
//             <p>
//               <em>{s.achievements || 'Достижений пока нет'}</em>
//             </p>
//           </div>
//         ))
//       )}
//     </div>
//   )
// }

import { useEffect, useState } from 'react';
import type { StudentShortInfo } from '../types/student';
import { loadStudents } from '../types/dataService';

export function StudentList() {
  const [students, setStudents] = useState<StudentShortInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await loadStudents();
        console.log('Получены ученики:', data);
        setStudents(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Неизвестная ошибка');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p style={{ color: 'red' }}>Ошибка: {error}</p>;

  return (
    <div>
      <h2>Список учеников</h2>
      {students.length === 0 ? (
        <p>Учеников пока нет</p>
      ) : (
        students.map((s) => (
          <div
            key={s.id}
            style={{
              border: '1px solid #ccc',
              padding: 12,
              margin: '8px 0',
              borderRadius: 6,
            }}
          >
            <h3>{s.name}</h3>
            <p>
              Рейтинг: {s.averageGrade} · Уровень: {s.level}
            </p>
          </div>
        ))
      )}
    </div>
  );
}