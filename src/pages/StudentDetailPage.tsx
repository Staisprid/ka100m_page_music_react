// import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import type { Student } from '../types/student';
// import { Link } from 'react-router-dom';
// import {ProgressImage} from '../components/ProgressImage';
// import { loadStudents } from '../types/dataService';
// // import { fetchStudentsFromGoogleSheets } from '../servies/googleSheetsService';

// const StudentDetailPage: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const [student, setStudent] = useState<Student | null>(null);
  
//   // useEffect(() => {
//   //   const fetchStudent = async () => {
//   //     if (!id) return;
//   //     try {
//   //       const response = await fetch('/students.json');
//   //       if (!response.ok) {
//   //         throw new Error('Ошибка загрузки данных');
//   //       }
//   //       const students: Student[] = await response.json();
//   //       const foundStudent = students.find(s => s.id === parseInt(id, 10));
//   //       if (foundStudent) {
//   //         setStudent(foundStudent);
//   //       } else {
//   //         console.error('Студент не найден');
//   //       }
//   //     } catch (error) {
//   //       console.error('Ошибка загрузки данных студента:', error);
//   //     }
//   //   };
//   //   fetchStudent();
//   // }, [id]);
//    useEffect(() => {
//     const fetchStudent = async () => {
//       if (!id) return;
//       try {
//         const foundStudent = await loadStudents(parseInt(id, 10));
//         setStudent(foundStudent);
//       } catch (error) {
//         console.error('Ошибка загрузки данных студента:', error);
//       }
//     };
//     fetchStudent();
//   }, [id]);


//   return (
//     <div>
//       {/* 4. Используем тернарный оператор для условного рендеринга */}
//       {student ? (
//     <div className="student-detail-page container">
//       <div className="table-bg">
//         <h1>{student.name}</h1>
//         <div className="card-profile">
//           <div className="card-foto-img" style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
//             <img className="foto-img"
//               src={student.photoUrl}
//               alt={student.name}
//               style={{ width: '120px', height: '120px', borderRadius: '50%'}}
//             />
//         </div>
//         <div className="card-level">
//           <div className="card-level-title">УРОВЕНЬ</div>
//           <div className="card-level-number">180/1000</div>
//           <div className="card-level-scale"></div>
//         </div>
//         <div className="card-level-name">ДЖЕДАЙ</div>
//           <div className="card-bonus">
//           <img className="bonus-guitar" src="/images/Guitarr.svg" alt="Bonus picter"/>
//         </div>
//       </div>
//       <div className="table-content-user">
//         <div className="header-user">
//           <div className="header-name-lesson">ПРОХОЖДЕНИЕ</div>
//           <div className="header-rating-lesson">LvL</div>
//           <div className="header-progress-lesson"></div>
//         </div>
//           {student.grades.map((lesson, index) => (
//             <div key={index}>
//               <Link
//           key={index}
//           to={`/lesson/${encodeURIComponent(lesson.subject)}`}
//           style={{ textDecoration: 'none', color: 'inherit' }}
//         >
//               <div className="person-lesson">
//                             <div className="person-name-lesson "><a href="lessons.html#theory">{lesson.subject}</a></div>
//                             <div className="person-rating-lesson">{lesson.grade}</div>
                            
//                             <div className="person-progress-lesson">
//                              {lesson.imgProgress && lesson.imgShadow && (
//                                 <ProgressImage 
//                                   src={lesson.imgProgress}
//                                   shadowSrc={lesson.imgShadow}
//                                   progress={lesson.progress}
//                                 />
//                               )} 
//                             </div>
//                         </div>

//                         </Link>
//             </div>

            
//           ))}
//                         <div className="table-song">
//                             <div className="header-song">
//                                 <div className="header-song-name">ПЕСНИ</div>
//                                 <div className="header-song-stage">ЭТАПЫ</div>
//                                 <div className="header-song-genre">ЖАНР</div>
//                                 <div className="header-song-scores">БАЛЛЫ</div>
//                             </div>
//                             <div className="person-song">
//                                 <div className="person-song-name">1. Гуль </div>
//                                 <div className="person-song-stage">2</div>
//                                 <div className="person-song-genre">ОСТ</div>
//                                 <div className="person-song-scores">50</div>
//                             </div>
//                             <div className="person-song">
//                                 <div className="person-song-name ">1. Гуль </div>
//                                 <div className="person-song-stage">2</div>
//                                 <div className="person-song-genre">ОСТ</div>
//                                 <div className="person-song-scores">50</div>
//                             </div>
//                         </div>
//       </div>

//     </div>
//     </div>
//   ) : (
//         <div style={{color: 'blue'}}>...</div>
//       )}
//     </div>
//   );
// }

// export default StudentDetailPage;
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Student } from '../types/student';
import { ProgressImage } from '../components/ProgressImage';
// import { loadStudent } from '../types/dataService';
import { loadStudentCardData } from '../services/sheetsService';

const StudentDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    const fetchStudent = async () => {
      if (!id) return;
      try {
        // const foundStudent = await loadStudent(parseInt(id, 10));
        const foundStudent = await loadStudentCardData(Number(id));
        setStudent(foundStudent);
      } catch (error) {
        console.error('Ошибка загрузки данных студента:', error);
      }
    };
    fetchStudent();
  }, [id]);

  return (
    <div>
      {student ? (
        <div className="student-detail-page container">
          <div className="table-bg">
            <h1>{student.name}</h1>
            <div className="card-profile">
              <div className="card-foto-img" style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                <img
  className="foto-img"
  src={student.photoUrl || 'images/avatar-placeholder.svg'}
  alt={student.name}
  style={{ width: '120px', height: '120px', borderRadius: '50%' }}
  onError={(e) => {
    (e.target as HTMLImageElement).src = 'images/avatar-placeholder.svg';
  }}
/>
              </div>
              <div className="card-level">
                <div className="card-level-title">УРОВЕНЬ</div>
                <div className="card-level-number">{student.averageGrade}/1000</div>
                <div className="card-level-scale"></div>
              </div>
              <div className="card-level-name">{student.level}</div>
              <div className="card-bonus">
                <img className="bonus-guitar" src="images/Guitarr.svg" alt="Bonus picter" />
              </div>
            </div>

            <div className="table-content-user">
              <div className="header-user">
                <div className="header-name-lesson">ПРОХОЖДЕНИЕ</div>
                <div className="header-rating-lesson">LvL</div>
                <div className="header-progress-lesson"></div>
              </div>

              {student.grades.map((lesson, index) => (
                <div key={index}>
                  <Link
                    to={`/lesson/${encodeURIComponent(lesson.subject)}`}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <div className="person-lesson">
                      <div className="person-name-lesson">{lesson.subject}</div>
                      <div className="person-rating-lesson">{lesson.grade}</div>
                      <div className="person-progress-lesson">
                        {/* <ProgressImage
                          src="/images/progress.svg"
                          shadowSrc="/images/progress-shadow.svg"
                          progress={lesson.progress}
                        /> */}
                        <ProgressImage
                          src={lesson.imgProgress || 'images/progress.jpg'}
                          shadowSrc={lesson.imgShadow || 'images/progress-shadow.jpg'}
                          progress={lesson.progress}
                        />
                      </div>
                    </div>
                  </Link>
                </div>
              ))}

              <div className="table-song">
                <div className="header-song">
                  <div className="header-song-name">ПЕСНИ</div>
                  <div className="header-song-stage">ЭТАПЫ</div>
                  <div className="header-song-genre">ЖАНР</div>
                  <div className="header-song-scores">БАЛЛЫ</div>
                </div>
                <div className="person-song">
                  <div className="person-song-name">1. Гуль</div>
                  <div className="person-song-stage">2</div>
                  <div className="person-song-genre">ОСТ</div>
                  <div className="person-song-scores">50</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ color: 'blue' }}>...</div>
      )}
    </div>
  );
};

export default StudentDetailPage;