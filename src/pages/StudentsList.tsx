// import { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import type { Student } from '../types'; // <-- ИСПОЛЬЗУЕМ ТИПЫ

// const StudentsList = () => {
//   const [students, setStudents] = useState<Student[]>([]);

//   useEffect(() => {
//     // Загружаем данные из нашего локального файла students.json
//     fetch('/students.json')
//       .then(response => response.json())
//       .then(data => setStudents(data))
//       .catch(error => console.error('Ошибка загрузки данных:', error));
//   }, []);

//   return (
//     <div>
//       <h1>База Студентов</h1>
//       <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//         <thead>
//           <tr>
//             <th style={tableCellStyle}>ФИО</th>
//             <th style={tableCellStyle}>Уровень</th>
//             <th style={tableCellStyle}>Достижения</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.map((student) => (
//             <tr key={student.id}>
//               <td style={tableCellStyle}>{student.fio}</td>
//               <td style={tableCellStyle}>{student.level}</td>
//               <td style={tableCellStyle}>
//                 {/* Ссылка на профиль студента */}
//                 <Link to={`/student/${student.id}`} style={{ color: '#007bff', textDecoration: 'none' }}>
//                   Посмотреть профиль
//                 </Link>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// // Стили для ячеек таблицы, чтобы было красиво
// const tableCellStyle = {
//   border: '1px solid #ddd',
//   padding: '8px',
// };

// export default StudentsList;

// import { Link } from 'react-router-dom';
// import studentsData from '../students.json'; // Импортируем данные
// import type { Student } from '../types';

// // Мы просто объявляем переменную students и присваиваем ей данные.
// // useState здесь не нужен!
// const students: Student[] = studentsData;

// // Так как данные не меняются, компонент можно сделать обычной функцией,
// // а не компонентом-стрелкой, для чуть более чистого синтаксиса.
// function StudentsList() {
//   return (
//     <div>
//       <h1>База Студентов</h1>
//       <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//         <thead>
//           <tr>
//             <th style={{ border: '1px solid #ddd', padding: '8px' }}>ФИО</th>
//             <th style={{ border: '1px solid #ddd', padding: '8px' }}>Уровень</th>
//             <th style={{ border: '1px solid #ddd', padding: '8px' }}>Достижения</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.map((student) => (
//             <tr key={student.id}>
//               <td style={{ border: '1px solid #ddd', padding: '8px' }}>{student.fio}</td>
//               <td style={{ border: '1px solid #ddd', padding: '8px' }}>{student.level}</td>
//               <td style={{ border: '1px solid #ddd', padding: '8px' }}>
//                 <Link
//                   to={{
//                     pathname: `/student/${student.id}`,
//                     state: { studentFromList: student }
//                   }} 
//                   style={{ color: '#007bff', textDecoration: 'none' }}
//                 >
//                   Подробнее
//                 </Link>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default StudentsList;