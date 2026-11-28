import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <NavLink to="/" end>
        Главная
      </NavLink>

      <NavLink to="/about">
        О нас
      </NavLink>

      <NavLink to="/contacts">
        Контакты
      </NavLink>
    </nav>
  );
}

export default Navbar;