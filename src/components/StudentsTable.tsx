// import React, { useState, useRef } from 'react';
// import type { StudentShortInfo } from '../types/student';
// import StudentTooltip from './StudentTooltip';
// import StudentSearch from './StudentSearch';
// // import studentsData from '../../public/students.json';


// interface StudentsTableProps {
//   students: StudentShortInfo[];
//   onStudentClick: (id: number) => void;
//   searchQuery?: string; // Новый пропс: строка поиска
// }

// const StudentsTable: React.FC<StudentsTableProps> = ({ students, onStudentClick, searchQuery = '' }) => {
//   const [tooltipStudent, setTooltipStudent] = useState<StudentShortInfo | null>(null);
//   const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
//   const tableRef = useRef<HTMLTableElement>(null);
//   const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery); // Локальное состояние поиска

//   const filteredStudents = students.filter(student =>
//   student.name.toLowerCase().includes(localSearchQuery.toLowerCase())
// );

//   const handleMouseEnter = (student: StudentShortInfo, event: React.MouseEvent) => {
//     if (tableRef.current) {
//       const rect = tableRef.current.getBoundingClientRect();
//       setTooltipPosition({
//         top: event.clientY - rect.top + 20,
//         left: event.clientX - rect.left + 20
//       });
//     }
//     setTooltipStudent(student);
//   };

//   const handleMouseLeave = () => {
//     setTooltipStudent(null);
//   };

//   return (
    
//     <div ref={tableRef} className="students-table-container">
//       {/* Компонент поиска */}
//       <div className="table-title">
//           <div className="table-name"><span className="top-name"> ТОП </span> гитаристов</div>
//           <StudentSearch 
//         searchQuery={localSearchQuery}
//         onSearchChange={setLocalSearchQuery}
//       />
//       </div> 
//       <table className="table-content" id="studentsTable">
//         <thead>
//           <tr className="table-header">
//             <th className="table-header-name">ФИО</th>
//             <th className="table-header-rating">Рейтинг</th>
//             <th className="table-header-progress">Достижения</th>
//           </tr>
//         </thead>
//         <tbody className="table-person">
//           {filteredStudents.map(student => (
//             <tr
//               key={student.id}
//               onClick={() => onStudentClick(student.id)}
//               onMouseEnter={(e) => handleMouseEnter(student, e)}
//               onMouseLeave={handleMouseLeave}
//               style={{ cursor: 'pointer' }}
//             >
//               <td className="table-person-name">{student.name}</td>
//               <td className="table-person-rating">{student.averageGrade}</td>
//               <td className="table-person-progress">{student.level}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//      {tooltipStudent && 'name' in tooltipStudent && (
//   <StudentTooltip
//     student={{
//       id: tooltipStudent.id,
//       name: tooltipStudent.name,
//       // age: 0, // или другое значение по умолчанию
//       age: undefined,
//       level: tooltipStudent.level,
//       photoUrl: tooltipStudent.photoUrl || "images/avatar-placeholder.svg", // или путь к дефолтной картинке
//       averageGrade: tooltipStudent.averageGrade,
//       grades: [],
//       completedLessons: []
//     }}
//     isVisible={true}
//     position={tooltipPosition}
//   />
// )}
//     </div>

//   );
// };

// export default StudentsTable;

import React, { useState, useRef } from 'react';
import type { StudentShortInfo } from '../types/student';
import StudentTooltip from './StudentTooltip';
import StudentSearch from './StudentSearch';
// import studentsData from '../../public/students.json';

interface StudentsTableProps {
  students: StudentShortInfo[];
  onStudentClick: (id: number) => void;
  searchQuery?: string; // Новый пропс: строка поиска
}

const StudentsTable: React.FC<StudentsTableProps> = ({ students, onStudentClick, searchQuery = '' }) => {
  const [tooltipStudent, setTooltipStudent] = useState<StudentShortInfo | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const tableRef = useRef<HTMLTableElement>(null);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery); // Локальное состояние поиска

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(localSearchQuery.toLowerCase())
  );

  // Максимальный балл среди всех студентов — по нему определяем лидеров
  const maxGrade = students.length > 0
    ? Math.max(...students.map(student => student.averageGrade))
    : 0;

  const handleMouseEnter = (student: StudentShortInfo, event: React.MouseEvent) => {
    if (tableRef.current) {
      const rect = tableRef.current.getBoundingClientRect();
      setTooltipPosition({
        top: event.clientY - rect.top + 20,
        left: event.clientX - rect.left + 20
      });
    }
    setTooltipStudent(student);
  };

  const handleMouseLeave = () => {
    setTooltipStudent(null);
  };

  return (

    <div ref={tableRef} className="students-table-container">
      {/* Компонент поиска */}
      <div className="table-title">
        <div className="table-name"><span className="top-name"> ТОП </span> гитаристов</div>
        <StudentSearch
          searchQuery={localSearchQuery}
          onSearchChange={setLocalSearchQuery}
        />
      </div>
      <table className="table-content" id="studentsTable">
        <thead>
          <tr className="table-header">
            <th className="table-header-name">ФИО</th>
            <th className="table-header-rating">Рейтинг</th>
            <th className="table-header-progress">Достижения</th>
          </tr>
        </thead>
        <tbody className="table-person">
          {filteredStudents.map(student => {
            // Если балл совпадает с максимальным — это лидер (один или несколько)
            const isLeader = maxGrade > 0 && student.averageGrade === maxGrade;

            return (
              <tr
                key={student.id}
                onClick={() => onStudentClick(student.id)}
                onMouseEnter={(e) => handleMouseEnter(student, e)}
                onMouseLeave={handleMouseLeave}
                style={{
                  cursor: 'pointer',
                  background: isLeader ? 'rgba(240, 180, 41, 0.25)' : 'transparent',
                  fontWeight: isLeader ? 700 : 400,
                }}
              >
                <td className="table-person-name">
                  {isLeader ? '🏆 ' : ''}{student.name}
                </td>
                <td className="table-person-rating">{student.averageGrade}</td>
                <td className="table-person-progress">{student.level}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {tooltipStudent && 'name' in tooltipStudent && (
        <StudentTooltip
          student={{
            id: tooltipStudent.id,
            name: tooltipStudent.name,
            // age: 0, // или другое значение по умолчанию
            age: undefined,
            level: tooltipStudent.level,
            photoUrl: tooltipStudent.photoUrl || "images/avatar-placeholder.svg", // или путь к дефолтной картинке
            averageGrade: tooltipStudent.averageGrade,
            grades: [],
            completedLessons: []
          }}
          isVisible={true}
          position={tooltipPosition}
        />
      )}
    </div>

  );
};

export default StudentsTable;