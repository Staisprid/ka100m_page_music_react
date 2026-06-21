import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Student, Grade } from '../types/student';
import  students from '../../public/students.json'; // Импортируем данные
import ProgressLesson from './ProgressLesson';


const Lesson: React.FC = () => {
  const { subject } = useParams<{ subject: string }>();
  const navigate = useNavigate();

  // Декодируем subject
  const decodedSubject = decodeURIComponent(subject || '');

  // Находим студента и данные по предмету
  const student = students.find((student: Student) => student.id === 1); // Можно добавить логику выбора студента

  if (!student) {
    return (
      <div>
        <h2>Студент не найден</h2>
        <button onClick={() => navigate(-1)}>Назад</button>
      </div>
    );
  }

  const lessonData = student.grades.find(
    (grade: Grade) => grade.subject === decodedSubject
  );

  if (!lessonData) {
    return (
      <div>
        <div className="container">
          <div className="table-lesson">
                    <ProgressLesson/>
                <button onClick={() => navigate(-1)}>Назад</button>
                </div>
            </div>
      </div>
    );
  }

  return (
    <div>
      <div className="container">
        <div className="table-lesson">
                <ProgressLesson/>
                {/* <div className="card">{lessonData.subject}</div> */}
                <p>Оценка: {lessonData.grade}</p>
                <p>Прогресс: {lessonData.progress}%</p>
                <button onClick={() => navigate(-1)}>Назад</button>
        </div>
      </div>
    </div>
  );
};

export default Lesson;