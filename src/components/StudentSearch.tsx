// import type { SearchState } from '@/types/student'; 

// // interface StudentSearchProps {
// //   onSearch: (query: string, searchBy: 'name' | 'surname') => void;
// // }

// const StudentSearch: React.FC<{
//   searchState: SearchState;
//   onSearchChange: (query: string) => void;
//   onSearchByChange: (by: 'name' | 'surname' | 'both') => void;
// }> = ({ searchState, onSearchChange, onSearchByChange }) => {
//   return (
//     <div className="student-search-container" style={{ padding: '16px', background: '#f5f5f5' }}>
//       <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
//         <input
//           type="text"
//           placeholder="Поиск по фамилии/имени..."
//           value={searchState.query}
//           onChange={(e) => onSearchChange(e.target.value)}
//           style={{
//             padding: '8px 12px',
//             border: '1px solid #ddd',
//             borderRadius: '4px',
//             width: '300px'
//           }}
//         />
//         <select
//           value={searchState.searchBy}
//           onChange={(e) => onSearchByChange(e.target.value as 'name' | 'surname' | 'both')}
//           style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
//         >
//           <option value="both">По фамилии и имени</option>
//           <option value="name">Только по имени</option>
//           <option value="surname">Только по фамилии</option>
//         </select>
//       </div>
//     </div>
//   );
// };

// export default StudentSearch;
import React from 'react';

interface StudentSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

// const StudentSearch: React.FC<StudentSearchProps> = ({ searchQuery, onSearchChange }) => {
//   return (
//     <div className="student-search-container ">
//         <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 98 98" fill="none">
// <path d="M36.0208 72.0417C25.9535 72.0417 17.4341 68.5541 10.4627 61.579C3.49125 54.6039 0.00369738 46.0845 2.9321e-06 36.0208C-0.00369151 25.9572 3.48386 17.4378 10.4627 10.4627C17.4415 3.48756 25.9609 0 36.0208 0C46.0808 0 54.602 3.48756 61.5846 10.4627C68.5671 17.4378 72.0528 25.9572 72.0417 36.0208C72.0417 40.0847 71.3951 43.9177 70.1021 47.5198C68.809 51.1219 67.0542 54.3083 64.8375 57.0792L95.8708 88.1125C96.8868 89.1285 97.3948 90.4215 97.3948 91.9917C97.3948 93.5618 96.8868 94.8549 95.8708 95.8708C94.8549 96.8868 93.5618 97.3948 91.9917 97.3948C90.4215 97.3948 89.1285 96.8868 88.1125 95.8708L57.0792 64.8375C54.3083 67.0542 51.1219 68.809 47.5198 70.1021C43.9177 71.3951 40.0847 72.0417 36.0208 72.0417ZM36.0208 60.9583C42.9479 60.9583 48.8369 58.5348 53.6877 53.6877C58.5385 48.8406 60.962 42.9516 60.9583 36.0208C60.9546 29.0901 58.5311 23.203 53.6877 18.3595C48.8443 13.5161 42.9553 11.0907 36.0208 11.0833C29.0864 11.0759 23.1993 13.5013 18.3595 18.3595C13.5198 23.2177 11.0944 29.1048 11.0833 36.0208C11.0723 42.9368 13.4977 48.8258 18.3595 53.6877C23.2214 58.5496 29.1085 60.9731 36.0208 60.9583Z" fill="#FFFDFD"/>
// </svg>
//       <input
//         type="text"
//         placeholder="Поиск..."
//         value={searchQuery}
//         onChange={(e) => onSearchChange(e.target.value)}
//         className="table-search"
//       />
//     </div>
//   );
// };

const StudentSearch: React.FC<StudentSearchProps> = ({ searchQuery, onSearchChange }) => {
  return (
    <div className="student-search-container">
      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Поиск..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="table-search"
        />
        {!searchQuery && (
          <span className="search-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 98 98" fill="none">
// <path d="M36.0208 72.0417C25.9535 72.0417 17.4341 68.5541 10.4627 61.579C3.49125 54.6039 0.00369738 46.0845 2.9321e-06 36.0208C-0.00369151 25.9572 3.48386 17.4378 10.4627 10.4627C17.4415 3.48756 25.9609 0 36.0208 0C46.0808 0 54.602 3.48756 61.5846 10.4627C68.5671 17.4378 72.0528 25.9572 72.0417 36.0208C72.0417 40.0847 71.3951 43.9177 70.1021 47.5198C68.809 51.1219 67.0542 54.3083 64.8375 57.0792L95.8708 88.1125C96.8868 89.1285 97.3948 90.4215 97.3948 91.9917C97.3948 93.5618 96.8868 94.8549 95.8708 95.8708C94.8549 96.8868 93.5618 97.3948 91.9917 97.3948C90.4215 97.3948 89.1285 96.8868 88.1125 95.8708L57.0792 64.8375C54.3083 67.0542 51.1219 68.809 47.5198 70.1021C43.9177 71.3951 40.0847 72.0417 36.0208 72.0417ZM36.0208 60.9583C42.9479 60.9583 48.8369 58.5348 53.6877 53.6877C58.5385 48.8406 60.962 42.9516 60.9583 36.0208C60.9546 29.0901 58.5311 23.203 53.6877 18.3595C48.8443 13.5161 42.9553 11.0907 36.0208 11.0833C29.0864 11.0759 23.1993 13.5013 18.3595 18.3595C13.5198 23.2177 11.0944 29.1048 11.0833 36.0208C11.0723 42.9368 13.4977 48.8258 18.3595 53.6877C23.2214 58.5496 29.1085 60.9731 36.0208 60.9583Z" fill="#FFFDFD"/>
// </svg>
          </span>
        )}
      </div>
    </div>
  );
};

export default StudentSearch;