// import React, { useState, useEffect } from 'react';
// import { fetchStudentsFromGoogleSheets } from '../servies/googleSheetsService';
// import type {StudentShortInfo} from '../servies/googleSheetsService';


// interface TopStudentsTableProps {
//   limit?: number;
// }

// export const TopStudentsTable: React.FC<TopStudentsTableProps> = ({ limit = 10 }) => {
//   const [students, setStudents] = useState<StudentShortInfo[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadData = async () => {
//       setLoading(true);
//       const topStudents = await fetchStudentsFromGoogleSheets();
//       const sortedStudents = topStudents
//         .sort((a, b) => b.averageGrade - a.averageGrade)
//         .slice(0, limit);
//       setStudents(sortedStudents);
//       setLoading(false);
//     };

//     loadData();
//   }, [limit]);

//   if (loading) {
//     return <div>Загрузка рейтинга...</div>;
//   }

//   return (
//     <div className="top-students-table">
//       <h2>Топ-{limit} студентов</h2>
//       <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//         <thead>
//           <tr style={{ background: '#d4edda' }}>
//             <th style={{ padding: '12px', textAlign: 'left' }}>Место</th>
//             <th style={{ padding: '12px', textAlign: 'left' }}>Имя</th>
//             <th style={{ padding: '12px', textAlign: 'right' }}>Средний балл</th>
//           </tr>
//         </thead>
//         <tbody className="table-person">
//           {students.map((student, index) => (
//             <tr key={student.id} style={{ borderBottom: '1px solid #eee' }}>
//               <td style={{ padding: '12px' }}>{index + 1}</td>
//               <td className="table-person-name" style={{ padding: '12px' }}>
//                 {/* {student.photoUrl && (
//                   <img
//                     src={student.photoUrl}
//                     alt={student.name}
//                     style={{ width: '30px', height: '30px', borderRadius: '50%', marginRight: '10px' }}
//                   />
//                 )} */}
//                 {student.name}
//               </td>
//               <td className="table-person-rating" style={{ padding: '12px', textAlign: 'right' }}>
//                 <strong>{student.averageGrade}</strong>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };


// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// // import { fetchStudentsFromGoogleSheets } from '../servies/googleSheetsService';
// import { loadStudents } from '../types/dataService';
// import type {StudentShortInfo } from '../types/student';

// interface TopStudentsTableProps {
//   limit?: number;
// }

// export const TopStudentsTable: React.FC<TopStudentsTableProps> = ({ limit = 10 }) => {
//   const [students, setStudents] = useState<StudentShortInfo[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadData = async () => {
//       setLoading(true);
//       // const allStudents = await fetchStudentsFromGoogleSheets();
//       const allStudents = await loadStudents();
//       const sortedStudents = allStudents
//         .sort((a: StudentShortInfo, b: StudentShortInfo) => b.averageGrade - a.averageGrade)
//         .slice(0, limit)
//         .map((student: StudentShortInfo) => ({
//           id: student.id,
//           name: student.name,
//           photoUrl: student.photoUrl,
//           level: student.level,
//           averageGrade: student.averageGrade
//         }));
//       setStudents(sortedStudents);
//       setLoading(false);
//     };

//     loadData();
//   }, [limit]);

//   if (loading) {
//     return <div>Загрузка рейтинга...</div>;
//   }

//   return (
//     <div className="top-students-table">
//       <h2>Топ-{limit} студентов</h2>
//       <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//         <thead>
//           <tr style={{ background: '#f5f5f5' }}>
//             <th style={{ padding: '12px', textAlign: 'left' }}>Место</th>
//             <th style={{ padding: '12px', textAlign: 'left' }}>Имя</th>
//             <th style={{ padding: '12px', textAlign: 'right' }}>Средний балл</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.map((student, index) => (
//             <tr key={student.id} style={{ borderBottom: '1px solid #eee' }}>
//               <td style={{ padding: '12px' }}>{index + 1}</td>
//               <td style={{ padding: '12px' }}>
//                 <Link
//                   to={`/student/${student.id}`}
//                   style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center' }}
//                 >
//                   {student.photoUrl && (
//                     <img
//                       src={student.photoUrl}
//                       alt={student.name}
//                       style={{ width: '30px', height: '30px', borderRadius: '50%', marginRight: '10px' }}
//                     />
//                   )}
//                   <span>{student.name}</span>
//                 </Link>
//               </td>
//               <td style={{ padding: '12px', textAlign: 'right' }}>
//                 <strong>{student.averageGrade}</strong>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { loadStudents } from '../types/dataService';
// import type { StudentShortInfo } from '../types/student';

// interface TopStudentsTableProps {
//   limit?: number;
// }

// export const TopStudentsTable: React.FC<TopStudentsTableProps> = ({ limit = 10 }) => {
//   console.log('=== КОМПОНЕНТ ТАБЛИЦЫ РАБОТАЕТ ===');

//   const [students, setStudents] = useState<StudentShortInfo[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadData = async () => {
//       setLoading(true);
//       const allStudents = await loadStudents();
//       const sortedStudents = allStudents
//         .sort((a, b) => b.averageGrade - a.averageGrade)
//         .slice(0, limit)
//         .map(student => ({
//           id: student.id,
//           name: student.name,
//           photoUrl: student.photoUrl,
//           level: student.level,
//           averageGrade: student.averageGrade
//         }));
//       setStudents(sortedStudents);
//       setLoading(false);
//     };
//     loadData();
//   }, [limit]);

//   if (loading) {
//     return <div style={{ padding: '20px' }}>Загрузка рейтинга...</div>;
//   }

//   const maxGrade = students.length > 0 ? students[0].averageGrade : 0;

//   return (
//     <div className="top-students-table">
//       <h2>Топ-{limit} студентов</h2>
//       <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//         <thead>
//           <tr style={{ background: '#f5f5f5' }}>
//             <th style={{ padding: '12px', textAlign: 'left' }}>Место</th>
//             <th style={{ padding: '12px', textAlign: 'left' }}>Имя</th>
//             <th style={{ padding: '12px', textAlign: 'right' }}>Средний балл</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.map((student, index) => {
//             console.log('DEBUG:', student.name, 'балл:', student.averageGrade, 'макс:', maxGrade, 'лидер?', student.averageGrade === maxGrade);

//             const isLeader = maxGrade > 0 && student.averageGrade === maxGrade;

//             return (
//               <tr
//                 key={student.id}
//                 style={{
//                   borderBottom: '1px solid #eee',
//                   background: isLeader ? '#fff6d6' : 'transparent',
//                   boxShadow: isLeader ? 'inset 4px 0 0 #f0b429' : 'none',
//                 }}
//               >
//                 <td style={{ padding: '12px', fontWeight: isLeader ? 700 : 400 }}>
//                   {isLeader ? '🏆 ' : ''}{index + 1}
//                 </td>
//                 <td style={{ padding: '12px', fontWeight: isLeader ? 700 : 400 }}>
//                   <Link
//                     to={`/student/${student.id}`}
//                     style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center' }}
//                   >
//                     {student.photoUrl && (
//                       <img
//                         src={student.photoUrl}
//                         alt={student.name}
//                         style={{ width: '30px', height: '30px', borderRadius: '50%', marginRight: '10px' }}
//                       />
//                     )}
//                     <span>{student.name}</span>
//                   </Link>
//                 </td>
//                 <td style={{ padding: '12px', textAlign: 'right', fontWeight: isLeader ? 700 : 400 }}>
//                   <strong>{student.averageGrade}</strong>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// };