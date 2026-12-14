// import React from "react";


// export const ProgressImage: React.FC<{
//   src: string;
//   shadowSrc: string;
//   progress: number; // 0–100
// }> = ({ src, progress }) => {
//   return (
//     <div className="progress-image-container" style={{ position: 'relative', width: '300px', height: '60px'}}>
//       {/* Основная картинка */}
//       <img 
//         src={src}
//         alt="Прогресс"
//         style={{
//           width: '100%',
//           height: '100%',
//           zIndex: '10',
//           opacity: 0.3,
//           boxShadow: 'inset 10px 10px 15px rgba(44, 3, 200,0.7), inset -10px -10px 15px rgba(44,3,150,0.8)',
//         }}
//       />
//       <div style={{
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: 'translate(-50%, -50%)',
//     color: 'white',
//     fontSize: '24px',
//     fontWeight: 'bold',
//     textAlign: 'center',
//     textShadow: '0px 10px 10px rgba(0, 0, 0, 0.9)',
//     zIndex: 999,
//   }}>{progress}</div> 
//       {/* Подложка/тень, которая постепенно скрывается */}
//       <div
//         className="progress-shadow"
//         style={{
//           position: 'absolute',
//           top: -8,
//           right: `${100 - progress}%`,
//           width: '100%',
//           height: '110%',
//         //   backgroundColor: 'rgba(0, 0, 0, 0.5)',
//           transition: 'width 0.3s ease',
//         }}
//       >
        
//         <img
//           src={src}
//           alt="Тень"
//           style={{
//             // border: '1px solid #19c40a',
//             width: '100%',
//             height: '110%',
//             objectFit: 'cover',
//             opacity: 0.9,
//           }}
//         />
        
//       </div>
//     </div>
//   );
// };
// import React from "react";

// export const ProgressImage: React.FC<{
//   src: string;        // яркая гитара
//   shadowSrc?: string; // отдельный файл тени (если есть)
//   progress: number;   // 0–100
// }> = ({ src, shadowSrc, progress }) => {
//   return (
//     <div className="progress-image-container" style={{ position: 'relative', width: '300px', height: '60px' }}>
//       {/* НИЖНИЙ СЛОЙ: яркая гитара — всегда видна целиком */}
//       <img
//         src={src}
//         alt="Прогресс"
//         style={{
//           width: '100%',
//           height: '100%',
//           zIndex: '10',
//           opacity: 0.7,
//           boxShadow: 'inset 10px 10px 15px rgba(44, 3, 200,0.7), inset -10px -10px 15px rgba(44,3,150,0.8)',
//         }}
//       />
//       <div style={{
//         position: 'absolute',
//         top: '50%',
//         left: '50%',
//         transform: 'translate(-50%, -50%)',
//         color: 'white',
//         fontSize: '24px',
//         fontWeight: 'bold',
//         textAlign: 'center',
//         textShadow: '0px 10px 10px rgba(0, 0, 0, 0.9)',
//         zIndex: 999,
//       }}>{progress}</div>
//       {/* ВЕРХНИЙ СЛОЙ: тень — накрывает непройденную часть, уезжает вправо с ростом прогресса */}
//       <div
//         className="progress-shadow"
//         style={{
//           position: 'absolute',
//           top: -8,
//           left: `${progress}%`,
//           width: '100%',
//           height: '110%',
//           transition: 'left 0.3s ease',
//         }}
//       >
//         <img
//           src={shadowSrc || src}
//           alt="Тень"
//           style={{
//             width: '100%',
//             height: '110%',
//             objectFit: 'cover',
//             opacity: 0.9,
//           }}
//         />
//       </div>
//     </div>
//   );
// };
import React from 'react';

// Помощник: добавляет префикс сборки к относительным путям.
// 'images/guitarfire.png' → '/ka100m_page_music_react/images/guitarfire.png'
// Абсолютные (с http или /) не трогает.
const withBase = (p?: string) => {
  if (!p) return '';
  if (p.startsWith('http')) return p; // внешние ссылки не трогаем
  return `${import.meta.env.BASE_URL}${p.replace(/^\/+/, '')}`;
};

export const ProgressImage: React.FC<{
  src: string;        // яркая гитара
  shadowSrc?: string; // отдельный файл тени (если есть)
  progress: number;   // 0–100
}> = ({ src, shadowSrc, progress }) => {
  const safeProgress = Math.max(0, Math.min(100, progress || 0));

  return (
    <div
      className="progress-image-container"
      style={{
        position: 'relative',
        width: '300px',
        height: '60px',
        overflow: 'hidden', // тень не вылезет за гитару при 100%
      }}
    >
      {/* НИЖНИЙ СЛОЙ: яркая гитара — всегда видна целиком */}
      <img
        src={withBase(src) || ''}
        alt="Прогресс"
        style={{
          width: '100%',
          height: '100%',
          zIndex: 10,
          opacity: 0.7,
          boxShadow:
            'inset 10px 10px 15px rgba(44, 3, 200, 0.7), inset -10px -10px 15px rgba(44, 3, 150, 0.8)',
        }}
      />

      {/* Процент поверх */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'white',
          fontSize: '24px',
          fontWeight: 'bold',
          textAlign: 'center',
          textShadow: '0px 10px 10px rgba(0, 0, 0, 0.9)',
          zIndex: 999,
        }}
      >
        {safeProgress}%
      </div>

      {/* ВЕРХНИЙ СЛОЙ: тень — накрывает непройденную часть, уезжает вправо с ростом прогресса */}
      <div
        className="progress-shadow"
        style={{
          position: 'absolute',
          top: -8,
          left: `${safeProgress}%`,
          width: '100%',
          height: '110%',
          transition: 'left 0.3s ease',
        }}
      >
        <img
          src={withBase(shadowSrc) || withBase(src) || ''}
          alt="Тень"
          style={{
            width: '100%',
            height: '110%',
            objectFit: 'cover',
            opacity: 0.9,
          }}
        />
      </div>
    </div>
  );
};