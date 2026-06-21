import React from 'react';
import type { Student } from '../types/student';

interface StudentTooltipProps {
  student: Student;
  isVisible: boolean;
  position: { top: number; left: number };
}

const StudentTooltip: React.FC<StudentTooltipProps> = ({
  student,
  isVisible,
  position
}) => {
  
  if (!isVisible) return null;
  
   const hasValidPhoto = student.photoUrl &&
    typeof student.photoUrl === 'string' &&
    student.photoUrl.trim() !== '' &&
    !student.photoUrl.includes('null');

  return (
    <div
      className="student-tooltip"
      style={{
        top: position.top,
        left: position.left,
        position: 'absolute',
        zIndex: 1000,
        background: 'rgb(48, 1, 134, 0.9)',
        border: '1px solid #ccc',
        padding: '16px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        maxWidth: '450px',
        fontSize: '15px'
      }}
    >
      <div className="tooltip-photo">
        {hasValidPhoto ? (
          <img
            src={student.photoUrl}
            alt={student.name}
            onError={(e) => {
              console.error('Фото не загрузилось:', student.photoUrl);
              (e.target as HTMLImageElement).style.display = 'none';
            }}
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              objectFit: 'cover'
            }}
          />
        ) : (
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            backgroundColor: '#e0e0e0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666',
            fontSize: '15px'
          }}>
            <img src="/images/bg.png" alt="" />
          </div>
        )}
      </div>
      <h5>{student.name}</h5>
      <p><strong>Рейтинг</strong> {student.level}</p>
      <p><strong>Средний балл:</strong> {student.averageGrade}</p>
      <div className="grades-preview">
        <h6>Оценки:</h6>
        {student.grades.slice(0, 3).map((grade, index) => (
          <p key={index}>
            {grade.subject}: {grade.grade}
          </p>
        ))}
      </div>
    </div>
  );
};

export default StudentTooltip;

// import React from 'react';
// import { useQuery } from '@tanstack/react-query';
// import type { Student } from '../types/student';

// interface StudentTooltipProps {
//   studentId: string;
//   isVisible: boolean;
//   position: { top: number; left: number };
// }

// const fetchStudent = async (studentId: string): Promise<Student> => {
//   const response = await fetch(`/api/students/${studentId}`);
//   if (!response.ok) throw new Error('Ошибка загрузки данных студента');
//   return response.json();
// };

// const StudentTooltip: React.FC<StudentTooltipProps> = ({
//   studentId,
//   isVisible,
//   position
// }) => {
//   const { data: student, isLoading, error } = useQuery({
//     queryKey: ['student', studentId],
//     queryFn: () => fetchStudent(studentId),
//     enabled: isVisible && !!studentId, // запрос выполняется только при видимости и наличии ID
//     retry: 2, // повторные попытки при ошибке
//     staleTime: 5 * 60 * 1000 // кеширование на 5 минут
//   });

//   if (!isVisible) return null;

//   const hasValidPhoto = student?.photoUrl &&
//     typeof student.photoUrl === 'string' &&
//     student.photoUrl.trim() !== '' &&
//     !student.photoUrl.includes('null');

//   return (
//     <div
//       className="student-tooltip"
//       style={{
//         top: position.top,
//         left: position.left,
//         position: 'absolute',
//         zIndex: 1000,
//         background: 'white',
//         border: '1px solid #ccc',
//         padding: '16px',
//         borderRadius: '8px',
//         boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
//         maxWidth: '300px'
//       }}
//     >
//       {isLoading && (
//         <div style={{ textAlign: 'center', padding: '20px' }}>
//           Загрузка...
//         </div>
//       )}

//       {error && (
//         <div style={{ color: 'red', padding: '10px', textAlign: 'center' }}>
//           Ошибка загрузки данных
//         </div>
//       )}

//       {!isLoading && !error && student && (
//         <>
//           <div className="tooltip-photo">
//             {hasValidPhoto ? (
//               <img
//                 src={student.photoUrl}
//                 alt={student.name}
//                 onError={(e) => {
//                   console.error('Фото не загрузилось:', student.photoUrl);
//                   (e.target as HTMLImageElement).style.display = 'none';
//                 }}
//                 style={{
//                   width: '120px',
//                   height: '120px',
//                   borderRadius: '50%',
//                   objectFit: 'cover'
//                 }}
//               />
//             ) : (
//               <div style={{
//                 width: '120px',
//                 height: '120px',
//                 borderRadius: '50%',
//                 backgroundColor: '#e0e0e0',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 color: '#666',
//                 fontSize: '14px'
//               }}>
//                 Нет фото
//               </div>
//             )}
//           </div>
//           <h3>{student.name}</h3>
//           <p><strong>Группа:</strong> {student.group}</p>
//           <p><strong>Средний балл:</strong> {student.averageGrade}</p>
//           <div className="grades-preview">
//             <h4>Оценки:</h4>
//             {student.grades.slice(0, 3).map((grade, index) => (
//               <span
//                 key={index}
//                 style={{
//                   display: 'inline-block',
//                   margin: '0 5px 5px 0',
//                   padding: '4px 8px',
//                   backgroundColor: '#f0f0f0',
//                   borderRadius: '4px',
//                   fontSize: '14px'
//                 }}
//               >
//                 {grades}
//               </span>
//             ))}
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default StudentTooltip;