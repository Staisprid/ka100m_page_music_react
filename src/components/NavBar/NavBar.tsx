// import { NavLink } from "react-router-dom";

// const NavBar = () => {
//   return (
//     <ul className="header__menu-list">
//       <li className="header__menu-item">
//         <NavLink
//           to="/"
//           className={({ isActive }) =>
//             isActive
//               ? "header__menu-link header__menu-link--active"
//               : "header__menu-link"
//           }
//         >
//           Главная
//         </NavLink>
//       </li>
//       <li className="header__menu-item item-lesson">
//         <NavLink
//           to="./lessons"
//           className={({ isActive }) =>
//             isActive
//               ? "header__menu-link header__menu-link--active"
//               : "header__menu-link"
//           }
//         >
//           Уроки
//         </NavLink>
//       </li>
//       <li className="header__menu-item">
//         <NavLink
//           to="./courses"
//           className={({ isActive }) =>
//             isActive
//               ? "header__menu-link header__menu-link--active"
//               : "header__menu-link"
//           }
//         >
//           Курсы
//         </NavLink>
//       </li>
//       <li className="header__menu-item">
//         <NavLink
//           to="./record"
//           className={({ isActive }) =>
//             isActive
//               ? "header__menu-link header__menu-link--active"
//               : "header__menu-link"
//           }
//         >
//           Запись
//         </NavLink>
//       </li>
//       <li className="header__menu-item">
//         <NavLink
//           to="./blog"
//           className={({ isActive }) =>
//             isActive
//               ? "header__menu-link header__menu-link--active"
//               : "header__menu-link"
//           }
//         >
//           Лента
//         </NavLink>
//       </li>
//     </ul>
//   );
// };

// export default NavBar;
import { NavLink } from "react-router-dom";
import React from 'react';

interface NavBarProps {
  onLinkClick: (e: React.MouseEvent) => void;
}

const NavBar: React.FC<NavBarProps> = ({ onLinkClick }) => {
  return (
    <ul className="header__menu-list">
      <li className="header__menu-item">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "header__menu-link header__menu-link--active"
              : "header__menu-link"
          }
          // Теперь все работает корректно: при клике вызывается onLinkClick,
          // который передается из Header и закрывает меню.
          onClick={onLinkClick} 
        >
          Главная
        </NavLink>
      </li>
      {/* Остальные пункты меню... */}
      <li className="header__menu-item">
        <NavLink to="/Lesson/:subject" className={({ isActive }) =>
            isActive
              ? "header__menu-link header__menu-link--active"
              : "header__menu-link"
          }
          onClick={onLinkClick}
        >
          Уроки
        </NavLink>
      </li>
      <li className="header__menu-item">
       <NavLink
          to="/courses"
          className={({ isActive }) =>
            isActive
              ? "header__menu-link header__menu-link--active"
              : "header__menu-link"
          }
          onClick={onLinkClick}
        >
          
          Курсы
        </NavLink>
      </li>
      <li className="header__menu-item">
        <NavLink
          to="/record"
          className={({ isActive }) =>
            isActive
              ? "header__menu-link header__menu-link--active"
              : "header__menu-link"
          }
          onClick={onLinkClick}
        >
          Запись
        </NavLink>
      </li>
      <li className="header__menu-item">
        <NavLink
          to="/blog"
          className={({ isActive }) =>
            isActive
              ? "header__menu-link header__menu-link--active"
              : "header__menu-link"
          }
          onClick={onLinkClick}
        >
          Лента
        </NavLink>
      </li>
    </ul>
  );
};

export default NavBar;