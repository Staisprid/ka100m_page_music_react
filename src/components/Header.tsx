// import { NavLink } from "react-router-dom";
// import { useState } from "react";
// import NavBar from "./NavBar/NavBar";

// function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

//   return (
//     <header className='header wrapper'>
//       <div className="header__body container">
//         <div className="header__body-inner">
//           <NavLink to="/" className="header__logo logo" aria-label="Home" title="Home">
//             <div>KA100M</div>
//             <div>studio</div>
//           </NavLink>

//           {/* Бургер‑кнопка */}
//           <button
//             className={`burger-menu ${isMenuOpen ? 'burger-menu--active' : ''}`}
//             onClick={toggleMenu}
//             aria-label="Toggle menu"
//           >
//             <span></span>
//             <span></span>
//             <span></span>
//           </button>

//           <div
//             className={`header__overlay ${isMenuOpen ? 'header__overlay--active' : ''}`}
//             data-js-header-overlay
//           >
//             <div className="header__menu">
//               <NavBar />
//             </div>
//           </div>
//            <button className="header__burger-button  burger-button visibal-mobile" type="button" aria-label="Open menu"
//                     title="Open menu" data-js-header-burger-button>
//                     <span className="burger-button__line"></span>
//                     <span className="burger-button__line"></span>
//                     <span className="burger-button__line"></span>
//                 </button>
//         </div>
//       </div>
//     </header>
//   );
// }

// export default Header;

import { NavLink } from "react-router-dom";
import { useState } from "react";
import NavBar from "./NavBar/NavBar";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const closeMenu = () => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  return (
    <header className= "header wrapper">
      <div className="header__body container">
        <div className="header__body-inner">
          <NavLink to="/" className="header__logo logo" aria-label="Home" title="Home">
            <div>KA100M</div>
            <div>studio</div>
          </NavLink>

          {/* --- ИСПРАВЛЕННАЯ КНОПКА --- */}
          {/* Мы используем классы из вашего CSS (.burger-button) и добавляем динамический класс .is-active */}
          <button
            className={`burger-button ${isMenuOpen ? 'is-active' : ''}`}
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
          >
            <span className="burger-button__line"></span>
            <span className="burger-button__line"></span>
            <span className="burger-button__line"></span>
          </button>
          {/* --- КОНЕЦ ИСПРАВЛЕНИЯ --- */}

          <div
            className={`header__overlay ${isMenuOpen ? 'is-active' : ''}`}
            data-js-header-overlay
          >
            <div className="header__menu">
              <NavBar onLinkClick={closeMenu} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;