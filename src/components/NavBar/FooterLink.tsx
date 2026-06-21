// import React from 'react'

// type Props = {}

// const Link = (props: Props) => {
//   return (
//     <div>Link</div>
//   )
// }

// export default Link
import { NavLink } from "react-router-dom";

const FooterLink = () => {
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
        >
          Главная
        </NavLink>
      </li>
      <li className="header__menu-item item-lesson">
        <NavLink
          to="./lessons"
          className={({ isActive }) =>
            isActive
              ? "header__menu-link header__menu-link--active"
              : "header__menu-link"
          }
        >
          Уроки
        </NavLink>
      </li>
      <li className="header__menu-item">
        <NavLink
          to="./courses"
          className={({ isActive }) =>
            isActive
              ? "header__menu-link header__menu-link--active"
              : "header__menu-link"
          }
        >
          Курсы
        </NavLink>
      </li>
      <li className="header__menu-item">
        <NavLink
          to="./record"
          className={({ isActive }) =>
            isActive
              ? "header__menu-link header__menu-link--active"
              : "header__menu-link"
          }
        >
          Запись
        </NavLink>
      </li>
      <li className="header__menu-item">
        <NavLink
          to="./blog"
          className={({ isActive }) =>
            isActive
              ? "header__menu-link header__menu-link--active"
              : "header__menu-link"
          }
        >
          Лента
        </NavLink>
      </li>
    </ul>
  );
};

export default FooterLink;