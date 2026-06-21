import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import type { Student } from '../types/student';
import { Link } from 'react-router-dom';
import {ProgressImage} from '../components/ProgressImage';
// import { fetchStudentsFromGoogleSheets } from '../servies/googleSheetsService';

const StudentDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);



  useEffect(() => {
    const fetchStudent = async () => {
      if (!id) return;
      try {
        const response = await fetch('/students.json');
        if (!response.ok) {
          throw new Error('Ошибка загрузки данных');
        }
        const students: Student[] = await response.json();
        const foundStudent = students.find(s => s.id === parseInt(id, 10));
        if (foundStudent) {
          setStudent(foundStudent);
        } else {
          console.error('Студент не найден');
        }
      } catch (error) {
        console.error('Ошибка загрузки данных студента:', error);
      }
    };
    fetchStudent();
  }, [id]);

// const StudentDetailPage: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const [student, setStudent] = useState<Student | null>(null);

//   useEffect(() => {
//     const fetchStudent = async () => {
//       if (!id) return;

//       try {
//         const students: Student[] = await fetchStudentsFromGoogleSheets();
//         const foundStudent = students.find(s => s.id === parseInt(id, 10));

//         if (foundStudent) {
//           setStudent(foundStudent);
//         } else {
//           console.error('Студент не найден');
//         }
//       } catch (error) {
//         console.error('Ошибка загрузки данных студента:', error);
//       }
//     };

//     fetchStudent();
//   }, [id]);

  

  return (
    <div>
      {/* 4. Используем тернарный оператор для условного рендеринга */}
      {student ? (
    <div className="student-detail-page container">
      <div className="table-bg">
        <h1>{student.name}</h1>
        <div className="card-profile">
          <div className="card-foto-img" style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
            <img className="foto-img"
              src={student.photoUrl}
              alt={student.name}
              style={{ width: '120px', height: '120px', borderRadius: '50%'}}
            />
        </div>
        <div className="card-level">
          <div className="card-level-title">УРОВЕНЬ</div>
          <div className="card-level-number">180/1000</div>
          <div className="card-level-scale"></div>
        </div>
        <div className="card-level-name">ДЖЕДАЙ</div>
          <div className="card-bonus">
          <img className="bonus-guitar" src="/images/Guitarr.svg" alt="Bonus picter"/>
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
          key={index}
          to={`/lesson/${encodeURIComponent(lesson.subject)}`}
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
              <div className="person-lesson">
                            <div className="person-name-lesson "><a href="lessons.html#theory">{lesson.subject}</a></div>
                            <div className="person-rating-lesson">{lesson.grade}</div>
                            {/* <div className="person-progress-lesson">
                                {lesson.progress}
                                <div className="">
                                  {lesson.imgProgress && (
                                  <img clasimgProgresssName="person-progress-guitara"
                                    src={lesson.imgProgress}
                                    alt={`Изображение для предмета ${lesson.subject}`}
                                    style={{ maxWidth: '100%', height: 'auto' }}
                                  />
                                   )}
                                   {lesson.imgShadow && (
                                  <img className="person-progress-guitara"
                                    src={lesson.imgShadow}
                                    alt={`Изображение для предмета ${lesson.subject}`}
                                    style={{ maxWidth: '100%', height: 'auto' }}
                                  />)}
                                </div>
                                
                                <img className="person-progress-guitara" src="svg/violet.png" alt=""/>
                                <img className="person-progress-shadow" src="svg/shadowviolet.svg" alt=""/>
                            </div> */}
                            <div className="person-progress-lesson">
                             {lesson.imgProgress && lesson.imgShadow && (
                                <ProgressImage 
                                  src={lesson.imgProgress}
                                  shadowSrc={lesson.imgShadow}
                                  progress={lesson.progress}
                                />
                              )} 
                            </div>
                        </div>

                        </Link>
                {/* {lesson.grade !== null ? lesson.grade : 'Не оценено'} */}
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
                                <div className="person-song-name">1. Гуль </div>
                                <div className="person-song-stage">2</div>
                                <div className="person-song-genre">ОСТ</div>
                                <div className="person-song-scores">50</div>
                            </div>
                            <div className="person-song">
                                <div className="person-song-name ">1. Гуль </div>
                                <div className="person-song-stage">2</div>
                                <div className="person-song-genre">ОСТ</div>
                                <div className="person-song-scores">50</div>
                            </div>
                        </div>
      </div>
      {/* <div>
        <p><strong>Возраст:</strong> {student.age}</p>
        <p><strong>Группа:</strong> {student.group}</p>
        <p><strong>Средний балл:</strong> {student.averageGrade}</p>
      </div> */}
      
      
      {/* <h2>Пройденные уроки</h2> */}
      {/* <table className="lessons-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f5f5f5' }}>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Предмет</th>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Название урока</th>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Дата</th>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Оценка</th>
          </tr>
        </thead>
        <tbody>
          {student.completedLessons.map((lesson, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px' }}>{lesson.subject}</td>
              <td style={{ padding: '12px' }}>{lesson.lessonName}</td>
              <td style={{ padding: '12px' }}>{lesson.date}</td>
              <td style={{ padding: '12px' }}>
                {lesson.grade !== null ? lesson.grade : 'Не оценено'}
              </td>
            </tr>
          ))}
        </tbody>
      </table> */}
        
          {/* {student.grades.map((lesson, index) => (
            <div key={index}>
              <div className="person-lesson">
                            <div className="person-name-lesson "><a href="lessons.html#theory">{lesson.subject}</a></div>
                            <div className="person-rating-lesson">{lesson.grade}</div>
                            <div className="person-progress-lesson">
                                {lesson.progress}
                                <img className="person-progress-guitara" src="svg/violet.png" alt=""/>
                                <img className="person-progress-shadow" src="svg/shadowviolet.svg" alt=""/>
                            </div>
                        </div>
                {lesson.grade !== null ? lesson.grade : 'Не оценено'}
            </div>
          ))} */}

      {/* <h2 style={{ marginTop: '30px' }}>Все оценки</h2> */}
      {/* <table className="grades-table" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr style={{ background: '#f5f5f5' }}>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Предмет</th>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Оценка</th>
          </tr>
        </thead>
        <tbody>
          {student.grades.map((grade, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px' }}>{grade.subject}</td>
              <td style={{ padding: '12px' }}>{grade.grade}</td>
            </tr>
          ))}
        </tbody>
      </table> */}
    </div>
    </div>
  ) : (
        <div style={{color: 'blue'}}>...</div>
      )}
    </div>
  );
}

export default StudentDetailPage;