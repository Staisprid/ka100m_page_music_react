
// import { ProgressProvider } from '../context/ProgressDataContext'; // Импортируем провайдер
// import { LessonCard } from '../components/LessonCard';
// import { TopicTab } from '../components/TopicTab';
// import { topics } from '../data/lessonsData';

// const ProgressLesson = () => {
//   return (
//     // Оборачиваем всё приложение в наш провайдер
//     <ProgressProvider>
//       <div style={{ display: "flex", height: "100vh" }}>
//         <div style={{ width: "250px", borderRight: "1px solid #eee", paddingRight: "20px" }}>
//           {topics.map(topic => <TopicTab key={topic.id} topic={topic} />)}
//         </div>
//         <div style={{ flexGrow: "1", paddingLeft: "20px" }}>
//           {/* Здесь будет динамический рендер кружочков, но для краткости убран */}
//           {/* В реальном приложении здесь был бы рендер кружочков на основе текущей темы */}
//           <LessonCard />
//         </div>
//       </div>
//     </ProgressProvider>
//   );
// };

// export default ProgressLesson;

import React from 'react';
import { ProgressProvider } from '../context/ProgressContext';
import { TopicTabs } from '../components/TopicTab';
import { LessonCircles } from '../components/LessonCircle';
import { LessonCard } from '../components/LessonCard';
import { topics } from '../data/lessonsData';

import { lessons } from '../data/lessonsData'; 
// верх удалить если не работает

const ProgressLesson: React.FC = () => {
  const lesson = lessons[0]; // удалить если не работает
  return (
    <ProgressProvider>
      <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <h1>Обучение музыке</h1>
        <TopicTabs topics={topics} />
        <LessonCircles/>
        <LessonCard lesson={lesson} onBack={() => console.log('back')} />
      </div>
    </ProgressProvider>
  );
};

export default ProgressLesson;
