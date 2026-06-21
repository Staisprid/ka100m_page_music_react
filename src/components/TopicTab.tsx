// import React from 'react';
// import { useProgress } from '../hooks/useProgress';
// import type { Topic } from '../types/Topic';

// // Интерфейс для пропсов компонента
// interface TopicTabProps {
//   topic: Topic; // Объект темы с id и title
// }

// export const TopicTab: React.FC<TopicTabProps> = ({ topic }) => {
//   // Используем наш контекст для доступа к состоянию и функции dispatch
//   const { state, dispatch } = useProgress();

//   // Определяем, активна ли текущая тема
//   if (!state || !state.progress) {
//     return <div>Загрузка...</div>; // Или просто return null;
//   }

//   const isActive = state.progress.currentTopicId === topic.id;

//   // Стили для активной и неактивной темы
//   const tabStyle: React.CSSProperties = {
//     padding: '15px',
//     cursor: 'pointer',
//     borderBottom: isActive ? '3px solid #007bff' : 'none', // Подчеркивание для активной темы
//     fontWeight: isActive ? 'bold' : 'normal',
//     backgroundColor: isActive ? '#f8f9fa' : 'transparent',
//     transition: 'all 0.2s ease', // Плавный переход для стилей
//   };

//   // Обработчик клика по теме
//   const handleClick = () => {
//     // Если тема еще не активна, отправляем действие для смены текущей темы
//     if (!isActive) {
//       dispatch({ type: 'SET_CURRENT_TOPIC', payload: topic.id });
//     }
//   };

//   return (
//     <div style={tabStyle} onClick={handleClick}>
//       {topic.title}
//     </div>
//   );
// };

import React from 'react';
import { useProgress } from '../hooks/useProgress';
import type { Topic } from '../types/Topic';

interface TopicTabsProps {
  topics: Topic[];
}

// export const TopicTabs: React.FC<TopicTabsProps> = ({ topics }) => {
//   const { state, dispatch } = useProgress();

//   const handleTopicClick = (topicId: string) => {
//     dispatch({ type: 'SET_CURRENT_TOPIC', payload: topicId });
//   };




//   return (
//     <div style={{ display: 'flex', borderBottom: '1px solid #ddd', marginBottom: '20px' }}>
//       {topics.map(topic => {
//         const isActive = state.progress.currentTopicId === topic.id;
//         return (
//           <button
//             key={topic.id}
//             onClick={() => handleTopicClick(topic.id)}
//             style={{
//               padding: '10px 20px',
//               border: 'none',
//               backgroundColor: isActive ? '#007bff' : '#f8f9fa',
//               color: isActive ? 'white' : 'black',
//               cursor: 'pointer',
//               fontWeight: isActive ? 'bold' : 'normal',
//             }}
//           >
//             {topic.title}
//           </button>
//         );
//       })}
//     </div>
//   );
// };

export const TopicTabs: React.FC<TopicTabsProps> = ({ topics }) => {
  const { state, dispatch } = useProgress();

  const handleTopicClick = (topicId: string) => {
    dispatch({ type: 'SET_CURRENT_TOPIC', payload: topicId });
  };

  return (
    <div style={{ display: 'flex', marginBottom: '20px' }}>
      {topics.map(topic => {
        const isActive = state.progress.currentTopicId === topic.id;
        return (
          <div className="cards"> <button className='card'
            key={topic.id}
            onClick={() => handleTopicClick(topic.id)}
            style={{
              padding: '4rem 1rem',
              borderRadius: '10px',
              transition: 'transform 0.3s ease',
              // border: 'none',
              backgroundColor: isActive ? 'rgba(173, 150, 238, 0.9)' :'#590cbd',
              color: isActive ? 'white' : 'white',
              cursor: 'pointer',
              fontWeight: isActive ? 'bold' : 'normal',
            }}
          >
            {topic.title}
          </button>
          </div>
         
        );
      })}
    </div>
  );
};