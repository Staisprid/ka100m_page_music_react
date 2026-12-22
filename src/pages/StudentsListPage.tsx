// import React, { useState, useEffect } from 'react';
// import StudentsTable from '../components/StudentsTable';
// // import type { StudentShortInfo } from '../types/student';
// import type {StudentShortInfo} from '../types/student';

// const StudentsListPage: React.FC = () => {
//   const [students, setStudents] = useState<StudentShortInfo[]>([]);

//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const response = await fetch('/students.json');
//         if (!response.ok) {
//           throw new Error('Ошибка загрузки данных');
//         }
//         const data = await response.json();
//         setStudents(data);
//       } catch (error) {
//         console.error('Ошибка загрузки студентов:', error);
//       }
//     };
//     fetchStudents();
//   }, []);

//   const handleStudentClick = (id: number) => {
//     window.location.href = `/student/${id}`;
//   };

//   return (
//     <div className="students-list-page">
//       <StudentsTable students={students} onStudentClick={handleStudentClick} />
//     </div>
//   );
// };

// export default StudentsListPage;










// import React, { useState, useEffect } from 'react';
// import StudentsTable from '../components/StudentsTable';
// import { loadStudents } from '../types/dataService';
// import type { StudentShortInfo } from '../types/student';

// import { useNavigate } from 'react-router';

// const StudentsListPage: React.FC = () => {
//   const [students, setStudents] = useState<StudentShortInfo[]>([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const data = await loadStudents();
//         setStudents(data);
//       } catch (error) {
//         console.error('Ошибка загрузки студентов:', error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchStudents();
//   }, []);

//   // const handleStudentClick = (id: number) => {
//   //   window.location.href = `/student/${id}`;
//   // };

//   const handleStudentClick = (id: number) => {
//   navigate(`/student/${id}`);
// };

//   if (loading) {
//     return <div>Загрузка рейтинга...</div>;
//   }

//   return (
//     <div className="students-list-page">
//       <StudentsTable students={students} onStudentClick={handleStudentClick} />
//     </div>
//   );
// };

// export default StudentsListPage;


import React, { useState, useEffect } from 'react';
import StudentsTable from '../components/StudentsTable';
import { loadRankingTable } from '../services/sheetsService';
import type { StudentShortInfo } from '../types/student';

import { useNavigate } from 'react-router';

const StudentsListPage: React.FC = () => {
  const [students, setStudents] = useState<StudentShortInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await loadRankingTable();
        setStudents(data);
      } catch (error) {
        console.error('Ошибка загрузки студентов:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const handleStudentClick = (id: number) => {
    navigate(`/student/${id}`);
  };

  if (loading) {
    return <div>Загрузка рейтинга...</div>;
  }

  return (
    <div className="students-list-page">
      <StudentsTable students={students} onStudentClick={handleStudentClick} />
    </div>
  );
};

export default StudentsListPage;